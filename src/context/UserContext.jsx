import React, { createContext, useContext, useState, useEffect } from 'react';

const UserContext = createContext();

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [fastingPlan, setFastingPlan] = useState(null);

  useEffect(() => {
    // Load user data from localStorage
    const userData = localStorage.getItem('fastflow_user');
    const planData = localStorage.getItem('fastflow_plan');
    
    if (userData) {
      setUser(JSON.parse(userData));
    }
    if (planData) {
      setFastingPlan(JSON.parse(planData));
    }
  }, []);

  const updateUser = (userData) => {
    setUser(userData);
    localStorage.setItem('fastflow_user', JSON.stringify(userData));
  };

  const updateFastingPlan = (plan) => {
    setFastingPlan(plan);
    localStorage.setItem('fastflow_plan', JSON.stringify(plan));
  };

  return (
    <UserContext.Provider value={{
      user,
      fastingPlan,
      updateUser,
      updateFastingPlan
    }}>
      {children}
    </UserContext.Provider>
  );
};