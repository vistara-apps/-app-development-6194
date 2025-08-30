import React from 'react';
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, LineChart, Line } from 'recharts';
import { TrendingUp, Clock, Target, Calendar } from 'lucide-react';

const Progress = () => {
  const getProgressData = () => {
    const records = JSON.parse(localStorage.getItem('fastflow_records') || '[]');
    const checkIns = JSON.parse(localStorage.getItem('fastflow_checkins') || '[]');
    
    // Calculate weekly stats
    const thisWeek = records.filter(record => {
      const recordDate = new Date(record.date);
      const weekAgo = new Date();
      weekAgo.setDate(weekAgo.getDate() - 7);
      return recordDate >= weekAgo;
    });
    
    const totalHours = thisWeek.reduce((sum, record) => sum + record.duration, 0);
    const averageDaily = thisWeek.length > 0 ? totalHours / thisWeek.length : 0;
    
    // Prepare chart data for last 7 days
    const chartData = [];
    for (let i = 6; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const dateString = date.toDateString();
      
      const dayRecord = records.find(r => r.date === dateString);
      const dayCheckIn = checkIns.find(c => c.date === dateString);
      
      chartData.push({
        day: date.toLocaleDateString('en', { weekday: 'short' }),
        hours: dayRecord ? dayRecord.duration : 0,
        mood: dayCheckIn ? dayCheckIn.moodScore : null
      });
    }
    
    return { totalHours, averageDaily, chartData, totalFasts: thisWeek.length };
  };

  const { totalHours, averageDaily, chartData, totalFasts } = getProgressData();

  return (
    <div className="page-content" style={{ padding: '20px 16px' }}>
      <h1 style={{ marginBottom: '20px', color: '#667eea' }}>Your Progress</h1>
      
      {/* Weekly Stats */}
      <div className="card" style={{ marginBottom: '20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', marginBottom: '20px' }}>
          <Calendar size={24} color="#667eea" />
          <h3 style={{ marginLeft: '12px', color: '#333' }}>This Week</h3>
        </div>
        
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '24px', fontWeight: '600', color: '#667eea' }}>
              {Math.round(totalHours)}h
            </div>
            <div style={{ fontSize: '12px', color: '#666' }}>Total Fasted</div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '24px', fontWeight: '600', color: '#667eea' }}>
              {Math.round(averageDaily)}h
            </div>
            <div style={{ fontSize: '12px', color: '#666' }}>Average Daily</div>
          </div>
        </div>
        
        <div style={{ marginTop: '20px', textAlign: 'center' }}>
          <div style={{ fontSize: '18px', fontWeight: '500', color: '#333' }}>
            {totalFasts} fasts completed
          </div>
          <div style={{ fontSize: '12px', color: '#666', marginTop: '4px' }}>
            {totalFasts >= 5 ? '🔥 Great consistency!' : 'Keep building your routine!'}
          </div>
        </div>
      </div>

      {/* Fasting Hours Chart */}
      <div className="card" style={{ marginBottom: '20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', marginBottom: '20px' }}>
          <Clock size={24} color="#667eea" />
          <h3 style={{ marginLeft: '12px', color: '#333' }}>Daily Fasting Hours</h3>
        </div>
        
        <div style={{ height: '200px' }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <XAxis dataKey="day" axisLine={false} tickLine={false} />
              <YAxis hide />
              <Bar dataKey="hours" fill="#667eea" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Mood Trend */}
      <div className="card">
        <div style={{ display: 'flex', alignItems: 'center', marginBottom: '20px' }}>
          <TrendingUp size={24} color="#667eea" />
          <h3 style={{ marginLeft: '12px', color: '#333' }}>Mood Trend</h3>
        </div>
        
        {chartData.some(d => d.mood !== null) ? (
          <div style={{ height: '150px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData.filter(d => d.mood !== null)}>
                <XAxis dataKey="day" axisLine={false} tickLine={false} />
                <YAxis domain={[1, 5]} hide />
                <Line 
                  type="monotone" 
                  dataKey="mood" 
                  stroke="#667eea" 
                  strokeWidth={3}
                  dot={{ fill: '#667eea', strokeWidth: 2 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <div style={{ textAlign: 'center', color: '#666', padding: '40px 20px' }}>
            <div style={{ fontSize: '14px' }}>
              Complete daily check-ins to see your mood trends
            </div>
          </div>
        )}
      </div>

      {totalFasts === 0 && (
        <div style={{ 
          marginTop: '20px', 
          padding: '20px', 
          background: '#f8f9fa', 
          borderRadius: '12px', 
          textAlign: 'center',
          color: '#666'
        }}>
          <Target size={32} color="#667eea" style={{ marginBottom: '12px' }} />
          <div style={{ fontSize: '16px', fontWeight: '500', marginBottom: '8px' }}>
            Start Your First Fast
          </div>
          <div style={{ fontSize: '14px' }}>
            Use the timer to track your fasting sessions and watch your progress grow!
          </div>
        </div>
      )}
    </div>
  );
};

export default Progress;