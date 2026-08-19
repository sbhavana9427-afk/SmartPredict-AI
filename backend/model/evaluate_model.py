import os
import joblib
import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.metrics import accuracy_score, precision_score, recall_score, f1_score, classification_report, confusion_matrix

def evaluate():
    # Paths
    base_dir = os.path.dirname(os.path.abspath(__file__))
    csv_path = os.path.join(base_dir, "..", "data", "student_data.csv")
    model_path = os.path.join(base_dir, "smartpredict_model.pkl")
    
    if not os.path.exists(csv_path):
        print(f"Error: Dataset not found at {csv_path}")
        return
        
    if not os.path.exists(model_path):
        print(f"Error: Model file not found at {model_path}")
        return

    # Load data
    df = pd.read_csv(csv_path)
    X = df[["study_hours", "attendance_pct", "previous_score", "assignment_completion", "sleep_hours", "participation", "previous_performance"]]
    y = df["performance"]
    
    # Train/Test Split (stratified)
    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2, random_state=42, stratify=y
    )
    
    # Load model
    model = joblib.load(model_path)
    
    # Predict
    y_train_pred = model.predict(X_train)
    y_test_pred = model.predict(X_test)
    
    # Metrics
    train_acc = accuracy_score(y_train, y_train_pred)
    test_acc = accuracy_score(y_test, y_test_pred)
    
    # Using weighted avg for multi-class metrics
    precision = precision_score(y_test, y_test_pred, average="weighted", zero_division=0)
    recall = recall_score(y_test, y_test_pred, average="weighted", zero_division=0)
    f1 = f1_score(y_test, y_test_pred, average="weighted", zero_division=0)
    
    cm = confusion_matrix(y_test, y_test_pred, labels=model.classes_)
    report = classification_report(y_test, y_test_pred, zero_division=0)
    
    # Output metrics
    print("=" * 50)
    print("SMARTPREDICT AI MODEL EVALUATION REPORT")
    print("=" * 50)
    print(f"Model Name:                  Decision Tree Classifier")
    print(f"Dataset File:                {os.path.basename(csv_path)}")
    print(f"Dataset Size:                {len(df)} rows, {df.shape[1]} columns")
    print(f"Number of Input Features:    {X.shape[1]}")
    print(f"Classes:                     {list(model.classes_)}")
    print("-" * 50)
    print(f"Train Accuracy:              {train_acc * 100:.2f}%")
    print(f"Test Accuracy:               {test_acc * 100:.2f}%")
    print(f"Precision (Weighted Avg):    {precision * 100:.2f}%")
    print(f"Recall (Weighted Avg):       {recall * 100:.2f}%")
    print(f"F1-Score (Weighted Avg):     {f1 * 100:.2f}%")
    print("-" * 50)
    print("Confusion Matrix:")
    print(cm)
    print("-" * 50)
    print("Classification Report:")
    print(report)
    print("=" * 50)

if __name__ == "__main__":
    evaluate()
