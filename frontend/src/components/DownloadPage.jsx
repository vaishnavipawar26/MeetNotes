

import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { MdOutlineKeyboardBackspace } from "react-icons/md";

function DownloadPage({ title }) {
  const location = useLocation();
  const navigate = useNavigate();

  // Updated to receive 'notes' and 'actions' from location state
  const text = location.state?.text;
  const notes = location.state?.notes || [];
  const actions = location.state?.actions || [];

  const downloadFile = () => {
    let fileContent = `--- MEETING SUMMARY: ${title || "Session"} ---\n\n`;

    if (notes.length > 0 || actions.length > 0) {
      if (notes.length > 0) {
        fileContent += "DISCUSSION NOTES:\n" + notes.map((n) => "• " + n).join("\n") + "\n\n";
      }
      if (actions.length > 0) {
        fileContent += "ACTION ITEMS:\n" + actions.map((a) => "[ ] " + a).join("\n") + "\n";
      }
    } else {
      fileContent += text || "No transcript available";
    }

    const element = document.createElement("a");
    const file = new Blob([fileContent], { type: "text/plain" });
    element.href = URL.createObjectURL(file);
    element.download = `${title || "Summary"}.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div style={{ margin: "40px" }}>
      <MdOutlineKeyboardBackspace 
        size={30} 
        style={{ cursor: "pointer", marginBottom: "10px" }} 
        onClick={() => navigate("/")} 
      />
      
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
        {/* Header Section */}
        <div style={{
          width: "100%",
          maxWidth: "1000px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "20px"
        }}>
          <h2>{title}</h2>
          <button
            onClick={downloadFile}
            style={{
              padding: "10px 20px",
              background: "#6366f1", // Updated to match note indigo theme
              color: "white",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer",
              fontWeight: "bold"
            }}
          >
            Download Text File
          </button>
        </div>

        {/* Display Content */}
        <div style={{
          background: "#fdfdfd",
          border: "1px solid #e2e8f0",
          padding: "30px",
          borderRadius: "12px",
          width: "100%",
          maxWidth: "1000px",
          lineHeight: "1.6",
          boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)"
        }}>
          {notes.length > 0 || actions.length > 0 ? (
            <>
              {/* Discussion Notes Section */}
              {notes.length > 0 && (
                <div style={{ marginBottom: "25px" }}>
                  <h3 style={{ color: "#4f46e5", borderBottom: "2px solid #f0f9ff", paddingBottom: "5px" }}>
                    Discussion Notes
                  </h3>
                  <ul style={{ paddingLeft: "20px" }}>
                    {notes.map((note, i) => (
                      <li key={i} style={{ marginBottom: "10px", color: "#334155" }}>{note}</li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Action Items Section */}
              {actions.length > 0 && (
                <div>
                  <h3 style={{ color: "#059669", borderBottom: "2px solid #f0fdf4", paddingBottom: "5px" }}>
                    Action Items
                  </h3>
                  <ul style={{ listStyleType: "none", paddingLeft: "0" }}>
                    {actions.map((action, i) => (
                      <li key={i} style={{ 
                        marginBottom: "10px", 
                        padding: "8px 12px", 
                        background: "#f0fdf4", 
                        borderRadius: "6px",
                        borderLeft: "4px solid #10b981",
                        color: "#065f46",
                        fontWeight: "500"
                      }}>
                        <span style={{ marginRight: "10px" }}>☐</span> {action}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </>
          ) : (
            <p style={{ whiteSpace: "pre-wrap", color: "#64748b", textAlign: "center" }}>
              {text || "No insights or transcript available yet."}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default DownloadPage;