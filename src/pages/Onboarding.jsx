import React, { useState } from 'react';
import { useUser } from '../context/UserContext';
import { generateFastingPlan } from '../services/aiService';

const Onboarding = ({ onComplete }) => {
  const { updateUser, updateFastingPlan } = useUser();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    age: '',
    gender: '',
    weight: '',
    goal: '',
    sleepTime: '',
    wakeTime: ''
  });
  const [errors, setErrors] = useState({});

  const validateStep = (stepNumber) => {
    const newErrors = {};
    
    if (stepNumber === 1) {
      if (!formData.age || formData.age < 18) {
        newErrors.age = 'Age must be 18 or older';
      }
      if (!formData.gender) {
        newErrors.gender = 'Please select your gender';
      }
      if (!formData.weight || formData.weight <= 0) {
        newErrors.weight = 'Please enter a valid weight';
      }
    }
    
    if (stepNumber === 2) {
      if (!formData.goal) {
        newErrors.goal = 'Please select your primary goal';
      }
      if (!formData.sleepTime) {
        newErrors.sleepTime = 'Please enter your sleep time';
      }
      if (!formData.wakeTime) {
        newErrors.wakeTime = 'Please enter your wake time';
      }
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(step)) {
      if (step < 2) {
        setStep(step + 1);
      } else {
        handleSubmit();
      }
    }
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      // Save user data
      updateUser(formData);
      
      // Generate AI fasting plan
      const plan = await generateFastingPlan(formData);
      updateFastingPlan(plan);
      
      onComplete();
    } catch (error) {
      console.error('Error creating plan:', error);
      setErrors({ submit: 'Failed to create your plan. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  const updateFormData = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  return (
    <div className="page-content">
      <div className="card" style={{ margin: '20px 16px' }}>
        <h1 style={{ textAlign: 'center', marginBottom: '30px', color: '#667eea' }}>
          Welcome to FastFlow
        </h1>
        
        {step === 1 && (
          <>
            <h2 style={{ marginBottom: '20px' }}>Tell us about yourself</h2>
            
            <div style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>
                Age
              </label>
              <input
                type="number"
                className="input-field"
                value={formData.age}
                onChange={(e) => updateFormData('age', e.target.value)}
                placeholder="Enter your age"
              />
              {errors.age && <div style={{ color: '#c33', fontSize: '14px', marginTop: '4px' }}>{errors.age}</div>}
            </div>

            <div style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>
                Gender
              </label>
              <select
                className="input-field"
                value={formData.gender}
                onChange={(e) => updateFormData('gender', e.target.value)}
              >
                <option value="">Select gender</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
              {errors.gender && <div style={{ color: '#c33', fontSize: '14px', marginTop: '4px' }}>{errors.gender}</div>}
            </div>

            <div style={{ marginBottom: '30px' }}>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>
                Weight (lbs)
              </label>
              <input
                type="number"
                className="input-field"
                value={formData.weight}
                onChange={(e) => updateFormData('weight', e.target.value)}
                placeholder="Enter your weight"
              />
              {errors.weight && <div style={{ color: '#c33', fontSize: '14px', marginTop: '4px' }}>{errors.weight}</div>}
            </div>
          </>
        )}

        {step === 2 && (
          <>
            <h2 style={{ marginBottom: '20px' }}>Your fasting goals</h2>
            
            <div style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>
                Primary Goal
              </label>
              <select
                className="input-field"
                value={formData.goal}
                onChange={(e) => updateFormData('goal', e.target.value)}
              >
                <option value="">Select your goal</option>
                <option value="fat_loss">Fat Loss</option>
                <option value="energy">Increased Energy</option>
                <option value="gut_health">Gut Health</option>
                <option value="longevity">Longevity</option>
              </select>
              {errors.goal && <div style={{ color: '#c33', fontSize: '14px', marginTop: '4px' }}>{errors.goal}</div>}
            </div>

            <div style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>
                Sleep Time
              </label>
              <input
                type="time"
                className="input-field"
                value={formData.sleepTime}
                onChange={(e) => updateFormData('sleepTime', e.target.value)}
              />
              {errors.sleepTime && <div style={{ color: '#c33', fontSize: '14px', marginTop: '4px' }}>{errors.sleepTime}</div>}
            </div>

            <div style={{ marginBottom: '30px' }}>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>
                Wake Time
              </label>
              <input
                type="time"
                className="input-field"
                value={formData.wakeTime}
                onChange={(e) => updateFormData('wakeTime', e.target.value)}
              />
              {errors.wakeTime && <div style={{ color: '#c33', fontSize: '14px', marginTop: '4px' }}>{errors.wakeTime}</div>}
            </div>
          </>
        )}

        {errors.submit && (
          <div className="error-message">{errors.submit}</div>
        )}

        <div style={{ display: 'flex', gap: '12px' }}>
          {step > 1 && (
            <button 
              className="btn-secondary" 
              onClick={() => setStep(step - 1)}
              disabled={loading}
            >
              Back
            </button>
          )}
          <button 
            className="btn-primary" 
            onClick={handleNext}
            disabled={loading}
          >
            {loading ? (
              <div className="spinner" style={{ width: '20px', height: '20px', margin: '0 auto' }}></div>
            ) : (
              step === 2 ? 'Create My Plan' : 'Next'
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Onboarding;