import React, { useState, useEffect } from 'react';
import { MessageCircle, Send, Smile, Meh, Frown } from 'lucide-react';
import { generateCheckInResponse } from '../services/aiService';

const CheckIn = () => {
  const [message, setMessage] = useState('');
  const [todayCheckIn, setTodayCheckIn] = useState(null);
  const [response, setResponse] = useState('');
  const [loading, setLoading] = useState(false);
  const [mood, setMood] = useState(null);

  useEffect(() => {
    // Check if user already checked in today
    const today = new Date().toDateString();
    const checkIns = JSON.parse(localStorage.getItem('fastflow_checkins') || '[]');
    const todayEntry = checkIns.find(entry => entry.date === today);
    
    if (todayEntry) {
      setTodayCheckIn(todayEntry);
      setMood(todayEntry.mood);
      setMessage(todayEntry.message);
      setResponse(todayEntry.response);
    }
  }, []);

  const moodOptions = [
    { value: 'great', label: 'Great', icon: Smile, score: 5, color: '#28a745' },
    { value: 'good', label: 'Good', icon: Smile, score: 4, color: '#17a2b8' },
    { value: 'okay', label: 'Okay', icon: Meh, score: 3, color: '#ffc107' },
    { value: 'tired', label: 'Tired', icon: Meh, score: 2, color: '#fd7e14' },
    { value: 'struggling', label: 'Struggling', icon: Frown, score: 1, color: '#dc3545' }
  ];

  const handleSubmit = async () => {
    if (!message.trim() || !mood) return;
    
    setLoading(true);
    try {
      // Generate AI response
      const aiResponse = await generateCheckInResponse(message, mood);
      
      // Save check-in
      const checkIn = {
        date: new Date().toDateString(),
        message: message.trim(),
        mood,
        moodScore: moodOptions.find(m => m.value === mood)?.score || 3,
        response: aiResponse,
        timestamp: new Date().toISOString()
      };
      
      const checkIns = JSON.parse(localStorage.getItem('fastflow_checkins') || '[]');
      const existingIndex = checkIns.findIndex(entry => entry.date === checkIn.date);
      
      if (existingIndex >= 0) {
        checkIns[existingIndex] = checkIn;
      } else {
        checkIns.push(checkIn);
      }
      
      localStorage.setItem('fastflow_checkins', JSON.stringify(checkIns));
      
      setTodayCheckIn(checkIn);
      setResponse(aiResponse);
    } catch (error) {
      console.error('Error processing check-in:', error);
      setResponse('Thanks for checking in! Keep up the great work with your fasting journey.');
    } finally {
      setLoading(false);
    }
  };

  const selectedMoodOption = moodOptions.find(m => m.value === mood);

  return (
    <div className="page-content" style={{ padding: '20px 16px' }}>
      <h1 style={{ marginBottom: '20px', color: '#667eea' }}>Daily Check-in</h1>
      
      <div className="card" style={{ marginBottom: '20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', marginBottom: '20px' }}>
          <MessageCircle size={24} color="#667eea" />
          <h3 style={{ marginLeft: '12px', color: '#333' }}>How are you feeling today?</h3>
        </div>
        
        {!todayCheckIn ? (
          <>
            {/* Mood Selection */}
            <div style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', marginBottom: '12px', fontWeight: '500' }}>
                Select your mood:
              </label>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                {moodOptions.map((option) => {
                  const Icon = option.icon;
                  return (
                    <button
                      key={option.value}
                      onClick={() => setMood(option.value)}
                      style={{
                        padding: '8px 12px',
                        border: `2px solid ${mood === option.value ? option.color : '#e9ecef'}`,
                        background: mood === option.value ? option.color : 'white',
                        color: mood === option.value ? 'white' : option.color,
                        borderRadius: '20px',
                        fontSize: '12px',
                        fontWeight: '500',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '4px',
                        transition: 'all 0.3s ease'
                      }}
                    >
                      <Icon size={14} />
                      {option.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Message Input */}
            <div style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>
                Tell me more (optional):
              </label>
              <textarea
                className="input-field"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="How has your fasting been going? Any challenges or wins?"
                rows={4}
                style={{ resize: 'vertical', minHeight: '100px' }}
              />
            </div>

            <button 
              className="btn-primary" 
              onClick={handleSubmit}
              disabled={loading || !mood}
            >
              {loading ? (
                <div className="spinner" style={{ width: '20px', height: '20px', margin: '0 auto' }}></div>
              ) : (
                <>
                  <Send size={16} style={{ marginRight: '8px' }} />
                  Submit Check-in
                </>
              )}
            </button>
          </>
        ) : (
          <>
            {/* Show completed check-in */}
            <div style={{ marginBottom: '20px' }}>
              <div style={{ display: 'flex', alignItems: 'center', marginBottom: '12px' }}>
                <div style={{ 
                  padding: '6px 12px',
                  background: selectedMoodOption?.color,
                  color: 'white',
                  borderRadius: '16px',
                  fontSize: '12px',
                  fontWeight: '500',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px'
                }}>
                  {selectedMoodOption && <selectedMoodOption.icon size={14} />}
                  {selectedMoodOption?.label}
                </div>
              </div>
              
              {message && (
                <div style={{ 
                  background: '#f8f9fa', 
                  padding: '16px', 
                  borderRadius: '12px',
                  marginBottom: '16px',
                  fontSize: '14px',
                  lineHeight: '1.5'
                }}>
                  "{message}"
                </div>
              )}
            </div>

            {response && (
              <div style={{ 
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: 'white',
                padding: '20px',
                borderRadius: '12px',
                fontSize: '14px',
                lineHeight: '1.5'
              }}>
                <div style={{ fontWeight: '500', marginBottom: '8px' }}>
                  💬 Your AI Coach says:
                </div>
                {response}
              </div>
            )}

            <div style={{ 
              textAlign: 'center', 
              marginTop: '20px', 
              fontSize: '14px', 
              color: '#666' 
            }}>
              ✅ You've completed today's check-in. See you tomorrow!
            </div>
          </>
        )}
      </div>

      <div style={{ 
        padding: '16px', 
        background: '#f8f9fa', 
        borderRadius: '12px', 
        fontSize: '14px', 
        color: '#666',
        textAlign: 'center'
      }}>
        💡 Daily check-ins help our AI understand your patterns and provide better guidance
      </div>
    </div>
  );
};

export default CheckIn;