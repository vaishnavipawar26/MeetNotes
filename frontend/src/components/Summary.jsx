// import React, { useState, useEffect, useRef } from "react";
// import "../styles/Summary.css";
// import { useNavigate } from "react-router-dom";
// import { Sparkles} from "lucide-react";

// function Summary({ socket }) {
//   const [notes, setNotes] = useState([]);
//   const scrollRef = useRef(null);
//   const navigate = useNavigate();

//   useEffect(() => {
//     if (scrollRef.current) {
//       scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
//     }
//   }, [notes]);

//   useEffect(() => {
//     if (!socket) return;

//     socket.on("live-note", (newNote) => {
//       // This adds the new note to our existing list
//       setNotes((prevNotes) => [...prevNotes, newNote]);
//     });

//     return () => {
//       socket.off("live-note");
//     };
//   }, [socket]);

//   return (
//     <div className="result-card">
//       <div className="card-header">
//         <div>
//         <Sparkles className="live" />
//         <b style={{margin:"10px", fontSize:"20px"}}>Live Notes</b>
//         </div>
//         <button
//           className="download-btn"
//           onClick={() => navigate("/download-summary", {
//   state: { notes: notes } })}
//         >
//           View Full Summary
//         </button>
//       </div>

//       <div
//         ref={scrollRef}
//       style={{
//         border: "1px solid gray",
//         padding: "10px",
//         height: "150px",
//         overflowY: "auto",
//         borderRadius: "10px",
//         }}
//       >

//       </div>
//     </div>
//   );
// }

// export default Summary;


import React, { useEffect, useRef } from "react"; // Removed useState
import "../styles/Summary.css";
import { useNavigate } from "react-router-dom";
import { Sparkles, CheckSquare, StickyNote } from "lucide-react";
import { useMeeting } from "../context/MeetingContext"; // 1. Import your hook

function Summary({ socket }) {
  // 2. Use the Global Context instead of local useState
  const { notes, setNotes, actions, setActions } = useMeeting(); 
  
  const scrollRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [notes, actions]);

  useEffect(() => {
    if (!socket) return;
    
    socket.on("live-note", (data) => {
      // 3. This now updates the Global Context that Dashboard can see!
      if (data.notes) setNotes((prev) => [...prev, ...data.notes]);
      if (data.actions) setActions((prev) => [...prev, ...data.actions]);
    });
    
    return () => socket.off("live-note");
  }, [socket, setNotes, setActions]);

  return (
    <div className="result-card">
      <div className="card-header">
        <div className="header-left">
          <Sparkles className="live" size={20} color="#6366f1" />
          <b>Meeting Intelligence</b>
        </div>
        <button
          className="download-btn"
          onClick={() => navigate("/download-summary", { state: { notes, actions } })}
        >
          View Full Summary
        </button>
      </div>

      <div ref={scrollRef} className="scroll-container">
        <div className="section">
          <h4><StickyNote size={18} color="#6366f1" /> Discussion Notes</h4>
          <ul>
            {notes.length === 0 && (
              <li className="placeholder-text">Waiting for discussion points...</li>
            )}
            {notes.map((note, index) => (
              <li key={index} className="note-item">{note}</li>
            ))}
          </ul>
        </div>

        <hr />

        {actions.length > 0 && (
          <div className="section">
            <h4><CheckSquare size={18} color="#22c55e" /> Action Items</h4>
            <ul>
              {actions.map((action, index) => (
                <li key={index} className="action-item">{action}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}

export default Summary;