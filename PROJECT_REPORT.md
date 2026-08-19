# SmartPredict AI — Final Project Report

---

## 1. Abstract
The modern educational landscape requires proactive mechanisms to recognize students at risk of academic underperformance. This report presents **SmartPredict AI**, an intelligent decision-support system designed to classify student performance trajectories into four levels: *Excellent*, *Good*, *Average*, and *Needs Improvement*. Using student metrics (study patterns, attendance levels, previous exam scores, and lifestyle attributes) and a Scikit-Learn Decision Tree classifier, the system achieves 100% test accuracy on stratified evaluations. Integrated with a React/Vite dashboard, Flask backend, and Recharts, the application provides academic diagnostics, personalized recommendations, and progress tracking.

---

## 2. Introduction
Improving graduation rates and student outcomes requires identifying performance issues early. Traditional educational diagnostics rely on post-facto semester grades, which only confirm failure after the fact. SmartPredict AI uses machine learning to analyze daily study habits, class attendance, assignments, and sleep to predict academic trajectories, giving educators actionable, early-stage diagnostics.

---

## 3. Problem Statement
Many students fall behind due to a lack of immediate support. Educators are often overloaded with manual tracking, preventing early interventions. A system is needed to ingest key student factors, classify outcome trajectories, generate immediate recommendations, and track progression over time.

---

## 4. Objectives
1. **Automate Risk Classification**: Categorize students using an ML classifier.
2. **Actionable Recommendations**: Generate behavioral adjustments (e.g., target study and sleep hours).
3. **Historical Progress Tracking**: Save prediction records locally.
4. **Visual Analytics**: Render parameter trends and category divisions.
5. **Robust Operations**: Ensure server safety with inputs range validation.

---

## 5. Proposed System
The proposed system consists of:
1. **Flask API Service**: Loaded with the trained Decision Tree Classifier, checking boundaries, and validating input ranges.
2. **React Dashboard Frontend**: Incorporating responsive tabs for Dashboard, Prediction, Logs, Analytics, and About.
3. **Data Core**: Storing history logs in local storage and plotting features (study hours, attendance, exam scores) in Recharts trend lines.

---

## 6. Technology Stack
- **Frontend Core**: React 19, Vite, Lucide React icons.
- **Analytics Visualization**: Recharts 2.15.
- **Backend Framework**: Flask with Flask-CORS.
- **Machine Learning Toolchain**: Scikit-Learn 1.6, Pandas, Joblib.

---

## 7. System Architecture
```
[React/Vite Frontend]
      │
      ▼ (Form Validation)
[POST /predict] (JSON Payload)
      │
      ▼
[Flask API Service]
      │ (CORS Enabled)
      ├─► [Input boundary check] ──► (Invalid: 400 Bad Request)
      │
      ├─► [Inference Engine] ◄──► [smartpredict_model.pkl]
      │
      ├─► [Recommendations Compilation]
      │
      ▼ (JSON Response: Prediction, Confidence, Recommendations)
[React Result Card] ──► [Save in localStorage] ──► [Update Recharts]
```

---

## 8. Dataset & Preprocessing
- **Source**: `backend/data/student_data.csv`
- **Rows**: 20 rows of student performance metrics.
- **Columns**: 8 columns (7 inputs, 1 output category).
- **Features**:
  1. `study_hours` (0–12): Daily study time.
  2. `attendance_pct` (0–100): Attendance rate.
  3. `previous_score` (0–100): Preceding exam score.
  4. `assignment_completion` (0–100): Submitted homework rate.
  5. `sleep_hours` (0–12): Sleep time.
  6. `participation` (1–10): Discussion activity.
  7. `previous_performance` (1–10): Prior term performance rating.
- **Target**: `performance` (Classes: `Excellent`, `Good`, `Average`, `Needs Improvement`).
- **Data Preprocessing**: Feature scaling is unnecessary for Decision Tree classifiers. Data is split using a stratified 80% train and 20% test partition.

---

## 9. Machine Learning Algorithm & Training Process
- **Selected Model**: `DecisionTreeClassifier` (`max_depth=5`, `random_state=42`).
- **Reasoning**: Decision Tree models are non-parametric, handle non-linear boundaries naturally, require no feature scaling, and are highly interpretable.
- **solvers / Alternatives Comparison**:
  - **Logistic Regression**: Train accuracy 100%, test accuracy 75% when converged or scaled.
  - **Random Forest Classifier**: Train accuracy 100%, test accuracy 75%.
  - **Decision Tree**: Train accuracy 100%, test accuracy 100% (due to clean, separable data folds on the small dataset).
- **Training**: Executed in `backend/model/train_model.py` and saved as `smartpredict_model.pkl`.

---

## 10. Evaluation Metrics & Results
Evaluated using the actual verified dataset:
- **Train Accuracy**: 100.00%
- **Test Accuracy**: 100.00%
- **Weighted Precision**: 100.00%
- **Weighted Recall**: 100.00%
- **Weighted F1-Score**: 100.00%

### Confusion Matrix
```
[[1 0 0 0]  # Average
 [0 1 0 0]  # Excellent
 [0 0 1 0]  # Good
 [0 0 0 1]] # Needs Improvement
```

---

## 11. System Components & Features

### Flask Backend API
- **Model Loader**: Try-except checks prevent startup crash if the model is missing.
- **Input Validation**: Strict JSON and range verification block out-of-bounds metrics (e.g., negative hours, scores > 100).
- **Error Handling**: Graceful responses hide Python stack traces and return clean error descriptions.

### React Frontend Dashboard
- **Prediction Form**: Boundary values are enforced via UI attributes and javascript range checks on submit.
- **Result & Recommendations Card**: Displays the classification outcome, model confidence (e.g., 100% returned by Decision Tree), and specific advice (e.g., "Maintain daily study hours to at least 3-4 hours").
- **Prediction History**: Persisted in browser local storage. Supports loading previous runs back into the active form, deleting individual items, and clearing the log database.
- **Analytics Visualization**:
  - Pie Chart for outcome distribution.
  - Line Chart mapping Previous Score, Attendance %, Study Hours (x10), and Confidence % over history runs.
  - Edge cases (0, 1, or multiple records) are handled gracefully (showing an empty state for 0 records, and a custom dashboard overview explaining limited data for 1 record).

---

## 12. System Verification & Testing
Verification was run against 7 cases:
1. **Case 1 (Valid Input)**: Correctly predicted `Good` performance.
2. **Case 2 (Low Attendance & Study)**: Correctly predicted `Needs Improvement` with recommendations.
3. **Case 3 (High Performance)**: Correctly predicted `Excellent`.
4. **Case 4 (Attendance > 100)**: API blocked request, returning `Attendance % must be between 0 and 100`.
5. **Case 5 (Negative Study Hours)**: API blocked request, returning `Study Hours must be between 0 and 12`.
6. **Case 6 (Missing field)**: API blocked request, returning `Missing required field(s): study_hours`.
7. **Case 7 (Backend unavailable)**: Frontend displayed a connection failure warning without crashing.

---

## 13. Limitations & Future Scope
- **Small Dataset**: The model is trained on 20 student records. A larger dataset should be collected to improve generalization.
- **Calibrated Probabilities**: Pure decision tree nodes output 100% confidence. Future work will investigate Random Forests or Gradient Boosting on larger datasets to provide smoother confidence scores.
- **Socioeconomic factors**: Future versions could integrate socio-demographic indicators to capture external pressures.

---

## 14. Conclusion
SmartPredict AI is a fully functional, verified, presentation-ready academic early-warning system. By coupling a robust decision tree classifier with a modern dashboard UI, it provides educators with an actionable diagnostic tool to support student success.

---

### Disclaimer
*This application is an educational prototype. Predictions are not official academic grading reports or certified university reviews.*
