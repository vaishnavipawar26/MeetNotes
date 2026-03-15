import React, { createContext, useState, useContext } from 'react';

const MeetingContext = createContext();

export const MeetingProvider = ({ children }) => {
  const [finalText, setFinalText] = useState("");
  const [interimText, setInterimText] = useState("");
  const [notes, setNotes] = useState([]);
  const [actions, setActions] = useState([]);
  const [fileURL, setFileURL] = useState(null);
  const [fileType, setFileType] = useState(null);

  // Function to clear everything for a new meeting
  const resetMeeting = () => {
    setFinalText("");
    setInterimText("");
    setNotes([]);
    setActions([]);
    setFileURL(null);
    setFileType(null);
  };

  return (
    <MeetingContext.Provider value={{
      finalText, setFinalText,
      interimText, setInterimText,
      notes, setNotes,
      actions, setActions,
      fileURL, setFileURL,
      fileType, setFileType,
      resetMeeting
    }}>
      {children}
    </MeetingContext.Provider>
  );
};

export const useMeeting = () => useContext(MeetingContext);