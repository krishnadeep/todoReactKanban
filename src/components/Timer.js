import React, { useState, useEffect } from 'react';
import { Play, Pause, Square } from 'lucide-react';

const Timer = ({ task, onTimeUpdate }) => {
  const [isRunning, setIsRunning] = useState(false);
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    let interval;
    if (isRunning) {
      interval = setInterval(() => {
        setSeconds(s => s + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isRunning]);

  const formatTime = (totalSeconds) => {
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const secs = totalSeconds % 60;
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleStop = () => {
    setIsRunning(false);
    onTimeUpdate(task.id, (task.timeSpent || 0) + seconds);
    setSeconds(0);
  };

  return (
    <div className="timer">
      <span>{formatTime((task.timeSpent || 0) + seconds)}</span>
      <button onClick={() => setIsRunning(!isRunning)}>
        {isRunning ? <Pause size={16} /> : <Play size={16} />}
      </button>
      <button onClick={handleStop}><Square size={16} /></button>
    </div>
  );
};

export default Timer;
