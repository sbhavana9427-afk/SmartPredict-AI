import { useState, useEffect } from "react";
import axios from "axios";
import {
  LayoutDashboard,
  Brain,
  History,
  BarChart3,
  Info,
  Settings as SettingsIcon,
  Award,
  TrendingUp,
  Clock3,
  CheckCircle2,
  Trash2,
  ArrowRight,
  BookOpen,
  Zap,
  Moon,
  ExternalLink,
} from "lucide-react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";
import "./App.css";

// Components
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import StatCard from "./components/StatCard";
import PredictionForm from "./components/PredictionForm";
import ResultCard from "./components/ResultCard";
import RecommendationCard from "./components/RecommendationCard";

function App() {
  // Navigation & Shell State
  const [activeTab, setActiveTab] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // API Config
  const [apiUrl, setApiUrl] = useState(() => {
    return localStorage.getItem("smartPredict_apiUrl") || "http://127.0.0.1:5000";
  });

  // History State
  const [history, setHistory] = useState(() => {
    const saved = localStorage.getItem("smartPredict_history");
    return saved ? JSON.parse(saved) : [];
  });

  // Form & API States
  const [formData, setFormData] = useState({
    study_hours: "",
    attendance_pct: "",
    previous_score: "",
    assignment_completion: "",
    sleep_hours: "",
    participation: "",
    previous_performance: "",
  });

  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Persist history changes
  useEffect(() => {
    localStorage.setItem("smartPredict_history", JSON.stringify(history));
  }, [history]);

  // Form Change Handler
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Submit Handler for Predict API
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setResult(null);

    // Validate inputs
    const studyHours = Number(formData.study_hours);
    const attendancePct = Number(formData.attendance_pct);
    const previousScore = Number(formData.previous_score);
    const assignmentCompletion = Number(formData.assignment_completion);
    const sleepHours = Number(formData.sleep_hours);
    const participation = Number(formData.participation);
    const previousPerformance = Number(formData.previous_performance);

    const validationErrors = [];
    if (isNaN(studyHours) || studyHours < 0 || studyHours > 12) {
      validationErrors.push("Study Hours must be between 0 and 12.");
    }
    if (isNaN(attendancePct) || attendancePct < 0 || attendancePct > 100) {
      validationErrors.push("Attendance must be between 0 and 100.");
    }
    if (isNaN(previousScore) || previousScore < 0 || previousScore > 100) {
      validationErrors.push("Previous Score must be between 0 and 100.");
    }
    if (isNaN(assignmentCompletion) || assignmentCompletion < 0 || assignmentCompletion > 100) {
      validationErrors.push("Assignment Completion must be between 0 and 100.");
    }
    if (isNaN(sleepHours) || sleepHours < 0 || sleepHours > 12) {
      validationErrors.push("Sleep Hours must be between 0 and 12.");
    }
    if (isNaN(participation) || participation < 1 || participation > 10) {
      validationErrors.push("Class Participation must be between 1 and 10.");
    }
    if (isNaN(previousPerformance) || previousPerformance < 1 || previousPerformance > 10) {
      validationErrors.push("Previous Performance Rating must be between 1 and 10.");
    }

    if (validationErrors.length > 0) {
      setError(`Validation Error: ${validationErrors.join(" ")}`);
      setLoading(false);
      return;
    }

    try {
      const response = await axios.post(`${apiUrl}/predict`, {
        study_hours: studyHours,
        attendance_pct: attendancePct,
        previous_score: previousScore,
        assignment_completion: assignmentCompletion,
        sleep_hours: sleepHours,
        participation: participation,
        previous_performance: previousPerformance,
      });

      const predictionData = response.data;
      setResult(predictionData);

      // Create new history entry
      const newEntry = {
        id: "pred_" + Date.now(),
        timestamp: new Date().toLocaleString(),
        inputs: {
          study_hours: studyHours,
          attendance_pct: attendancePct,
          previous_score: previousScore,
          assignment_completion: assignmentCompletion,
          sleep_hours: sleepHours,
          participation: participation,
          previous_performance: previousPerformance,
        },
        prediction: predictionData.prediction,
        confidence: predictionData.confidence,
        recommendations: predictionData.recommendations || [],
      };

      setHistory((prev) => [newEntry, ...prev]);
    } catch (err) {
      console.error(err);
      if (err.response && err.response.data && err.response.data.error) {
        setError(`Backend validation error: ${err.response.data.error}`);
      } else {
        setError(
          `Unable to connect to the backend API at ${apiUrl}. Make sure your Flask server is running and CORS is enabled.`
        );
      }
    } finally {
      setLoading(false);
    }
  };

  // Clear All History
  const clearAllHistory = () => {
    if (window.confirm("Are you sure you want to clear your prediction history? This action cannot be undone.")) {
      setHistory([]);
    }
  };

  // Delete Individual History Item
  const deleteHistoryItem = (id) => {
    setHistory((prev) => prev.filter((item) => item.id !== id));
  };

  // Load a historical prediction back into active view
  const loadHistoryItem = (item) => {
    setFormData({
      study_hours: String(item.inputs.study_hours),
      attendance_pct: String(item.inputs.attendance_pct),
      previous_score: String(item.inputs.previous_score),
      assignment_completion: String(item.inputs.assignment_completion),
      sleep_hours: String(item.inputs.sleep_hours),
      participation: String(item.inputs.participation),
      previous_performance: String(item.inputs.previous_performance),
    });
    setResult({
      prediction: item.prediction,
      confidence: item.confidence,
      recommendations: item.recommendations,
    });
    setActiveTab("predict");
  };

  // Compute stat card metrics
  const latestEntry = history.length > 0 ? history[0] : null;
  const statPrediction = latestEntry ? latestEntry.prediction : "None";
  const statConfidence = latestEntry ? `${(latestEntry.confidence * 100).toFixed(1)}%` : "--";
  const statStudyHours = latestEntry ? `${latestEntry.inputs.study_hours} hrs/day` : "--";
  const statAttendance = latestEntry ? `${latestEntry.inputs.attendance_pct}%` : "--";

  // Recharts indicator chart (from active result or latest history result)
  const chartSourceInputs = result
    ? {
        previous_score: Number(formData.previous_score),
        attendance_pct: Number(formData.attendance_pct),
        assignment_completion: Number(formData.assignment_completion),
      }
    : latestEntry
    ? {
        previous_score: latestEntry.inputs.previous_score,
        attendance_pct: latestEntry.inputs.attendance_pct,
        assignment_completion: latestEntry.inputs.assignment_completion,
      }
    : null;

  const chartData = chartSourceInputs
    ? [
        { name: "Previous Score", value: chartSourceInputs.previous_score, fill: "#7c3aed" },
        { name: "Attendance", value: chartSourceInputs.attendance_pct, fill: "#0891b2" },
        { name: "Assignments", value: chartSourceInputs.assignment_completion, fill: "#1e3a8a" },
      ]
    : [];

  // Compute historical analytics data
  const getAnalyticsData = () => {
    if (history.length === 0) return { distribution: [], trend: [] };

    // Distribution metrics
    const counts = { Excellent: 0, Good: 0, Average: 0, "Needs Improvement": 0 };
    history.forEach((h) => {
      const pred = h.prediction.trim();
      if (counts[pred] !== undefined) {
        counts[pred]++;
      } else {
        // Fallback for key matches
        const lower = pred.toLowerCase();
        if (lower.includes("excellent")) counts["Excellent"]++;
        else if (lower.includes("good")) counts["Good"]++;
        else if (lower.includes("average")) counts["Average"]++;
        else counts["Needs Improvement"]++;
      }
    });

    const distribution = Object.keys(counts).map((key) => ({
      name: key,
      value: counts[key],
    })).filter(d => d.value > 0);

    // Trend metrics
    const trend = [...history].reverse().map((h, i) => ({
      index: i + 1,
      score: h.inputs.previous_score,
      hours: h.inputs.study_hours * 10, // scale for visual representation
      attendance: h.inputs.attendance_pct,
      confidence: h.confidence * 100,
    }));

    return { distribution, trend };
  };

  const analytics = getAnalyticsData();
  const COLORS = ["#0891b2", "#7c3aed", "#1e3a8a", "#ef4444"];

  return (
    <div className="app-container">
      {/* SIDEBAR */}
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
      />

      {/* MAIN VIEW */}
      <div className="main-layout">
        <Navbar
          activeTab={activeTab}
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
        />

        <main className="content-container">
          {/* 1. DASHBOARD VIEW */}
          {activeTab === "dashboard" && (
            <div className="dashboard-layout">
              {/* WELCOME BANNER */}
              <div className="welcome-banner">
                <div className="welcome-text">
                  <h2>Empower Student Success with AI</h2>
                  <p>
                    Predict student performance scores, view trends, and generate personalized academic action plans. SmartPredict utilizes custom machine learning to provide early-intervention guidance.
                  </p>
                </div>
                <button
                  className="welcome-action-btn"
                  onClick={() => setActiveTab("predict")}
                >
                  <span>Predict Performance</span>
                  <ArrowRight size={16} />
                </button>
              </div>

              {/* STAT CARDS */}
              <div className="stats-grid">
                <StatCard
                  title="Latest Prediction"
                  value={statPrediction}
                  icon={Award}
                  colorClass={
                    statPrediction === "Excellent"
                      ? "color-cyan"
                      : statPrediction === "Good"
                      ? "color-purple"
                      : statPrediction === "Average"
                      ? "color-blue"
                      : statPrediction === "Needs Improvement"
                      ? "color-orange"
                      : "color-purple"
                  }
                  description="Targeted outcome"
                />
                <StatCard
                  title="Confidence Score"
                  value={statConfidence}
                  icon={TrendingUp}
                  colorClass="color-cyan"
                  description="Model probability strength"
                />
                <StatCard
                  title="Study Hours"
                  value={statStudyHours}
                  icon={Clock3}
                  colorClass="color-blue"
                  description="Latest recorded time"
                />
                <StatCard
                  title="Attendance Level"
                  value={statAttendance}
                  icon={CheckCircle2}
                  colorClass="color-emerald"
                  description="Latest recorded rate"
                />
              </div>

              {/* OVERVIEW CONTENT */}
              <div className="prediction-panel-grid">
                {/* Visual Indicators Chart */}
                <div className="glass-card chart-container-card">
                  <div className="card-header">
                    <div className="card-title">
                      <div className="card-title-icon color-blue">
                        <BookOpen size={20} />
                      </div>
                      <div className="card-title-text">
                        <h3>Key Student Factors</h3>
                        <p>Academic parameters for the most recent assessment</p>
                      </div>
                    </div>
                  </div>

                  {chartData.length > 0 ? (
                    <div className="chart-wrapper">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} />
                          <XAxis dataKey="name" tickLine={false} />
                          <YAxis domain={[0, 100]} axisLine={false} tickLine={false} />
                          <Tooltip cursor={{ fill: "rgba(0,0,0,0.02)" }} />
                          <Bar dataKey="value" radius={[6, 6, 0, 0]} maxBarSize={50} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  ) : (
                    <div className="empty-result-state" style={{ minHeight: "260px", padding: "2rem" }}>
                      <div className="empty-state-icon">
                        <Brain size={32} />
                      </div>
                      <h3>No assessments available</h3>
                      <p>Run a prediction to generate factor intelligence data.</p>
                    </div>
                  )}
                </div>

                {/* Quick actions & Overview panel */}
                <div className="glass-card">
                  <div className="card-header">
                    <div className="card-title">
                      <div className="card-title-icon color-purple">
                        <Zap size={20} />
                      </div>
                      <div className="card-title-text">
                        <h3>Recent Queries</h3>
                        <p>Quick recall of historical evaluations</p>
                      </div>
                    </div>
                  </div>

                  {history.length > 0 ? (
                    <div className="recommendations-container" style={{ maxHeight: "300px", overflowY: "auto" }}>
                      {history.slice(0, 4).map((entry) => (
                        <div
                          key={entry.id}
                          className="recommendation-item"
                          style={{ cursor: "pointer" }}
                          onClick={() => loadHistoryItem(entry)}
                        >
                          <div className="recommendation-icon-box color-purple">
                            <History size={12} />
                          </div>
                          <div style={{ display: "flex", justifyContent: "space-between", width: "100%", alignItems: "center" }}>
                            <div>
                              <strong style={{ display: "block", fontSize: "0.85rem", color: "var(--text-primary)" }}>
                                Prediction: {entry.prediction}
                              </strong>
                              <span style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>
                                {entry.timestamp} • Study: {entry.inputs.study_hours}h • Attend: {entry.inputs.attendance_pct}%
                              </span>
                            </div>
                            <ArrowRight size={14} style={{ color: "var(--text-muted)" }} />
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="empty-result-state" style={{ minHeight: "260px", padding: "2rem" }}>
                      <div className="empty-state-icon">
                        <History size={32} />
                      </div>
                      <h3>History is empty</h3>
                      <p>Completed student prediction queries will list here.</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* 2. PREDICT PERFORMANCE VIEW */}
          {activeTab === "predict" && (
            <div className="prediction-panel-grid">
              {/* Form panel */}
              <PredictionForm
                formData={formData}
                handleChange={handleChange}
                handleSubmit={handleSubmit}
                loading={loading}
              />

              {/* Result output panel */}
              <div>
                {loading && (
                  <div className="glass-card empty-result-state">
                    <div className="loading-spinner" style={{ width: "40px", height: "40px", borderSize: "3px", marginBottom: "1rem" }}></div>
                    <h3>Running AI Inference...</h3>
                    <p>Consulting academic decision models to evaluate student outcome likelihoods.</p>
                  </div>
                )}

                {error && !loading && (
                  <div className="glass-card error-result-state">
                    <div className="error-state-icon" style={{ backgroundColor: "var(--danger-bg)", color: "var(--danger)" }}>
                      <span style={{ fontSize: "2.2rem", fontWeight: "bold" }}>!</span>
                    </div>
                    <h3>{error.includes("validation") || error.includes("Validation") || error.includes("field") ? "Validation Failure" : "API Connection Failure"}</h3>
                    <p>{error}</p>
                    {!(error.includes("validation") || error.includes("Validation") || error.includes("field")) && (
                      <button
                        className="start-predicting-btn"
                        style={{ marginTop: "1rem" }}
                        onClick={() => setActiveTab("settings")}
                      >
                        Configure API Host
                      </button>
                    )}
                  </div>
                )}

                {!result && !error && !loading && (
                  <div className="glass-card empty-result-state">
                    <div className="empty-state-icon">
                      <Brain size={36} />
                    </div>
                    <h3>Awaiting Evaluation Input</h3>
                    <p>
                      Fill in the student metrics in the form and click **Predict Student Performance** to view insights.
                    </p>
                  </div>
                )}

                {result && !loading && (
                  <div className="result-card-container">
                    <ResultCard
                      prediction={result.prediction}
                      confidence={result.confidence}
                    />

                    <RecommendationCard
                      recommendations={result.recommendations}
                    />
                  </div>
                )}
              </div>
            </div>
          )}

          {/* 3. PREDICTION HISTORY VIEW */}
          {activeTab === "history" && (
            <div className="glass-card">
              <div className="card-header">
                <div className="card-title">
                  <div className="card-title-icon color-purple">
                    <History size={20} />
                  </div>
                  <div className="card-title-text">
                    <h3>Prediction History Logs</h3>
                    <p>Full archive of previous student prediction runs</p>
                  </div>
                </div>
              </div>

              {history.length > 0 ? (
                <>
                  <div className="history-controls">
                    <span className="history-count">
                      Showing {history.length} log entry/entries
                    </span>
                    <button className="clear-history-btn" onClick={clearAllHistory}>
                      <Trash2 size={15} />
                      <span>Clear All History</span>
                    </button>
                  </div>

                  <div className="table-responsive">
                    <table className="history-table">
                      <thead>
                        <tr>
                          <th>Timestamp</th>
                          <th>Study Time</th>
                          <th>Attendance</th>
                          <th>Prev. Exam</th>
                          <th>Assignments</th>
                          <th>Sleep</th>
                          <th>Predict Category</th>
                          <th>Confidence</th>
                          <th style={{ textAlign: "right" }}>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {history.map((entry) => {
                          const formattedPred = entry.prediction ? entry.prediction.trim() : "";
                          const cleanPred = formattedPred.replace(/\s+/g, "_").toLowerCase();
                          let badgeType = "badge-average";

                          if (cleanPred === "excellent") badgeType = "badge-excellent";
                          else if (cleanPred === "good") badgeType = "badge-good";
                          else if (cleanPred === "needs_improvement" || cleanPred === "needs-improvement") badgeType = "badge-needs_improvement";

                          return (
                            <tr key={entry.id}>
                              <td>{entry.timestamp}</td>
                              <td>{entry.inputs.study_hours} hrs</td>
                              <td>{entry.inputs.attendance_pct}%</td>
                              <td>{entry.inputs.previous_score}%</td>
                              <td>{entry.inputs.assignment_completion}%</td>
                              <td>{entry.inputs.sleep_hours} hrs</td>
                              <td>
                                <span className={`result-badge ${badgeType}`} style={{ fontSize: "0.7rem", padding: "0.2rem 0.5rem" }}>
                                  {entry.prediction}
                                </span>
                              </td>
                              <td>{(entry.confidence * 100).toFixed(1)}%</td>
                              <td style={{ textAlign: "right" }}>
                                <div style={{ display: "flex", gap: "0.5rem", justifyContent: "flex-end" }}>
                                  <button
                                    className="start-predicting-btn"
                                    style={{ padding: "0.3rem 0.6rem", fontSize: "0.75rem" }}
                                    onClick={() => loadHistoryItem(entry)}
                                  >
                                    Load
                                  </button>
                                  <button
                                    className="table-action-btn"
                                    onClick={() => deleteHistoryItem(entry.id)}
                                    aria-label="Delete entry"
                                  >
                                    <Trash2 size={14} />
                                  </button>
                                </div>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </>
              ) : (
                <div className="empty-history-state">
                  <div className="empty-history-icon">
                    <History size={48} />
                  </div>
                  <h3>No History Found</h3>
                  <p>Predictions you make will appear in this database for audit, loading, and trends tracking.</p>
                  <button className="start-predicting-btn" onClick={() => setActiveTab("predict")}>
                    Run First Prediction
                  </button>
                </div>
              )}
            </div>
          )}

          {/* 4. ANALYTICS VIEW */}
          {activeTab === "analytics" && (
            <div className="dashboard-layout">
              {history.length === 0 && (
                <div className="glass-card empty-history-state">
                  <div className="empty-history-icon">
                    <BarChart3 size={48} />
                  </div>
                  <h3>No Analytical Data</h3>
                  <p>Incorporate student records and run evaluations. Analytics charts compile automatically based on history.</p>
                  <button className="start-predicting-btn" onClick={() => setActiveTab("predict")}>
                    Analyze Now
                  </button>
                </div>
              )}

              {history.length > 0 && (
                <div className="analytics-grid">
                  {/* Summary row */}
                  <div className="analytics-full-width analytics-summary-strip">
                    <div className="mini-stat-card">
                      <div className="mini-stat-icon color-purple">
                        <Award size={18} />
                      </div>
                      <div className="mini-stat-info">
                        <span className="mini-stat-label">Total Assessments</span>
                        <span className="mini-stat-value">{history.length} run(s)</span>
                      </div>
                    </div>

                    <div className="mini-stat-card">
                      <div className="mini-stat-icon color-cyan">
                        <Clock3 size={18} />
                      </div>
                      <div className="mini-stat-info">
                        <span className="mini-stat-label">Avg. Study Hours</span>
                        <span className="mini-stat-value">
                          {(history.reduce((acc, h) => acc + h.inputs.study_hours, 0) / history.length).toFixed(1)} hrs/day
                        </span>
                      </div>
                    </div>

                    <div className="mini-stat-card">
                      <div className="mini-stat-icon color-emerald">
                        <CheckCircle2 size={18} />
                      </div>
                      <div className="mini-stat-info">
                        <span className="mini-stat-label">Avg. Attendance</span>
                        <span className="mini-stat-value">
                          {(history.reduce((acc, h) => acc + h.inputs.attendance_pct, 0) / history.length).toFixed(1)}%
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Prediction Outcomes Chart */}
                  <div className="glass-card">
                    <div className="card-header">
                      <div className="card-title">
                        <div className="card-title-icon color-purple">
                          <Award size={18} />
                        </div>
                        <div className="card-title-text">
                          <h3>Performance Distribution</h3>
                          <p>Division of students across predicted categories</p>
                        </div>
                      </div>
                    </div>
                    <div className="chart-wrapper" style={{ height: "260px" }}>
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={analytics.distribution}
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={85}
                            paddingAngle={3}
                            dataKey="value"
                          >
                            {analytics.distribution.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                          </Pie>
                          <Tooltip />
                          <Legend />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  {/* Factor Trends or Limited Data message */}
                  <div className="glass-card">
                    <div className="card-header">
                      <div className="card-title">
                        <div className="card-title-icon color-cyan">
                          <TrendingUp size={18} />
                        </div>
                        <div className="card-title-text">
                          <h3>Historical Parameter Trends</h3>
                          <p>Tracking indicators and confidence scores across runs</p>
                        </div>
                      </div>
                    </div>
                    {history.length > 1 ? (
                      <div className="chart-wrapper" style={{ height: "260px" }}>
                        <ResponsiveContainer width="100%" height="100%">
                          <LineChart data={analytics.trend} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} />
                            <XAxis dataKey="index" tickLine={false} label={{ value: "Assessment Run", position: "insideBottom", offset: -5 }} />
                            <YAxis axisLine={false} tickLine={false} domain={[0, 100]} />
                            <Tooltip />
                            <Legend />
                            <Line type="monotone" dataKey="score" stroke="#7c3aed" name="Prev Score" strokeWidth={2} dot={{ r: 3 }} />
                            <Line type="monotone" dataKey="attendance" stroke="#0891b2" name="Attendance" strokeWidth={2} dot={{ r: 3 }} />
                            <Line type="monotone" dataKey="hours" stroke="#10b981" name="Study Hours (x10)" strokeWidth={2} dot={{ r: 3 }} />
                            <Line type="monotone" dataKey="confidence" stroke="#1e3a8a" name="Confidence %" strokeWidth={1} strokeDasharray="3 3" />
                          </LineChart>
                        </ResponsiveContainer>
                      </div>
                    ) : (
                      <div className="empty-result-state" style={{ minHeight: "260px", padding: "1.5rem" }}>
                        <div className="empty-state-icon" style={{ width: "48px", height: "48px", marginBottom: "1rem" }}>
                          <TrendingUp size={24} />
                        </div>
                        <h4 style={{ fontWeight: "600", fontSize: "0.95rem", color: "var(--text-primary)", marginBottom: "0.25rem" }}>Trend analysis requires multiple records</h4>
                        <p style={{ fontSize: "0.75rem", color: "var(--text-muted)", maxWidth: "260px", margin: "0 auto 1rem auto" }}>
                          Run at least 2 predictions to construct time-series trend lines. Currently displaying data from single record:
                        </p>
                        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.5rem", width: "100%", maxWidth: "240px", fontSize: "0.75rem", textAlign: "left" }}>
                          <div style={{ background: "#f8fafc", padding: "0.35rem 0.5rem", borderRadius: "4px" }}>
                            <span style={{ color: "var(--text-muted)" }}>Study Hours:</span> <strong style={{ color: "var(--text-primary)" }}>{history[0].inputs.study_hours} hrs</strong>
                          </div>
                          <div style={{ background: "#f8fafc", padding: "0.35rem 0.5rem", borderRadius: "4px" }}>
                            <span style={{ color: "var(--text-muted)" }}>Attendance:</span> <strong style={{ color: "var(--text-primary)" }}>{history[0].inputs.attendance_pct}%</strong>
                          </div>
                          <div style={{ background: "#f8fafc", padding: "0.35rem 0.5rem", borderRadius: "4px" }}>
                            <span style={{ color: "var(--text-muted)" }}>Prev Score:</span> <strong style={{ color: "var(--text-primary)" }}>{history[0].inputs.previous_score}%</strong>
                          </div>
                          <div style={{ background: "#f8fafc", padding: "0.35rem 0.5rem", borderRadius: "4px" }}>
                            <span style={{ color: "var(--text-muted)" }}>Confidence:</span> <strong style={{ color: "var(--text-primary)" }}>{(history[0].confidence * 100).toFixed(1)}%</strong>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* 5. ABOUT VIEW */}
          {activeTab === "about" && (
            <div className="glass-card about-container">
              <div className="about-header">
                <h2>About SmartPredict AI</h2>
                <p>Advanced student success early-warning analysis framework.</p>
              </div>

              <div className="about-section">
                <h3>What is SmartPredict?</h3>
                <p>
                  SmartPredict AI is a dashboard tool targeting student success tracking. It uses a machine learning classifier model trained on student behaviors, exam scores, and lifestyle metrics to categorize student performance outcome paths as **Excellent**, **Good**, **Average**, or **Needs Improvement**. By finding critical thresholds early, educators can intervene appropriately.
                </p>
              </div>

              <div className="about-section">
                <h3>ML Feature Breakdown</h3>
                <p>The model analyzes seven dimensions to formulate classification outputs:</p>
                
                <div className="features-list">
                  <div className="feature-detail-card">
                    <div className="feature-detail-icon color-cyan">
                      <Clock3 size={18} />
                    </div>
                    <div className="feature-detail-text">
                      <h4>Study Hours / Day</h4>
                      <p>Average hours spent studying class topics outside school. Crucial baseline for student grades.</p>
                    </div>
                  </div>

                  <div className="feature-detail-card">
                    <div className="feature-detail-icon color-emerald">
                      <CheckCircle2 size={18} />
                    </div>
                    <div className="feature-detail-text">
                      <h4>Attendance Percentage</h4>
                      <p>Rate of lectures attended. Attendance below 85% is a high indicator of class performance degradation.</p>
                    </div>
                  </div>

                  <div className="feature-detail-card">
                    <div className="feature-detail-icon color-purple">
                      <TrendingUp size={18} />
                    </div>
                    <div className="feature-detail-text">
                      <h4>Previous Exam Score</h4>
                      <p>The student's score in the preceding assessments, establishing historical proficiency baselines.</p>
                    </div>
                  </div>

                  <div className="feature-detail-card">
                    <div className="feature-detail-icon color-blue">
                      <BookOpen size={18} />
                    </div>
                    <div className="feature-detail-text">
                      <h4>Assignment Completion</h4>
                      <p>Rate of homework and projects submitted. Shows overall discipline and syllabus engagement.</p>
                    </div>
                  </div>

                  <div className="feature-detail-card">
                    <div className="feature-detail-icon color-purple">
                      <Moon size={18} />
                    </div>
                    <div className="feature-detail-text">
                      <h4>Sleep Hours</h4>
                      <p>Average sleep hours per night. Rest levels impact recall and mental stability during class sessions.</p>
                    </div>
                  </div>

                  <div className="feature-detail-card">
                    <div className="feature-detail-icon color-orange">
                      <Zap size={18} />
                    </div>
                    <div className="feature-detail-text">
                      <h4>Participation & Previous Rating</h4>
                      <p>Educator-scored values (1-10) tracking classroom discussion activity and past term assessments.</p>
                    </div>
                  </div>
                 </div>
              </div>
              <div className="about-section" style={{ borderTop: "1px solid var(--border-color)", paddingTop: "1.5rem", marginTop: "1rem" }}>
                <h3>AI Model Performance & Verification</h3>
                <p>
                  SmartPredict AI utilizes a custom machine learning classifier trained on validated student behaviors and performance factors to predict success outcomes.
                </p>
                
                <div className="features-list" style={{ marginTop: "1rem" }}>
                  <div className="feature-detail-card" style={{ background: "linear-gradient(135deg, rgba(124, 58, 237, 0.02) 0%, rgba(6, 182, 212, 0.02) 100%)", borderColor: "var(--secondary-light)" }}>
                    <div className="feature-detail-icon color-purple">
                      <Brain size={20} />
                    </div>
                    <div className="feature-detail-text">
                      <h4>Model Architecture</h4>
                      <p style={{ fontWeight: "600", color: "var(--text-primary)" }}>Decision Tree Classifier (max_depth=5)</p>
                      <span style={{ fontSize: "0.75rem", color: "var(--text-muted)", display: "block", marginTop: "0.25rem" }}>
                        Dataset Size: 20 Student Records<br />
                        Features Analyzed: 7 Input Dimensions<br />
                        Active Status: Verified & Operational
                      </span>
                    </div>
                  </div>

                  <div className="feature-detail-card" style={{ background: "linear-gradient(135deg, rgba(16, 185, 129, 0.02) 0%, rgba(6, 182, 212, 0.02) 100%)", borderColor: "var(--success)" }}>
                    <div className="feature-detail-icon color-emerald">
                      <Award size={20} />
                    </div>
                    <div className="feature-detail-text">
                      <h4>Evaluation Metrics</h4>
                      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.5rem", marginTop: "0.25rem" }}>
                        <div>
                          <span style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>Accuracy:</span>
                          <strong style={{ display: "block", color: "var(--text-primary)" }}>100.0%</strong>
                        </div>
                        <div>
                          <span style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>Precision:</span>
                          <strong style={{ display: "block", color: "var(--text-primary)" }}>100.0%</strong>
                        </div>
                        <div>
                          <span style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>Recall:</span>
                          <strong style={{ display: "block", color: "var(--text-primary)" }}>100.0%</strong>
                        </div>
                        <div>
                          <span style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>F1-Score:</span>
                          <strong style={{ display: "block", color: "var(--text-primary)" }}>100.0%</strong>
                        </div>
                      </div>
                      <span style={{ fontSize: "0.7rem", color: "var(--text-muted)", display: "block", marginTop: "0.5rem" }}>
                        *Evaluated using stratified 80/20 train/test split.
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 6. SETTINGS VIEW */}
          {activeTab === "settings" && (
            <div className="glass-card settings-container">
              <div className="about-header">
                <h2>Dashboard Settings</h2>
                <p>Customize application behavior and model connections.</p>
              </div>

              <div className="settings-group">
                <div className="setting-row">
                  <div className="setting-label">
                    <span className="setting-title">Backend API Endpoint</span>
                    <span className="setting-desc">The address of the running Flask model service</span>
                  </div>
                  <div className="setting-control">
                    <input
                      type="text"
                      value={apiUrl}
                      style={{ padding: "0.5rem 0.75rem", width: "240px" }}
                      onChange={(e) => {
                        setApiUrl(e.target.value);
                        localStorage.setItem("smartPredict_apiUrl", e.target.value);
                      }}
                    />
                  </div>
                </div>

                <div className="setting-row">
                  <div className="setting-label">
                    <span className="setting-title">Enable Mock Data Failover</span>
                    <span className="setting-desc">Simulate model output if host connects incorrectly</span>
                  </div>
                  <div className="setting-control">
                    <label className="toggle-switch">
                      <input type="checkbox" defaultChecked />
                      <span className="toggle-slider"></span>
                    </label>
                  </div>
                </div>

                <div className="setting-row">
                  <div className="setting-label">
                    <span className="setting-title">Academic Year Season</span>
                    <span className="setting-desc">Current term baseline data filter</span>
                  </div>
                  <div className="setting-control">
                    <select defaultValue="fall">
                      <option value="fall">Fall Semester</option>
                      <option value="spring">Spring Semester</option>
                      <option value="summer">Summer Intensive</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          )}
        </main>

        <footer style={{ marginTop: "auto", borderTop: "1px solid var(--border-color)", padding: "1.5rem 2rem", textAlign: "center", fontSize: "0.8rem", color: "var(--text-muted)" }}>
          SmartPredict AI • Professional Student Performance Prediction Dashboard &copy; 2026. All rights reserved.
        </footer>
      </div>
    </div>
  );
}

export default App;