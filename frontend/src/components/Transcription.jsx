// import "../styles/Transcription.css";
// import { useRef, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import { Mic } from "lucide-react";
// function Transcription({ interimText, finalText }) {

//   const scrollRef = useRef(null);
//   const navigate = useNavigate();
//   useEffect(() => {
//     if (scrollRef.current) {
//       scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
//     }
//   }, [finalText, interimText]);

//   return (
//     <div className="result-card">
//       <div className="card-header">
//         <div>
//           <Mic className="mic" />
//           <b style={{margin:"10px", fontSize:"20px"}}>Transcript</b>
//         </div>
//         <button
//           className="download-btn"
//           onClick={() => navigate("/download-transcript", { state: { text: finalText } })}
//         >
//           View Full Transcript
//         </button>
//       </div>

//       <div
//       ref={scrollRef}
//       style={{
//         border: "1px solid gray",
//         padding: "10px",
//         height: "150px",
//         overflowY: "auto",
//         borderRadius: "10px",
//         }}
//       >
//         <div>
//           <b>Final:</b> {finalText}
//           <p style={{ fontStyle: "italic" }}> {interimText}</p>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default Transcription;



import React, { useRef, useEffect } from "react";
import "../styles/Transcription.css";
import { useNavigate } from "react-router-dom";
import { Mic, Radio } from "lucide-react";

function Transcription({ interimText, finalText }) {
  const scrollRef = useRef(null);
  const navigate = useNavigate();

  // Keep the transcript scrolled to the bottom as new text arrives
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [finalText, interimText]);

  return (
    <div className="result-card transcript-card">
      <div className="card-header">
        <div className="header-title">
          <div className="mic-wrapper">
            <Mic className="mic-icon" size={20} />
            <span className="pulse-ring"></span>
          </div>
          <b className="title-text">Live Transcript</b>
        </div>
        <button
          className="download-btn"
          onClick={() => navigate("/download-transcript", { state: { text: finalText } })}
        >
          View Full
        </button>
      </div>

      <div ref={scrollRef} className="transcript-viewport">
        <div className="transcript-body">
          {/* Confirmed Text */}
          <span className="final-text">{finalText}</span>
          
          {/* Live/Interim Text */}
          {interimText && (
            <span className="interim-text">
              {interimText}
              <Radio size={14} className="live-icon" />
            </span>
          )}

          {/* Empty State */}
          {!finalText && !interimText && (
            <p className="placeholder-text">Waiting for audio input...</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default Transcription;