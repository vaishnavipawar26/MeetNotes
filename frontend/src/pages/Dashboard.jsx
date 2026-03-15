import React from "react";
import Navbar from "../components/Navbar";
import UploadVideo from "../components/UploadVideo";
import Transcription from "../components/Transcription";
import Summary from "../components/Summary";
import { useState } from "react";
import { useRef } from "react";
import { useEffect } from "react";
import io from "socket.io-client";
import "../styles/Dashboard.css";
import { useNavigate } from "react-router-dom";
import { useMeeting } from "../context/MeetingContext";
import { useContext } from "react";
import { userDataContext } from "../context/UserContext.jsx"; 
import axios from "axios";

function Dashboard() {
  // At the top of your Dashboard function
const {notes,actions,fileType,setNotes,setActions,interimText,setInterimText,finalText,setFinalText,} = useMeeting();

  const [isStreaming, setIsStreaming] = useState(false);
  const [socketConnected, setSocketConnected] = useState(false);
  const mediaRef = useRef(null);
  const socketRef = useRef(null);
  const audioContextRef = useRef(null);
  const navigate = useNavigate();
const { userData,serverUrl } = useContext(userDataContext);

  useEffect(() => {
    socketRef.current = io("http://localhost:8000");
    socketRef.current.on("connect", () => setSocketConnected(true));
    socketRef.current.on("interim-transcript", (data) =>
      setInterimText(data.partial),
    );
    socketRef.current.on("final-transcript", (text) =>
      setFinalText((prev) => prev + " " + text),
    );
    return () => socketRef.current.disconnect();
  }, []);

//   const startAudioCapture = async () => {
//     if (!mediaRef.current || isStreaming) return;
//     setIsStreaming(true);

//     audioContextRef.current = new (
//       window.AudioContext || window.webkitAudioContext
//     )({ sampleRate: 16000 });
//     await audioContextRef.current.audioWorklet.addModule(
//       "/worklet-processor.js",
//     );
//     const workletNode = new AudioWorkletNode(
//       audioContextRef.current,
//       "audio-streamer",
//     );

//     workletNode.port.onmessage = (event) => {
//       socketRef.current.emit("audio-chunk", Array.from(event.data));
//     };

//     const source = audioContextRef.current.createMediaElementSource(
//       mediaRef.current,
//     );
//     source.connect(workletNode);
//     workletNode.connect(audioContextRef.current.destination);
//     await mediaRef.current.play();
//   };


//   const stopAudioCapture = () => {
//   if (!isStreaming) return;

//   setIsStreaming(false);
  
//   socketRef.current.emit("end-recording");
// };


const startAudioCapture = async () => {
  if (!mediaRef.current || isStreaming) return;
  setIsStreaming(true);

  audioContextRef.current = new (window.AudioContext || window.webkitAudioContext)({ 
    sampleRate: 16000 
  });

  await audioContextRef.current.audioWorklet.addModule("/worklet-processor.js");
  
  const workletNode = new AudioWorkletNode(audioContextRef.current, "audio-streamer");

  // Logic: Only emit to server if isStreaming is true
  workletNode.port.onmessage = (event) => {
    socketRef.current.emit("audio-chunk", Array.from(event.data));
  };

  const source = audioContextRef.current.createMediaElementSource(mediaRef.current);
--
  // Path 1: Source to Speakers (This keeps the sound playing)
  source.connect(audioContextRef.current.destination);

  // Path 2: Source to Worklet (This handles the transcription)
  source.connect(workletNode);
  
  await mediaRef.current.play();
};

const stopAudioCapture = () => {
  if (!isStreaming) return;

  setIsStreaming(false);

  // Tell the backend to wrap up and summarize
  socketRef.current.emit("end-recording");

};

  const handleSaveMeeting = async () => {
  // 1. Check if there is actually content to save
  if (!finalText && notes.length === 0) {
    alert("No transcription data found to save.");
    return;
  }

  if (!userData) {
    alert("You must be logged in to save a meeting!");
    return;
  }

  // 2. Ask the user for a title (Optional but recommended)
  const title = prompt("Enter a title for this meeting:", `Meeting - ${new Date().toLocaleDateString()}`);
  if (!title) return;

  const payload = {
    userId: userData?._id, 
    title: title,
    transcript: finalText,
    notes: notes,     
    actions: actions, 
    fileType: fileType, 
    duration: "0:00"   
  };

  try {
    const response = await axios.post(`${serverUrl}/api/history`, payload, {
      withCredentials: true
    });

    if (response.status === 201) {
      alert("Meeting saved successfully!");

      
  setNotes([]);
  setActions([]);
  setFinalText("");
  setInterimText("");
  
      navigate("/history"); 
    }
  } catch (error) {
    console.error("Save Error:", error);
    alert(error.response?.data?.message || "Failed to save meeting");
  }
};

  return (
    <div className="dashboard-wrapper">
      <Navbar
        startAudioCapture={startAudioCapture}
        stopAudioCapture={stopAudioCapture}
        isStreaming={isStreaming}
        socketConnected={socketConnected}
      />

      <div className="dashboard-container">
        <div className="dashboard-layout">
          {/* LEFT COLUMN */}
          <div className="left-column">
            <div className="media-card-wrapper">
              <UploadVideo
                mediaRef={mediaRef}
                setInterimText={setInterimText}
                setFinalText={setFinalText}
                handleSaveMeeting={handleSaveMeeting}
              />
            </div>
            
          </div>

          {/* RIGHT COLUMN */}
          <div className="right-panel">

            <Transcription interimText={interimText} finalText={finalText} />

            <Summary socket={socketRef.current} />
          </div>
        </div>
      </div>
    </div>
  );
}
export default Dashboard;
