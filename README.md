# 🎬 CineMatch — Full Stack Movie Recommendation System

A full stack AI-powered movie recommendation app built with **React + FastAPI + SVD/Content-Based ML**.

## 🚀 Quick Start (Local Development)

### 1. Backend Setup

```bash
cd backend
pip install -r requirements.txt
python seed.py          # Seeds DB with movies + admin user
uvicorn main:app --reload --port 8000
```

Backend runs at: http://localhost:8000
API Docs at: http://localhost:8000/docs

### 2. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at: http://localhost:3000

---

## 🔑 Default Admin Login
- Username: `admin`
- Password: `admin123`

---

## 📦 Project Structure

```
cinematch/
├── backend/
│   ├── main.py              # FastAPI app entry
│   ├── database.py          # SQLite setup
│   ├── models.py            # DB models (User, Movie, Rating)
│   ├── auth_utils.py        # JWT auth helpers
│   ├── seed.py              # DB seeder
│   ├── routers/
│   │   ├── auth.py          # /auth endpoints
│   │   ├── movies.py        # /movies endpoints
│   │   ├── ratings.py       # /ratings endpoints
│   │   ├── recommendations.py # /recommend endpoints
│   │   └── admin.py         # /admin endpoints
│   ├── ml/
│   │   └── recommend.py     # SVD + Content-Based hybrid model
│   └── requirements.txt
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── AuthContext.jsx
│   │   ├── api/axios.js
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── MovieCard.jsx
│   │   │   └── StarRating.jsx
│   │   └── pages/
│   │       ├── Login.jsx
│   │       ├── Home.jsx         # Personalized recommendations
│   │       ├── Search.jsx       # Search + filter movies
│   │       ├── MovieDetail.jsx  # Rate a movie
│   │       └── AdminDashboard.jsx
│   └── package.json
│
├── Dockerfile               # For HuggingFace Spaces
└── README.md
```

---

## ✨ Features
- **JWT Authentication** — Register/Login with protected routes
- **Movie Search** — Debounced search with genre filter + pagination
- **Star Ratings** — Rate 1–5 stars, persisted to DB
- **Hybrid Recommendations** — SVD (collaborative) + TF-IDF (content-based)
- **Admin Dashboard** — User stats, top movies, retrain model button
- **Cold Start Handling** — Popular movies shown to new users

---

## 🧠 ML Architecture

```
User Ratings → SVD (Collaborative Filtering) → 70% weight
Movie Genres → TF-IDF + Cosine Similarity    → 30% weight
                                ↓
                    Hybrid Score → Top-N Recommendations
```

---

## 🚀 Deploy to HuggingFace Spaces

1. Create a new Space on huggingface.co (Docker SDK)
2. Push this repo to the Space's git remote
3. HuggingFace will auto-build and deploy!

---

## 📝 Resume Description

> "Built CineMatch, a full stack movie recommendation system using React, FastAPI, and a hybrid SVD + content-based ML model. Features JWT authentication, real-time search with pagination, star ratings, and an admin dashboard with model retraining. Deployed on HuggingFace Spaces via Docker."

---

## 🛠️ Tech Stack

| Layer | Tech |
|---|---|
| Frontend | React 18, React Router, Axios |
| Backend | FastAPI, SQLAlchemy, SQLite |
| Auth | JWT (python-jose), bcrypt |
| ML | Scikit-Surprise (SVD), Scikit-learn (TF-IDF) |
| Deploy | Docker, HuggingFace Spaces |
