import React from "react";
import { Award, ShieldAlert, Sparkles, TrendingUp } from "lucide-react";

export default function ResultCard({ prediction, confidence }) {
  // Determine badge styling and description based on prediction category
  const getCategoryDetails = (cat) => {
    const formatted = cat ? cat.trim() : "";
    const cleanCat = formatted.replace(/\s+/g, "_").toLowerCase();

    switch (cleanCat) {
      case "excellent":
        return {
          badgeClass: "badge-excellent",
          description:
            "The student is demonstrating outstanding performance across most indicators. Maintain current study patterns and continue setting high standards.",
          icon: Award,
          iconColor: "color-cyan",
        };
      case "good":
        return {
          badgeClass: "badge-good",
          description:
            "The student shows strong, reliable performance. A minor adjustment in study hours or participation will optimize their performance to excellent.",
          icon: Award,
          iconColor: "color-purple",
        };
      case "average":
        return {
          badgeClass: "badge-average",
          description:
            "The student is performing at an acceptable level, but has significant potential for growth. Review recommendations to increase study efficiency.",
          icon: TrendingUp,
          iconColor: "color-blue",
        };
      case "needs_improvement":
      case "needs-improvement":
        return {
          badgeClass: "badge-needs_improvement",
          description:
            "Immediate action is recommended. Current metrics indicate risk of academic difficulty. Review the recommendations to boost attendance and study time.",
          icon: ShieldAlert,
          iconColor: "color-orange",
        };
      default:
        return {
          badgeClass: "badge-average",
          description:
            "Student profile assessment is complete. Review recommendations below to plan optimal academic success pathways.",
          icon: Award,
          iconColor: "color-purple",
        };
    }
  };

  const { badgeClass, description, icon: IconComponent, iconColor } = getCategoryDetails(prediction);
  const confidencePercent = (confidence * 100).toFixed(1);

  return (
    <div className="glass-card result-card-container">
      <div className="result-header-row">
        <div className="card-title">
          <div className={`card-title-icon ${iconColor}`}>
            <IconComponent size={20} />
          </div>
          <div className="card-title-text">
            <h3>Prediction Analysis</h3>
            <p>AI model evaluation based on input features</p>
          </div>
        </div>
        <span className={`result-badge ${badgeClass}`}>{prediction}</span>
      </div>

      <div className="score-display-box">
        <span className="score-label">Predicted Performance Category</span>
        <h2 className="score-main">{prediction}</h2>

        <div className="confidence-container">
          <div className="confidence-text-row">
            <span>Prediction Confidence</span>
            <span>{confidencePercent}%</span>
          </div>
          <div className="progress-bar-bg">
            <div
              className="progress-bar-fill"
              style={{ "--progress-width": `${confidencePercent}%` }}
            ></div>
          </div>
        </div>
      </div>

      <p className="result-explanation-text">{description}</p>
    </div>
  );
}
