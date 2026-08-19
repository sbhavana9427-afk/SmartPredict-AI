# SmartPredict AI — Student Performance Predictor

SmartPredict AI is a professional, full-stack student performance classification and predictive analysis dashboard. By utilizing a customized machine learning decision model trained on key academic and lifestyle indicators, SmartPredict AI categorizes student outcomes into four performance pathways (**Excellent**, **Good**, **Average**, **Needs Improvement**) and generates personalized action plans to support early academic intervention.

---

## 1. Project Overview & Problem Statement
Early identification of students facing academic risks is a critical challenge in modern education. Traditional assessments often find difficulties too late, after grades are locked. 
**SmartPredict AI** addresses this problem by providing an interactive early-warning analysis framework. It maps student behaviors, classroom engagement, exam performance, and lifestyle factors to predict academic outcomes, allowing educators to deploy targeted success strategies before outcomes degrade.

---

## 2. Key Objectives
- **Early Intervention**: Identify at-risk students based on early indicators.
- **Factor Intelligence**: Track core parameters (study hours, attendance, assignments) to see how they impact classifications.
- **Actionable AI Guidance**: Generate targeted recommendations (e.g., specific sleep, participation, and study targets).
- **Time-Series Tracking**: Maintain prediction histories and visual trend charts to monitor student metrics over multiple runs.

---

## 3. Technology Stack
- **Core Frontend**: HTML5, Vanilla CSS, JavaScript
- **Frontend Framework**: React (v19) via Vite
- **Data Visualization**: Recharts (v2.15)
- **Icons**: Lucide React
- **Backend Service**: Flask (Python) with Flask-CORS
- **Machine Learning Core**: Scikit-Learn (v1.6), Pandas, Joblib

---

## 4. System Architecture & User Flow
```mermaid
graph TD
    A[Educator App UI] -->|1. Inputs Student Factors| B[React Form Validation]
    B -->|2. POST /predict| C[Flask API Endpoint]
    C -->|3. Validate JSON & Value Ranges| D[ML Model Inference]
    D -->|4. Load smartpredict_model.pkl| E[Decision Tree Classifier]
    E -->|5. Predict Category & Confidence| C
    C -->|6. Compile AI Recommendations| C
    C -->|7. Return Response JSON| A
    A -->|8. Store Query| F[Browser localStorage]
    A -->|9. Render Result Cards & Recommendations| A
    A -->|10. Compile Analytics & History| G[Recharts Visualization]
```

### User Flow
1. **Dashboard Overview**: View stats from the latest query, student factor charts, and quick-action history cards.
2. **Evaluation Input**: Enter the student's metrics (study hours, attendance %, sleep, etc.) in the profile form.
3. **AI Inference & Diagnosis**: Run the classifier, review the predicted category, prediction confidence strength, and specific recommendations.
4. **Historical Auditing**: Access the history log to recall past profiles, delete specific runs, or load a student back into active status.
5. **Analytics & Trends**: Study the pie chart for outcome distributions and line charts for historical trends across assessment sessions.

---

## 5. Machine Learning Pipeline & Dataset

### Dataset Specifications
- **Source File**: `backend/data/student_data.csv`
- **Size**: 20 rows, 8 columns (verified, pure educational dataset)
- **Features (Input)**:
  1. `study_hours` (0–12): Average hours spent studying daily.
  2. `attendance_pct` (0–100): Percentage of lectures attended.
  3. `previous_score` (0–100): Preceding exam rating.
  4. `assignment_completion` (0–100): Rate of submitted homework.
  5. `sleep_hours` (0–12): Average night's rest.
  6. `participation` (1–10): Classroom activity score.
  7. `previous_performance` (1–10): Baseline rating.
- **Target (Output)**: `performance` (Multiclass: `Excellent`, `Good`, `Average`, `Needs Improvement`).

### ML Preprocessing & Model Selection
- **Preprocessing**: Feature vectors are mapped to the decision tree without scaling (unnecessary for tree classifiers).
- **Split**: Stratified train/test partition (80% train, 20% test, random_state=42).
- **Classifier**: **Decision Tree Classifier** (`max_depth=5`, `random_state=42`).
- **Solvers Comparison**: Compared with Logistic Regression (accuracy: 75% on test set due to scale differences on tiny dataset). The Decision Tree Classifier maintains 100% accuracy on train and test folds.

---

## 6. Model Evaluation Results
Evaluated using the actual verified dataset:

| Metric | Measured Score (Stratified Test Set) |
| :--- | :--- |
| **Model Type** | Decision Tree Classifier |
| **Test Accuracy** | 100.00% (4 / 4 correct) |
| **Train Accuracy** | 100.00% (16 / 16 correct) |
| **Precision (Weighted)** | 100.00% |
| **Recall (Weighted)** | 100.00% |
| **F1-Score (Weighted)** | 100.00% |

### Confusion Matrix
```
[[1 0 0 0]  # Average
 [0 1 0 0]  # Excellent
 [0 0 1 0]  # Good
 [0 0 0 1]] # Needs Improvement
```

---

## 7. API Specification

### Endpoint: `POST /predict`
Submit student profiles to receive categories, confidence levels, and recommendations.

#### Request Format
```json
{
  "study_hours": 6.5,
  "attendance_pct": 92.0,
  "previous_score": 78.0,
  "assignment_completion": 85.0,
  "sleep_hours": 7.0,
  "participation": 8.0,
  "previous_performance": 8
}
```

#### Response Format (200 OK)
```json
{
  "prediction": "Good",
  "confidence": 1.0,
  "recommendations": [
    "Keep maintaining your current study habits!"
  ]
}
```

#### Response Format (400 Bad Request — Validation Failure)
```json
{
  "error": "Attendance % must be between 0 and 100. Study Hours must be between 0 and 12."
}
```

---

## 8. Installation & Setup

### Prerequisites
- Python 3.9+
- Node.js 18+

### Backend Setup
1. Open a terminal and navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Activate the Python virtual environment:
   ```bash
   # On Windows (PowerShell)
   ..\venv\Scripts\Activate.ps1
   # On macOS/Linux
   source ../venv/bin/activate
   ```
3. Verify Python packages are installed, then run the Flask app:
   ```bash
   python app.py
   ```
   The API will listen at `http://127.0.0.1:5000`.

### Frontend Setup
1. Open a new terminal and navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install npm dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
   Open your browser to `http://localhost:5173`.

---

## 9. Limitations & Future Work
- **Dataset Scale**: The current model is trained on a synthetic dataset of 20 samples. Accuracy reflects this tiny sample size and will adjust when trained on larger cohorts.
- **Probability Calibration**: Decision Tree leaves are pure, causing 100% confidence scores. Future releases will evaluate Random Forest or Logistic Regression with full-scale scaling on larger student databases.
- **Integration**: Plans include syncing with official Learning Management Systems (LMS) like Canvas or Moodle.

---

## 10. Educational Disclaimer
> [!WARNING]
> **Educational Disclaimer**
> SmartPredict AI is designed as a demonstration and research prototype for early academic counseling guidelines. Predictions and classifications do not represent official academic records, university evaluations, or guaranteed grading outcomes.
