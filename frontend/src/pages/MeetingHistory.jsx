import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { Calendar, 
  Clock, 
  FileText, 
  ChevronRight, 
  PlayCircle, 
  X, 
  StickyNote, 
  CheckSquare } from "lucide-react";
import "../styles/MeetingHistory.css";

function MeetingHistory() {
  const [meetings, setMeetings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedMeeting, setSelectedMeeting] = useState(null); 
  const navigate = useNavigate();
  useEffect(() => {
    const fetchMeetings = async () => {
      try {
        const res = await axios.get("http://localhost:8000/api/history", 
          {withCredentials: true // 👈 MUST HAVE THIS
    });
        setMeetings(res.data);
      } catch (err) {
        console.error("Error fetching meetings:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchMeetings();
  }, []);

  if (loading) return <div className="loader">Loading your history...</div>;


  return (
    <div className="history-page">
      <div className="history-container">
        <header className="history-header">
         <div>
            <h1>Meeting History</h1>
             <p>Access your past transcriptions and AI insights</p>
           </div>
           <button className="new-mtg-btn" onClick={()=>navigate("/")}>
             + New Meeting
           </button>
         </header> 
        {meetings.length === 0 ? (
          <div className="empty-state">
            <p>No meetings found. Start your first session!</p>
          </div>
        ) : (
          <div className="history-grid">
            {meetings.map((meeting) => (
              <div key={meeting._id} className="history-card" onClick={() => setSelectedMeeting(meeting)}>
                <div className="card-badge">
                  {meeting.fileType === "video" ? <PlayCircle size={14} /> : <FileText size={14} />}
                  {meeting.fileType}
                </div>
                
                <h3 className="card-title">{meeting.title}</h3>
                
                <div className="card-meta">
                  <span><Calendar size={14} /> {new Date(meeting.createdAt).toLocaleDateString()}</span>
                  <span><Clock size={14} /> {meeting.duration || "N/A"}</span>
                </div>

                {/* --- CHANGE START: DISPLAYING NOTES --- */}
                <div className="card-notes-preview">
                  <h4 style={{ fontSize: '12px', color: '#6366f1', marginTop: '10px' }}>AI Summary:</h4>
                  <ul style={{ paddingLeft: '18px', margin: '5px 0' }}>
                    {meeting.notes && meeting.notes.length > 0 ? (
                      meeting.notes.slice(0, 1).map((note, i) => (
                        <li key={i} style={{ fontSize: '13px', color: '#4b5563', marginBottom: '4px' }}>
                          {note}
                        </li>
                      ))
                    ) : (
                      <li style={{ fontSize: '12px', color: '#9ca3af', listStyle: 'none' }}>No notes available</li>
                    )}
                    {meeting.notes?.length > 1 && <li style={{ listStyle: 'none', color: '#9ca3af' }}>...</li>}
                  </ul>
                </div>
                {/* --- CHANGE END --- */}

                <div className="card-footer" style={{ marginTop: 'auto' }}>
                  <span className="notes-count">{meeting.notes?.length || 0} Key Points</span>
                  <ChevronRight size={18} className="arrow-icon" />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>


      {/* --- MODAL POPUP --- */}
      {selectedMeeting && (
        <div className="modal-overlay" onClick={() => setSelectedMeeting(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="close-btn" onClick={() => setSelectedMeeting(null)}>
              <X size={24} />
            </button>

            <h2>{selectedMeeting.title}</h2>
            <p className="modal-date">{new Date(selectedMeeting.createdAt).toLocaleString()}</p>

            {/* Scrollable Area */}
            <div className="modal-body-scroll">
              <section className="modal-section">
                <h4><StickyNote size={18} color="#6366f1" /> Key Notes</h4>
                <ul>
                  {selectedMeeting.notes?.map((note, i) => <li key={i}>{note}</li>)}
                </ul>
              </section>

              <section className="modal-section">
                <h4><CheckSquare size={18} color="#22c55e" /> Action Items</h4>
                <ul>
                  {selectedMeeting.actions?.length > 0 ? 
                    selectedMeeting.actions.map((a, i) => <li key={i}>{a}</li>) : 
                    <li>No actions found</li>
                  }
                </ul>
              </section>

              <section className="modal-section">
                <h4><FileText size={18} color="#64748b" /> Full Transcript</h4>
                <div className="transcript-text">
                  {selectedMeeting.transcript}
                </div>
              </section>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default MeetingHistory;