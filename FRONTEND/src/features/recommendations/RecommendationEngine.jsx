import { useState, useEffect } from "react";
import { Sparkles, Music, Activity, Quote } from "lucide-react";

const recommendationsDB = {
  Happy: {
    music: ["Walking on Sunshine - Katrina & The Waves", "Happy - Pharrell Williams", "Don't Stop Me Now - Queen"],
    activity: ["Call a friend and share your good mood", "Go for a walk and enjoy the weather", "Start a new creative project"],
    quote: "Happiness is not something ready made. It comes from your own actions."
  },
  Sad: {
    music: ["Fix You - Coldplay", "Someone Like You - Adele", "Let It Be - The Beatles"],
    activity: ["Take a warm bath", "Write down your feelings in a journal", "Watch a comforting movie"],
    quote: "Tears come from the heart and not from the brain."
  },
  Surprised: {
    music: ["Thunderstruck - AC/DC", "Uptown Funk - Bruno Mars", "Bohemian Rhapsody - Queen"],
    activity: ["Try a completely new hobby today", "Read about a random interesting fact", "Explore a new part of your city"],
    quote: "The only thing that should surprise us is that there are still some things that can surprise us."
  },
  Neutral: {
    music: ["Weightless - Marconi Union", "Clair de Lune - Claude Debussy", "Sunset Lover - Petit Biscuit"],
    activity: ["Do a 10-minute meditation session", "Organize your workspace", "Read a chapter of a book"],
    quote: "Peace is the result of retraining your mind to process life as it is, rather than as you think it should be."
  }
};

export default function RecommendationEngine({ mood }) {
  const [recommendations, setRecommendations] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!mood || mood === "Detecting..." || !recommendationsDB[mood.split(' ')[0]]) return;

    setLoading(true);
    // Simulate AI generation delay
    const timer = setTimeout(() => {
      const cleanMood = mood.split(' ')[0]; // remove emojis
      const data = recommendationsDB[cleanMood];
      
      setRecommendations({
        music: data.music[Math.floor(Math.random() * data.music.length)],
        activity: data.activity[Math.floor(Math.random() * data.activity.length)],
        quote: data.quote
      });
      setLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, [mood]);

  if (loading) {
    return (
      <div className="recommendations" style={{ textAlign: "center", padding: "2rem" }}>
        <Sparkles className="brand-icon" style={{ animation: "pulse 1.5s infinite" }} size={32} />
        <p style={{ marginTop: "1rem", color: "#94a3b8" }}>AI is analyzing your mood...</p>
      </div>
    );
  }

  if (!recommendations) return null;

  return (
    <div className="recommendations">
      <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1rem" }}>
        <Sparkles size={20} className="brand-icon" />
        <h2 style={{ fontSize: "1.25rem" }}>Curated for you</h2>
      </div>
      
      <div className="rec-grid">
        <div className="rec-card">
          <h3 style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}><Music size={16} /> Track Suggestion</h3>
          <p>{recommendations.music}</p>
        </div>
        <div className="rec-card">
          <h3 style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}><Activity size={16} /> Activity Suggestion</h3>
          <p>{recommendations.activity}</p>
        </div>
        <div className="rec-card" style={{ gridColumn: "1 / -1" }}>
          <h3 style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}><Quote size={16} /> Daily Quote</h3>
          <p style={{ fontStyle: "italic", color: "#e2e8f0" }}>"{recommendations.quote}"</p>
        </div>
      </div>
    </div>
  );
}
