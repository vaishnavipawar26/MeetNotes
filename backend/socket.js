import { Recognizer } from "vosk-koffi";

export const socketHandler = (io, voskModel, geminiModel) => {
  io.on("connection", (socket) => {
    let fullTranscript = "";
    let wordCountBuffer = 0;
    let chunkTranscript = "";
    let notesHistory = [];


    const recognizer = new Recognizer({ model: voskModel, sampleRate: 16000 });
    recognizer.setWords(true);

    const getLiveNotes = async (textChunk) => {
      if (!textChunk || textChunk.trim().split(/\s+/).length < 5) return;

      try {
        const recentNotes = notesHistory.slice(-10).join("\n");

        const prompt = `
SYSTEM: You are a professional meeting scribe.

TASK: Extract NEW concise meeting notes and ACTION ITEMS from the transcript.

CONTEXT:
${recentNotes || "No previous notes."}

TRANSCRIPT:
"${textChunk}"

RULES:
RULES:
1. Summarize meaningful discussion points even if the transcript has spelling errors or messy grammar.
2. If the transcript is just fragmented words, social pleasantries, or lacks a clear subject/predicate (e.g., "the and for going"), return "NONE".
3. Use [NOTES] and [ACTIONS] headers. If one category is empty, still include the header but leave it blank.
4. Capture ALL key points, even if they appear in the middle of a messy sentence.
5. Fix phonetic mistakes (e.g., if the user says "eye will" and meant "I will") to ensure notes make sense.
6. For ACTION ITEMS, identify who is responsible. if no name is mentioned, use "Team".
7. Be concise: Each note should be a maximum of 12 words.

OUTPUT FORMAT:
[NOTES]
(Each note on a separate line)

[ACTIONS]
(Each action on a separate line)
`;

        const result = await geminiModel.generateContent(prompt);
        const responseText = result.response.text().trim();

        if (!responseText || responseText.toUpperCase().includes("NONE")) {
          console.log("Gemini filtered as filler.");
          return;
        }

        console.log("📝 Raw Gemini Response:\n", responseText);

        
        const notesMatch = responseText.match(
          /\[NOTES\]([\s\S]*?)(?=\[ACTIONS\]|$)/i,
        );
        const actionsMatch = responseText.match(/\[ACTIONS\]([\s\S]*)/i);

        const notes =
          notesMatch && notesMatch[1]
            ? notesMatch[1]
                .split("\n")
                .map((line) => line.trim().replace(/^\(|\)|•|-|\*/g, ""))
                .filter((line) => line.length > 2)
            : [];

        const actions =
          actionsMatch && actionsMatch[1]
            ? actionsMatch[1]
                .split("\n")
                .map((line) => line.trim().replace(/^\(|\)|•|-|\*/g, ""))
                .filter((line) => line.length > 2)
            : [];

        if (notes.length > 0 || actions.length > 0) {
          notesHistory.push(responseText);
          console.log("✅ Emitting:", { notes, actions });
          socket.emit("live-note", { notes, actions });
        }
      } catch (error) {
        console.error("Gemini Error:", error.message);
      }
    };

    socket.on("audio-chunk", async (chunk) => {
      const floatArray = Float32Array.from(chunk);
      const buffer = Buffer.alloc(floatArray.length * 2);
      for (let i = 0; i < floatArray.length; i++) {
        let s = Math.max(-1, Math.min(1, floatArray[i]));
        buffer.writeInt16LE(s < 0 ? s * 0x8000 : s * 0x7fff, i * 2);
      }

      const isFinal = recognizer.acceptWaveform(buffer);
      if (isFinal) {
        const text = recognizer.result().text;
        if (!text.trim()) return;

        socket.emit("final-transcript", text);
        fullTranscript += " " + text;
        chunkTranscript += " " + text;

        const words = text.trim().split(/\s+/).length;
        wordCountBuffer += words;

        if (wordCountBuffer >= 25) {
          getLiveNotes(chunkTranscript);
          wordCountBuffer = 0;
          chunkTranscript = "";
        }
      } else {
        const partial = recognizer.partialResult().partial;
        socket.emit("interim-transcript", { partial });
      }
    });

    socket.on("end-recording", async () => {
      if (chunkTranscript.trim().length > 0) {
        await getLiveNotes(chunkTranscript);
      }
      wordCountBuffer = 0;
      chunkTranscript = "";
    });

    socket.on("disconnect", () => {
      recognizer.free();
    });
  });
};
