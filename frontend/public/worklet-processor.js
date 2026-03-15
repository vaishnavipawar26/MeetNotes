class AudioStreamer extends AudioWorkletProcessor {
  constructor() {
    super();
    this.buffer = []; 
    this.bufferSize = 4096; // Sending ~0.25 seconds of audio at a time
  }

  process(inputs, outputs, parameters) {
    const input = inputs[0];
    const output = outputs[0];

    if (input.length > 0) {
      // 1. PLAYBACK (Monitoring): 
      // Copy input data to output data to hear what you are recording
      for (let channel = 0; channel < input.length; channel++) {
        output[channel].set(input[channel]);
      }

      // 2. STREAMING: 
      // Buffer the data instead of sending every tiny slice
      this.buffer.push(...input[0]); 

      if (this.buffer.length >= this.bufferSize) {
        // Send a substantial chunk to the main thread
        this.port.postMessage(new Float32Array(this.buffer));
        this.buffer = []; // Reset buffer
      }
    }
    return true;
  }
}

registerProcessor("audio-streamer", AudioStreamer);