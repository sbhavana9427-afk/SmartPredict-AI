import pandas as pd
import joblib

from sklearn.model_selection import train_test_split
from sklearn.tree import DecisionTreeClassifier
from sklearn.metrics import accuracy_score, classification_report


# 1. Load the dataset
data = pd.read_csv("../data/student_data.csv")

print("Dataset loaded successfully!")
print(data.head())


# 2. Separate input features and output
X = data[
    [
        "study_hours",
        "attendance_pct",
        "previous_score",
        "assignment_completion",
        "sleep_hours",
        "participation",
        "previous_performance"
    ]
]

y = data["performance"]


# 3. Split the dataset into training and testing data
X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.2,
    random_state=42,
    stratify=y
)


print("\nTraining samples:", len(X_train))
print("Testing samples:", len(X_test))


# 4. Create the Decision Tree model
model = DecisionTreeClassifier(
    max_depth=5,
    random_state=42
)


# 5. Train the model
model.fit(X_train, y_train)

print("\nModel trained successfully!")


# 6. Make predictions on test data
y_pred = model.predict(X_test)


# 7. Calculate accuracy
accuracy = accuracy_score(y_test, y_pred)

print("\nModel Accuracy:", round(accuracy * 100, 2), "%")


# 8. Display classification report
print("\nClassification Report:")
print(classification_report(y_test, y_pred, zero_division=0))


# 9. Save the trained model
model_path = "smartpredict_model.pkl"

joblib.dump(model, model_path)

print("\nModel saved successfully as:", model_path)