import React, { useState, useEffect } from "react";

function Stopwatch() {

  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    let interval;

    if (isRunning && !isPaused) {
      interval = setInterval(() => {
        setTime(prevTime => prevTime + 1);
      }, 1000);
    }

    return () => clearInterval(interval);

  }, [isRunning, isPaused]);

  // Start
  const handleStart = () => {
    setTime(0);
    setIsRunning(true);
    setIsPaused(false);
  };

  // Stop
  const handleStop = () => {
    setIsRunning(false);
    setTime(0);
  };

  // Pause
  const handlePause = () => {
    setIsPaused(true);
  };

  // Resume
  const handleResume = () => {
    setIsPaused(false);
    setIsRunning(true);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Stopwatch</h1>

      <h2>{time} seconds</h2>

      <button onClick={handleStart}>Start</button>
      <button onClick={handleStop}>Stop</button>
      <button onClick={handlePause}>Pause</button>
      <button onClick={handleResume}>Resume</button>
    </div>
  );
}

export default Stopwatch;