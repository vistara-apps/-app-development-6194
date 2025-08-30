import React from 'react';
import { useUser } from '../context/UserContext';
import { Clock, Target, Calendar } from 'lucide-react';

const Schedule = () => {
  const { user, fastingPlan } = useUser();

  if (!fastingPlan) {
    return (
      <div className="page-content">
        <div className="loading">
          <div className="spinner"></div>
        </div>
      </div>
    );
  }

  const formatTime = (timeString) => {
    const [hours, minutes] = timeString.split(':');
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour % 12 || 12;
    return `${displayHour}:${minutes} ${ampm}`;
  };

  return (
    <div className="page-content" style={{ padding: '20px 16px' }}>
      <h1 style={{ marginBottom: '20px', color: '#667eea' }}>Your Fasting Schedule</h1>
      
      <div className="card">
        <div style={{ display: 'flex', alignItems: 'center', marginBottom: '16px' }}>
          <Clock size={24} color="#667eea" />
          <h2 style={{ marginLeft: '12px', color: '#333' }}>{fastingPlan.type}</h2>
        </div>
        
        <div style={{ fontSize: '14px', color: '#666', marginBottom: '20px' }}>
          {fastingPlan.description}
        </div>
        
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '20px' }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '12px', color: '#666', marginBottom: '4px' }}>EATING WINDOW</div>
            <div style={{ fontSize: '18px', fontWeight: '600', color: '#667eea' }}>
              {fastingPlan.eatingWindow} hours
            </div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '12px', color: '#666', marginBottom: '4px' }}>FASTING WINDOW</div>
            <div style={{ fontSize: '18px', fontWeight: '600', color: '#667eea' }}>
              {fastingPlan.fastingWindow} hours
            </div>
          </div>
        </div>
        
        <div style={{ borderTop: '1px solid #e9ecef', paddingTop: '20px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
            <div>
              <div style={{ fontSize: '12px', color: '#666' }}>FIRST MEAL</div>
              <div style={{ fontSize: '16px', fontWeight: '500' }}>
                {formatTime(fastingPlan.firstMeal)}
              </div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: '12px', color: '#666' }}>LAST MEAL</div>
              <div style={{ fontSize: '16px', fontWeight: '500' }}>
                {formatTime(fastingPlan.lastMeal)}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="card">
        <div style={{ display: 'flex', alignItems: 'center', marginBottom: '16px' }}>
          <Target size={24} color="#667eea" />
          <h3 style={{ marginLeft: '12px', color: '#333' }}>Personalized for You</h3>
        </div>
        
        <div style={{ fontSize: '14px', color: '#666', lineHeight: '1.5' }}>
          {fastingPlan.reasoning}
        </div>
      </div>

      <div className="card">
        <div style={{ display: 'flex', alignItems: 'center', marginBottom: '16px' }}>
          <Calendar size={24} color="#667eea" />
          <h3 style={{ marginLeft: '12px', color: '#333' }}>Weekly Tips</h3>
        </div>
        
        <ul style={{ paddingLeft: '20px', color: '#666', fontSize: '14px', lineHeight: '1.6' }}>
          {fastingPlan.tips.map((tip, index) => (
            <li key={index} style={{ marginBottom: '8px' }}>{tip}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Schedule;