import React, { useEffect, useState } from "react";

 

import "./TimerWidget.css";

const TimerWidget = () => {
  const [hours, setHours] = useState("");
  const [minutes, setMinutes] = useState("");
  const [seconds, setSeconds] = useState("");
  const [timeLeft, setTimeLeft] = useState(0);
  const [running, setRunning] = useState(false);
  const [paused, setPaused] = useState(false);


   

  useEffect(() => {
    let interval = null;

    if (running && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && running) {
      setRunning(false);
      setPaused(false);
    }

    return () => clearInterval(interval);
  }, [running, timeLeft]);

  const formatTime = (totalSeconds) => {
    const h = Math.floor(totalSeconds / 3600);
    const m = Math.floor((totalSeconds % 3600) / 60);
    const s = totalSeconds % 60;

    return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  };

const handleStart = () => {
    const total =
      Number(hours || 0) * 3600 +
      Number(minutes || 0) * 60 +
      Number(seconds || 0);

    setTimeLeft(total);
    setRunning(true);
    setPaused(false);
  };

  const handlePause = () => {
    setRunning(false);
    setPaused(true);
  };

  const handleRestart = () => {
    setRunning(true);
    setPaused(false);
  }; 

  const handleButtonClick = () => {
    if (!running && !paused) handleStart();
    else if (running) handlePause();
    else handleRestart();
  };
 

  const buttonLabel = !running && !paused ? "Start" : running ? "Pause" : "Restart";

  return (
     
    <div className="timer-bg">
 
      <div className="timer-container"> 
        <div className="circle"> 
        <h1 className="time">{formatTime(timeLeft)}</h1>
         
         </div>
      </div>

      <div className="time-setting-container">
        <div className="time-set-text">
          <p className="text-time">Hours</p>
          <p className="text-time">Minutes</p>
          <p className="text-time">Seconds</p>
        </div>
      
       
        <div className="timer-input-container"> 
          <input
          className="timer-input"
            type="number"
            placeholder="00"
            value={hours}
            onChange={(e) => setHours(e.target.value)}
          />
          <input
          className="timer-input"
            type="number"
            placeholder="00"
            value={minutes}
            onChange={(e) => setMinutes(e.target.value)}
          />
          <input
          className="timer-input"
            type="number"
            placeholder="00"
            value={seconds}
            onChange={(e) => setSeconds(e.target.value)}
          />
        </div>
       
       <div className="timer-button-container">  
        <button className="timer-button" onClick={handleButtonClick}>{buttonLabel}</button>
        </div>
      </div>
  </div>
 
 
      

  

  );
};

export default TimerWidget;