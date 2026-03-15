import React, { useRef, useState } from "react";
import "../styles/UploadVideo.css";
import { UploadCloud } from "lucide-react"; 
import { useMeeting } from "../context/MeetingContext";

function UploadVideo({ mediaRef, handleSaveMeeting }) {
  const {fileURL,setFileURL, fileType,setFileType,} = useMeeting();
  const fileInputRef = useRef(null);

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setFileURL(url);

    if (file.type.startsWith("video")) {
      setFileType("video");
    } else {
      setFileType("audio");
    }
  };

  return (
    <div className="upload-card">
      <div className="upload-header">
        <h2 className="upload-title">Meeting Media</h2>
        {fileURL && <span className="status-badge">Processing Live</span>}

        <button className="save-btn" onClick={handleSaveMeeting}>
          Save Meeting
        </button>
      </div>

      <div
        className={`upload-area ${fileURL ? "has-file" : ""}`}
        onClick={() => !fileURL && fileInputRef.current.click()}
      >
        <input
          type="file"
          ref={fileInputRef}
          accept="video/*,audio/*"
          onChange={handleFileUpload}
          className="file-input"
        />

        {!fileURL ? (
          <div className="upload-placeholder">
            <UploadCloud size={48} color="#6366f1" />
            <p>Click to upload meeting recording</p>
            <span>Supports Video or Audio (MP4, MP3, WAV)</span>
          </div>
        ) : (
          <>
            {fileType === "video" ? (
              <video
                ref={mediaRef}
                src={fileURL}
                controls
                className="preview-media"
              />
            ) : (
              <div className="audio-player-container">
                <audio
                  ref={mediaRef}
                  src={fileURL}
                  controls
                  className="preview-audio"
                />
                <p>Playing Audio Source</p>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default UploadVideo;

// import React, { useEffect, useState, useRef } from "react";
// import io from "socket.io-client";
// import "../styles/UploadVideo.css";

// function UploadVideo({ mediaRef }) {
//   const [fileURL, setFileURL] = useState(null);
//   const [fileType, setFileType] = useState("");

//   const handleFileUpload = (e) => {
//     const file = e.target.files[0];
//     if (!file) return;
//     setFileURL(URL.createObjectURL(file));
//     setFileType(file.type.startsWith("video") ? "video" : "audio");
//   };

//   return (
//   <div
//     className="uplode-videoCard"
//     onClick={() => document.getElementById("fileInput").click()}
//   >

//     <input
//       id="fileInput"
//       type="file"
//       accept="audio/*,video/*"
//       onChange={handleFileUpload}
//     />

//     {fileURL &&
//       (fileType === "video" ? (
//         <video
//           ref={mediaRef}
//           src={fileURL}
//           controls
//           className="preview-video"
//         />
//       ) : (
//         <audio ref={mediaRef} src={fileURL} controls />
//       ))}
//   </div>
// );
// }

// export default UploadVideo;
