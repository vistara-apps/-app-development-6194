import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: import.meta.env.VITE_OPENAI_API_KEY || 'demo-key',
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
});

export const generateFastingPlan = async (userData) => {
  try {
    const prompt = `Create a personalized intermittent fasting plan for a ${userData.age}-year-old ${userData.gender} weighing ${userData.weight} lbs. 
    
    Their primary goal is: ${userData.goal}
    They sleep at: ${userData.sleepTime}
    They wake up at: ${userData.wakeTime}
    
    Please provide a JSON response with the following structure:
    {
      "type": "16:8 Intermittent Fasting",
      "fastingWindow": 16,
      "eatingWindow": 8,
      "firstMeal": "12:00",
      "lastMeal": "20:00",
      "description": "A brief description of this fasting method",
      "reasoning": "Why this plan is suitable for this person",
      "tips": ["tip1", "tip2", "tip3"]
    }
    
    Consider their sleep/wake schedule and goal when setting meal times.`;

    const response = await openai.chat.completions.create({
      model: "google/gemini-2.0-flash-001",
      messages: [
        {
          role: "system",
          content: "You are a nutrition expert specializing in intermittent fasting. Provide personalized, safe, and practical fasting recommendations."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      temperature: 0.7,
    });

    const planText = response.choices[0].message.content;
    
    // Try to parse JSON, fallback to default if parsing fails
    try {
      return JSON.parse(planText);
    } catch (parseError) {
      console.warn('Failed to parse AI response, using fallback plan');
      return getFallbackPlan(userData);
    }
  } catch (error) {
    console.error('Error generating fasting plan:', error);
    return getFallbackPlan(userData);
  }
};

export const generateCheckInResponse = async (message, mood) => {
  try {
    const prompt = `A user is doing intermittent fasting and has checked in with the following:
    
    Mood: ${mood}
    Message: "${message}"
    
    As their AI fasting coach, provide a supportive, encouraging response (2-3 sentences max). 
    Give practical advice if they mention challenges, or celebrate their wins. 
    Keep it personal and motivating.`;

    const response = await openai.chat.completions.create({
      model: "google/gemini-2.0-flash-001",
      messages: [
        {
          role: "system",
          content: "You are a supportive AI fasting coach. Provide encouraging, practical advice to help users succeed with intermittent fasting."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      temperature: 0.8,
      max_tokens: 150,
    });

    return response.choices[0].message.content.trim();
  } catch (error) {
    console.error('Error generating check-in response:', error);
    return getFallbackCheckInResponse(mood);
  }
};

// Fallback functions for when API is not available
const getFallbackPlan = (userData) => {
  const wakeHour = parseInt(userData.wakeTime?.split(':')[0] || '7');
  const firstMealHour = Math.max(wakeHour + 5, 12); // At least 5 hours after waking, but not before noon
  const lastMealHour = firstMealHour + 8;

  return {
    type: "16:8 Intermittent Fasting",
    fastingWindow: 16,
    eatingWindow: 8,
    firstMeal: `${firstMealHour}:00`,
    lastMeal: `${lastMealHour}:00`,
    description: "Fast for 16 hours and eat within an 8-hour window. This is the most popular and sustainable form of intermittent fasting.",
    reasoning: `Based on your ${userData.goal} goal and sleep schedule, this 16:8 plan allows you to skip breakfast and have your first meal when you're naturally ready to eat.`,
    tips: [
      "Stay hydrated with water, herbal tea, and black coffee during fasting",
      "Start with nutrient-dense foods when breaking your fast",
      "Listen to your body and adjust timing if needed",
      "Consistency is more important than perfection"
    ]
  };
};

const getFallbackCheckInResponse = (mood) => {
  const responses = {
    great: "That's fantastic! Your positive energy shows that fasting is working well for you. Keep up this amazing momentum!",
    good: "Great to hear you're feeling good! Your body is adapting well to the fasting rhythm. Stay consistent!",
    okay: "Thanks for checking in! Some days feel more challenging than others, and that's completely normal. You're doing great by staying committed.",
    tired: "I hear you - fasting can be tiring sometimes. Make sure you're getting enough sleep and staying hydrated. Your body is still adapting.",
    struggling: "It's okay to have tough days - they're part of the journey. Consider shortening your fast today if needed. Progress isn't always linear!"
  };
  
  return responses[mood] || responses.okay;
};