import React, { useState } from "react";
import { Menu, Bell } from "lucide-react";

export default function Navbar({ activeTab, sidebarOpen, setSidebarOpen }) {
  const [showNotifications, setShowNotifications] = useState(false);

  // Map active tab key to readable title
  const getPageTitle = () => {
    switch (activeTab) {
      case "dashboard":
        return "Dashboard";
      case "predict":
        return "Predict Performance";
      case "history":
        return "Prediction History";
      case "analytics":
        return "Analytics Dashboard";
      case "about":
        return "About SmartPredict";
      case "settings":
        return "Settings";
      default:
        return "SmartPredict AI";
    }
  };

  const getPageSubtitle = () => {
    switch (activeTab) {
      case "dashboard":
        return "Overview of current student metrics and indicators";
      case "predict":
        return "Run AI model analysis for student performance predictions";
      case "history":
        return "Review past records and analytical predictions";
      case "analytics":
        return "Visual representation of student performance metrics";
      case "about":
        return "Learn about the AI models and feature parameters";
      case "settings":
        return "Manage application defaults and preferences";
      default:
        return "AI-Powered student success platform";
    }
  };

  return (
    <header className="navbar">
      <div className="navbar-left">
        <button
          className="menu-toggle"
          onClick={() => setSidebarOpen(!sidebarOpen)}
          aria-label="Toggle menu"
        >
          <Menu size={20} />
        </button>
        <div className="navbar-title">
          <h2>{getPageTitle()}</h2>
          <span className="navbar-subtitle">{getPageSubtitle()}</span>
        </div>
      </div>

      <div className="navbar-right">
        <button
          className="nav-icon-btn"
          onClick={() => setShowNotifications(!showNotifications)}
          aria-label="Notifications"
        >
          <Bell size={20} />
          <span className="notification-badge"></span>
        </button>

        <div className="user-profile">
          <div className="avatar">JD</div>
          <div className="user-info">
            <span className="user-name">John Doe</span>
            <span className="user-role">Educator Admin</span>
          </div>
        </div>
      </div>
    </header>
  );
}
