import React from "react";
import "../styles/Navbar.css";
import { Sparkles } from "lucide-react"; // make sure this is imported at top
import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { userDataContext } from "../context/UserContext";
import axios from "axios";


function Navbar({ startAudioCapture, stopAudioCapture, isStreaming, socketConnected }) {
  const navigate = useNavigate();
  const { serverUrl, setUserData } = useContext(userDataContext);

  const handleLogout = async () => {
  try {
    await axios.get(`${serverUrl}/api/auth/signout`, {
      withCredentials: true,
    });

    setUserData(null);   
    navigate("/login");  

  } catch (error) {
    console.error("Logout failed:", error);
  }
};

  return (
    <div className="navbar">
      
      <div className="navbar-logo">
        {/* Icon before text */}
        <p>MeetNote AI</p>
      </div>

      <div className="navbar-right">
        
        <button
          className="transcribe-btn"
          onClick={isStreaming ? stopAudioCapture : startAudioCapture}
          disabled={!socketConnected }
        >
          {isStreaming ? "Stop Transcription"  : "Start Live Transcription"}
        </button>

        <span className="nav-link" onClick={() => navigate("/history")}>Meeting History</span>

        <span className="nav-link">Home</span>

        <span className="nav-link" onClick={handleLogout}>Logout</span>

      </div>

    </div>
  );
}

export default Navbar;
