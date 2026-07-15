import pandas as pd
import os
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.svm import LinearSVC
from sklearn.pipeline import make_pipeline
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import uvicorn
import re
import requests

# ==========================================
# 1. DATASET PREPARATION
# ==========================================
# Load the real dataset from our generated CSV file.

csv_filename = "complaints_dataset.csv"

print("Loading Dataset...")
if os.path.exists(csv_filename):
    df = pd.read_csv(csv_filename)
    print(f"Success! Loaded {len(df)} records from {csv_filename}.")
else:
    print(f"Warning: {csv_filename} not found. Falling back to minimal dataset.")
    # Fallback just in case the file isn't created yet
    data = [
        {"text": "Huge pothole near Anna Nagar causes accidents daily.", "category": "Roads", "priority": "High"},
        {"text": "engal paguthiyil thanneer varavillai", "category": "Water", "priority": "High"},
        {"text": "எங்கள் பகுதியில் குடிநீர் வரவில்லை", "category": "Water", "priority": "High"},
        {"text": "మా వీధిలో 3 రోజులుగా త్రాగునీరు రావడం లేదు", "category": "Water", "priority": "High"}, # Telugu fallback
        {"text": "Garbage truck has not come", "category": "Sanitation", "priority": "Medium"}
    ]
    df = pd.DataFrame(data)

# ==========================================
# 2. NLP PREPROCESSING & ML MODEL TRAINING
# ==========================================
def clean_text(text):
    """Basic NLP text cleaning"""
    text = str(text).lower()
    text = re.sub(r'[^\w\s]', '', text) # remove punctuation
    return text

df['cleaned_text'] = df['text'].apply(clean_text)

# We create two ML pipelines: one for Category, one for Priority
# TfidfVectorizer converts text into numerical features based on word frequency/importance.
# LinearSVC is a fast, effective Support Vector Machine classifier for text.

print("Training ML Models...")
category_model = make_pipeline(TfidfVectorizer(ngram_range=(1, 2)), LinearSVC())
priority_model = make_pipeline(TfidfVectorizer(ngram_range=(1, 2)), LinearSVC())

# Train the models
category_model.fit(df['cleaned_text'], df['category'])
priority_model.fit(df['cleaned_text'], df['priority'])
print("Models trained successfully!\n")

# ==========================================
# GEMMA FUNCTION (ADDED)
# ==========================================
def generate_llm_response(user_input, category, department, priority):
    prompt = f"""
You are an AI-powered government grievance assistant.

User Complaint:
{user_input}

Category: {category}
Department: {department}
Priority: {priority}

Give a short, polite, professional response acknowledging the issue and assuring resolution.
"""

    try:
        response = requests.post(
            "http://localhost:11434/api/generate",
            json={
                "model": "gemma:2b",
                "prompt": prompt,
                "stream": False
            }
        )
        return response.json()["response"]
    except:
        return "AI response unavailable."
    
# ==========================================
# 3. FASTAPI BACKEND SERVER
# ==========================================
# This exposes our trained ML models as a REST API for the React frontend

app = FastAPI(title="SmartGov AI API", description="ML Backend for Grievance Redressal")

# Enable CORS so the React frontend can communicate with this API
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allows all origins (for local development)
    allow_credentials=True,
    allow_methods=["*"],  # Allows all methods (POST, GET, etc.)
    allow_headers=["*"],  # Allows all headers
)

class ComplaintRequest(BaseModel):
    text: str

@app.post("/api/predict")
def predict_complaint(request: ComplaintRequest):

    cleaned = clean_text(request.text)
    
    # ML Predictions
    pred_category = category_model.predict([cleaned])[0]
    pred_priority = priority_model.predict([cleaned])[0]
    
    # Location extraction
    location = "Unknown"
    loc_match = re.search(r'(?:at|in|near)\s+([a-zA-Z]+(?:\s+[a-zA-Z]+)?)', cleaned)
    if loc_match:
        location = loc_match.group(1).title()

    # Department Mapping
    department_mapping = {
        "Water": "Metro Water & Sewerage Board",
        "Electricity": "State Electricity Board (TNEB)",
        "Roads": "Municipal Corporation - Highways",
        "Public_Safety": "City Police & Fire Dept",
        "Healthcare": "Department of Health & Family Welfare",
        "Sanitation": "Municipal Solid Waste Management"
    }

    department = department_mapping.get(pred_category, "General Admin")

    ai_response = generate_llm_response(
        request.text,
        pred_category,
        department,
        pred_priority
    )

    return {
        "text": request.text,
        "category": pred_category,
        "priority": pred_priority,
        "department": department,
        "location": location,
        "ai_response": ai_response
    }

# ==========================================
# 4. RUN INSTRUCTIONS & DEMO
# ==========================================
if __name__ == "__main__":
    # Quick Local Test before starting the server
    test_text = "There is a dead dog on the road, please remove it quickly!"
    print(f"--- Testing ML Model Locally ---")
    print(f"Input: {test_text}")
    print(f"Category Prediction: {category_model.predict([clean_text(test_text)])[0]}")
    print(f"Priority Prediction: {priority_model.predict([clean_text(test_text)])[0]}")
    print("--------------------------------\n")
    
    print("Starting API Server... (React will send POST requests to http://127.0.0.1:8000/api/predict)")
    # To run this server, execute: uvicorn backend_api:app --reload
    uvicorn.run(app, host="127.0.0.1", port=8000)