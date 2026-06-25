import React, { useEffect, useState } from "react";

import "./NotesWidget.css"

const NotesWidget = () => {
  const [note, setNote] = useState("");

  useEffect(() => {
    const savedNote = localStorage.getItem("note");

    if (savedNote) {
      setNote(savedNote);
    }
  }, []);

  const handleChange = (e) => {
    setNote(e.target.value);

    localStorage.setItem(
      "note",
      e.target.value
    );
  };

  return (
     <div className="notes-bg"> 
      <div className="notes-content">
        <h1> All notes </h1>
  <textarea
    className="input"
    rows="8"
    cols="30"
    value={note}
    onChange={handleChange}
  />
  <div className="clear-btn-container">  
  <button
    className="clear-btn"
    onClick={() => {
      localStorage.removeItem("note");
      setNote("");
    }}
  >
    Clear
  </button>
  </div>
   </div>
    </div>
  );
};

export default NotesWidget;