import React from "react";
import {
  Clock3,
  CheckCircle2,
  TrendingUp,
  Target,
  Moon,
  MessageSquareCode,
  Award,
  BrainCircuit,
} from "lucide-react";

export default function PredictionForm({
  formData,
  handleChange,
  handleSubmit,
  loading,
}) {
  return (
    <div className="glass-card">
      <div className="card-header">
        <div className="card-title">
          <div className="card-title-icon color-purple">
            <BrainCircuit size={20} />
          </div>
          <div className="card-title-text">
            <h3>Student Academic Profile</h3>
            <p>Input student performance indicators for AI evaluation</p>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="form-grid">
          <div className="input-field-group">
            <label className="input-label" htmlFor="study_hours">
              <Clock3 size={15} />
              Study Hours per Day
            </label>
            <input
              className="form-input"
              type="number"
              id="study_hours"
              name="study_hours"
              min="0"
              max="12"
              step="0.5"
              placeholder="e.g. 6.5"
              value={formData.study_hours}
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-field-group">
            <label className="input-label" htmlFor="attendance_pct">
              <CheckCircle2 size={15} />
              Attendance %
            </label>
            <input
              className="form-input"
              type="number"
              id="attendance_pct"
              name="attendance_pct"
              min="0"
              max="100"
              placeholder="e.g. 92"
              value={formData.attendance_pct}
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-field-group">
            <label className="input-label" htmlFor="previous_score">
              <TrendingUp size={15} />
              Previous Exam Score (0-100)
            </label>
            <input
              className="form-input"
              type="number"
              id="previous_score"
              name="previous_score"
              min="0"
              max="100"
              placeholder="e.g. 78"
              value={formData.previous_score}
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-field-group">
            <label className="input-label" htmlFor="assignment_completion">
              <Target size={15} />
              Assignment Completion %
            </label>
            <input
              className="form-input"
              type="number"
              id="assignment_completion"
              name="assignment_completion"
              min="0"
              max="100"
              placeholder="e.g. 85"
              value={formData.assignment_completion}
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-field-group">
            <label className="input-label" htmlFor="sleep_hours">
              <Moon size={15} />
              Average Sleep Hours
            </label>
            <input
              className="form-input"
              type="number"
              id="sleep_hours"
              name="sleep_hours"
              min="0"
              max="12"
              step="0.5"
              placeholder="e.g. 7"
              value={formData.sleep_hours}
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-field-group">
            <label className="input-label" htmlFor="participation">
              <MessageSquareCode size={15} />
              Class Participation (1-10)
            </label>
            <input
              className="form-input"
              type="number"
              id="participation"
              name="participation"
              min="1"
              max="10"
              placeholder="e.g. 8"
              value={formData.participation}
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-field-group form-grid-full">
            <label className="input-label" htmlFor="previous_performance">
              <Award size={15} />
              Previous Performance Rating (1-10)
            </label>
            <input
              className="form-input"
              type="number"
              id="previous_performance"
              name="previous_performance"
              min="1"
              max="10"
              placeholder="e.g. 8"
              value={formData.previous_performance}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <button
          className="predict-submit-btn"
          type="submit"
          disabled={loading}
        >
          {loading ? (
            <>
              <div className="loading-spinner"></div>
              <span>Analyzing Metrics...</span>
            </>
          ) : (
            <>
              <span>Predict Student Performance</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
}
