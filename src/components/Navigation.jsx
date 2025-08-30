import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Calendar, Timer, TrendingUp, MessageCircle, Mic } from 'lucide-react';

const Navigation = () => {
  const location = useLocation();

  const navItems = [
    { path: '/schedule', icon: Calendar, label: 'Schedule' },
    { path: '/timer', icon: Timer, label: 'Timer' },
    { path: '/progress', icon: TrendingUp, label: 'Progress' },
    { path: '/checkin', icon: MessageCircle, label: 'Check-in' },
    { path: '/journal', icon: Mic, label: 'Journal' }
  ];

  return (
    <nav className="navigation">
      {navItems.map(({ path, icon: Icon, label }) => (
        <Link
          key={path}
          to={path}
          className={`nav-item ${location.pathname === path ? 'active' : ''}`}
        >
          <Icon size={20} />
          <span>{label}</span>
        </Link>
      ))}
    </nav>
  );
};

export default Navigation;