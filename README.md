# SmartGov AI

SmartGov AI is a machine learning-based grievance redressal system that helps automate the process of handling citizen complaints. The application classifies complaints, predicts their priority, and routes them to the appropriate government department. It also provides an admin dashboard to monitor complaints and view analytics.

## Features

- Submit complaints in natural language
- Automatic complaint classification
- Priority prediction
- Department assignment
- Complaint status tracking
- Voice input support
- GPS location tagging
- Duplicate complaint detection
- Admin dashboard with analytics

## Tech Stack

**Frontend**
- React
- Vite
- Tailwind CSS

**Backend**
- FastAPI
- Python

**Machine Learning**
- Scikit-learn
- TF-IDF Vectorizer
- LinearSVC

## Project Structure

```
SmartGovt
├── backend
│   ├── backend_api.py
│   ├── complaints_dataset.csv
│   └── requirements.txt
├── frontend
│   ├── src
│   ├── public
│   ├── package.json
│   └── vite.config.js
└── README.md
```

## Getting Started

### Clone the repository

```bash
git clone https://github.com/KeerthanaBurada/SmartGovt.git
cd SmartGovt
```

### Backend

```bash
cd backend
pip install -r requirements.txt
uvicorn backend_api:app --reload
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

## Live Demo

Frontend: https://smart-gov.vercel.app

Backend API: https://smartgovt.onrender.com/docs

## Future Improvements

- User authentication
- Database integration
- Email/SMS notifications
- Multilingual complaint support
- More advanced NLP models

## Author

**Keerthana Burada**

- GitHub: https://github.com/KeerthanaBurada
- LinkedIn: *(www.linkedin.com/in/keerthana-burada)*
