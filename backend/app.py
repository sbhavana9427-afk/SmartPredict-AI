from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib
import pandas as pd

app = Flask(__name__)
CORS(app)

# Load the trained ML model
try:
    import os
    base_dir = os.path.dirname(os.path.abspath(__file__))
    model_path = os.path.join(base_dir, "model", "smartpredict_model.pkl")
    model = joblib.load(model_path)
    print("Model loaded successfully at startup.")
except Exception as e:
    print(f"Error loading model at startup: {e}")
    model = None


@app.route("/")
def home():
    return jsonify({
        "message": "SmartPredict AI Backend is running!"
    })


@app.route("/predict", methods=["POST"])
def predict():
    if model is None:
        return jsonify({
            "error": "Machine learning model is not loaded on the backend. Please check server logs."
        }), 500

    try:
        if not request.is_json:
            return jsonify({"error": "Request must contain JSON data."}), 400

        data = request.get_json()
        if data is None:
            return jsonify({"error": "Request body cannot be empty."}), 400

        required_features = [
            "study_hours", "attendance_pct", "previous_score",
            "assignment_completion", "sleep_hours", "participation",
            "previous_performance"
        ]
        
        # Check missing keys
        missing = [f for f in required_features if f not in data]
        if missing:
            return jsonify({"error": f"Missing required field(s): {', '.join(missing)}"}), 400

        # Validate types and check NaN / None
        try:
            study_hours = float(data["study_hours"])
            attendance_pct = float(data["attendance_pct"])
            previous_score = float(data["previous_score"])
            assignment_completion = float(data["assignment_completion"])
            sleep_hours = float(data["sleep_hours"])
            participation = float(data["participation"])
            previous_performance = int(data["previous_performance"])
        except (ValueError, TypeError, KeyError):
            return jsonify({"error": "All features must be valid numeric values."}), 400

        # Validate ranges
        errors = []
        if not (0 <= study_hours <= 12):
            errors.append("Study Hours must be between 0 and 12.")
        if not (0 <= attendance_pct <= 100):
            errors.append("Attendance % must be between 0 and 100.")
        if not (0 <= previous_score <= 100):
            errors.append("Previous Score must be between 0 and 100.")
        if not (0 <= assignment_completion <= 100):
            errors.append("Assignment Completion % must be between 0 and 100.")
        if not (0 <= sleep_hours <= 12):
            errors.append("Sleep Hours must be between 0 and 12.")
        if not (1 <= participation <= 10):
            errors.append("Class Participation must be between 1 and 10.")
        if not (1 <= previous_performance <= 10):
            errors.append("Previous Performance Rating must be between 1 and 10.")

        if errors:
            return jsonify({"error": " ".join(errors)}), 400

        # Create input DataFrame
        input_data = pd.DataFrame([{
            "study_hours": study_hours,
            "attendance_pct": attendance_pct,
            "previous_score": previous_score,
            "assignment_completion": assignment_completion,
            "sleep_hours": sleep_hours,
            "participation": participation,
            "previous_performance": previous_performance
        }])

        # Make prediction
        prediction = model.predict(input_data)[0]

        # Get confidence score
        probabilities = model.predict_proba(input_data)[0]
        confidence = float(max(probabilities))

        # Basic recommendations
        recommendations = []

        if study_hours < 3:
            recommendations.append(
                "Increase daily study hours to at least 3–4 hours."
            )

        if attendance_pct < 85:
            recommendations.append(
                "Try to maintain attendance above 85%."
            )

        if assignment_completion < 80:
            recommendations.append(
                "Complete assignments on time."
            )

        if sleep_hours < 7:
            recommendations.append(
                "Try to get 7–8 hours of sleep every night."
            )

        if participation < 6:
            recommendations.append(
                "Increase your class participation."
            )

        if not recommendations:
            recommendations.append(
                "Keep maintaining your current study habits!"
            )

        # Return result
        return jsonify({
            "prediction": prediction,
            "confidence": round(confidence, 4),
            "recommendations": recommendations
        })

    except Exception as e:
        return jsonify({
            "error": f"An error occurred during prediction: {str(e)}"
        }), 500


if __name__ == "__main__":
    app.run(debug=True)