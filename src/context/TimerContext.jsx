import React, { createContext, useContext, useState, useEffect } from 'react';

const TimerContext = createContext();

export const useTimer = () => {
  const context = useContext(TimerContext);
  if (!context) {
    throw new Error('useTimer must be used within a TimerProvider');
  }
  return context;
};

export const TimerProvider = ({ children }) => {
  const [fastStart, setFastStart] = useState(null);
  const [fastDuration, setFastDuration] = useState(16); // Default 16 hours
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    // Load timer data from localStorage
    const timerData = localStorage.getItem('fastflow_timer');
    if (timerData) {
      const { start, duration, active } = JSON.parse(timerData);
      setFastStart(start ? new Date(start) : null);
      setFastDuration(duration);
      setIsActive(active);
    }
  }, []);

  const startFast = (duration = 16) => {
    const start = new Date();
    setFastStart(start);
    setFastDuration(duration);
    setIsActive(true);
    
    localStorage.setItem('fastflow_timer', JSON.stringify({
      start: start.toISOString(),
      duration,
      active: true
    }));
  };

  const stopFast = () => {
    setIsActive(false);
    
    // Save fast record to progress
    if (fastStart) {
      const fastRecord = {
        date: new Date().toDateString(),
        startTime: fastStart,
        endTime: new Date(),
        duration: Math.floor((new Date() - fastStart) / (1000 * 60 * 60)) // hours
      };
      
      const existingRecords = JSON.parse(localStorage.getItem('fastflow_records') || '[]');
      existingRecords.push(fastRecord);
      localStorage.setItem('fastflow_records', JSON.stringify(existingRecords));
    }
    
    localStorage.setItem('fastflow_timer', JSON.stringify({
      start: null,
      duration: fastDuration,
      active: false
    }));
  };

  const resetFast = () => {
    setFastStart(null);
    setIsActive(false);
    
    localStorage.setItem('fastflow_timer', JSON.stringify({
      start: null,
      duration: fastDuration,
      active: false
    }));
  };

  return (
    <TimerContext.Provider value={{
      fastStart,
      fastDuration,
      isActive,
      startFast,
      stopFast,
      resetFast
    }}>
      {children}
    </TimerContext.Provider>
  );
};