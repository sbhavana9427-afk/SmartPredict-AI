import React from "react";
import {
  Clock3,
  CheckCircle2,
  Target,
  Moon,
  MessageSquareCode,
  Sparkles,
} from "lucide-react";

export default function RecommendationCard({ recommendations }) {
  if (!recommendations || recommendations.length === 0) {
    return null;
  }

  // Helper to determine the best icon based on text keywords
  const getIcon = (text) => {
    const lowerText = text.toLowerCase();
    if (lowerText.includes("study")) {
      return { icon: Clock3, colorClass: "color-cyan" };
    }
    if (lowerText.includes("attendance")) {
      return { icon: CheckCircle2, colorClass: "color-emerald" };
    }
    if (lowerText.includes("assignment")) {
      return { icon: Target, colorClass: "color-purple" };
    }
    if (lowerText.includes("sleep")) {
      return { icon: Moon, colorClass: "color-blue" };
    }
    if (lowerText.includes("participation")) {
      return { icon: MessageSquareCode, colorClass: "color-orange" };
    }
    return { icon: Sparkles, colorClass: "color-purple" };
  };

  return (
    <div className="glass-card">
      <div className="card-header">
        <div className="card-title">
          <div className="card-title-icon color-cyan">
            <Sparkles size={20} />
          </div>
          <div className="card-title-text">
            <h3>AI Recommendations</h3>
            <p>Targeted suggestions to improve academic performance</p>
          </div>
        </div>
      </div>

      <div className="recommendations-container">
        {recommendations.map((rec, index) => {
          const { icon: IconComponent, colorClass } = getIcon(rec);
          return (
            <div key={index} className="recommendation-item">
              <div className={`recommendation-icon-box ${colorClass}`}>
                <IconComponent size={14} />
              </div>
              <span>{rec}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
