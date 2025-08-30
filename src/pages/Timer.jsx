import React, { useState, useEffect } from 'react';
import { useTimer } from '../context/TimerContext';
import { useUser } from '../context/UserContext';
import { Play, Pause, RotateCcw } from 'lucide-react';

const Timer = () => {
  const { fastStart, fastDuration, isActive, startFast, stopFast, resetFast } = useTimer();
  const { fastingPlan } = useUser();
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const getElapsedTime = () => {
    if (!fastStart) return { hours: 0, minutes: 0 };
    
    const elapsed = currentTime - fastStart;
    const hours = Math.floor(elapsed / (1000 * 60 * 60));
    const minutes = Math.floor((elapsed % (1000 * 60 * 60)) / (1000 * 60));
    
    return { hours, minutes };
  };

  const getProgress = () => {
    if (!fastStart) return 0;
    
    const elapsed = currentTime - fastStart;
    const totalDuration = fastDuration * 60 * 60 * 1000; // Convert hours to milliseconds
    return Math.min((elapsed / totalDuration) * 100, 100);
  };

  const getRemainingTime = () => {
    if (!fastStart) return { hours: fastDuration, minutes: 0 };
    
    const elapsed = currentTime - fastStart;
    const totalDuration = fastDuration * 60 * 60 * 1000;
    const remaining = Math.max(totalDuration - elapsed, 0);
    
    const hours = Math.floor(remaining / (1000 * 60 * 60));
    const minutes = Math.floor((remaining % (1000 * 60 * 60)) / (1000 * 60));
    
    return { hours, minutes };
  };

  const handleStartFast = () => {
    const duration = fastingPlan ? fastingPlan.fastingWindow : 16;
    startFast(duration);
  };

  const elapsed = getElapsedTime();
  const remaining = getRemainingTime();
  const progress = getProgress();
  const isComplete = progress >= 100;

  return (
    <div className="page-content" style={{ padding: '20px 16px', textAlign: 'center' }}>
      <h1 style={{ marginBottom: '30px', color: '#667eea' }}>Fasting Timer</h1>
      
      <div className="card" style={{ marginBottom: '20px' }}>
        <div 
          className="timer-circle"
          style={{
            background: `conic-gradient(from 0deg, #667eea ${progress * 3.6}deg, #e9ecef ${progress * 3.6}deg)`
          }}
        >
          <div className="timer-inner">
            <div style={{ fontSize: '24px', fontWeight: '600', color: '#667eea', marginBottom: '8px' }}>
              {elapsed.hours}h {elapsed.minutes}m
            </div>
            <div style={{ fontSize: '12px', color: '#666', marginBottom: '4px' }}>
              {isActive ? 'Fasting' : 'Not Active'}
            </div>
            {isActive && !isComplete && (
              <div style={{ fontSize: '12px', color: '#666' }}>
                {remaining.hours}h {remaining.minutes}m left
              </div>
            )}
            {isComplete && (
              <div style={{ fontSize: '12px', color: '#28a745', fontWeight: '500' }}>
                Fast Complete! 🎉
              </div>
            )}
          </div>
        </div>
        
        <div style={{ display: 'flex', gap: '12px', marginTop: '30px' }}>
          {!isActive ? (
            <button className="btn-primary" onClick={handleStartFast}>
              <Play size={16} style={{ marginRight: '8px' }} />
              Start Fast
            </button>
          ) : (
            <button className="btn-secondary" onClick={stopFast}>
              <Pause size={16} style={{ marginRight: '8px' }} />
              End Fast
            </button>
          )}
          
          <button 
            className="btn-secondary" 
            onClick={resetFast}
            style={{ minWidth: '60px' }}
          >
            <RotateCcw size={16} />
          </button>
        </div>
      </div>

      {fastingPlan && (
        <div className="card">
          <h3 style={{ marginBottom: '16px', color: '#333' }}>Today's Plan</h3>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px', color: '#666' }}>
            <div>
              <div>First meal: {fastingPlan.firstMeal}</div>
              <div>Last meal: {fastingPlan.lastMeal}</div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div>{fastingPlan.fastingWindow}h fast</div>
              <div>{fastingPlan.eatingWindow}h eating</div>
            </div>
          </div>
        </div>
      )}

      {isActive && (
        <div style={{ marginTop: '20px', padding: '16px', background: '#f8f9fa', borderRadius: '12px', fontSize: '14px', color: '#666' }}>
          💡 Stay hydrated with water, herbal teas, and black coffee during your fast!
        </div>
      )}
    </div>
  );
};

export default Timer;