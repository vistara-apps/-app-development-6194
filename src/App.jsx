import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navigation from './components/Navigation';
import Onboarding from './pages/Onboarding';
import Schedule from './pages/Schedule';
import Timer from './pages/Timer';
import Progress from './pages/Progress';
import CheckIn from './pages/CheckIn';
import Journal from './pages/Journal';
import { UserProvider } from './context/UserContext';
import { TimerProvider } from './context/TimerContext';

function App() {
  const [isOnboarded, setIsOnboarded] = useState(false);

  useEffect(() => {
    // Check if user has completed onboarding
    const userData = localStorage.getItem('fastflow_user');
    setIsOnboarded(!!userData);
  }, []);

  return (
    <UserProvider>
      <TimerProvider>
        <Router>
          <div className="container">
            {!isOnboarded ? (
              <Onboarding onComplete={() => setIsOnboarded(true)} />
            ) : (
              <>
                <div className="page-content">
                  <Routes>
                    <Route path="/" element={<Navigate to="/schedule" />} />
                    <Route path="/schedule" element={<Schedule />} />
                    <Route path="/timer" element={<Timer />} />
                    <Route path="/progress" element={<Progress />} />
                    <Route path="/checkin" element={<CheckIn />} />
                    <Route path="/journal" element={<Journal />} />
                  </Routes>
                </div>
                <Navigation />
              </>
            )}
          </div>
        </Router>
      </TimerProvider>
    </UserProvider>
  );
}

export default App;