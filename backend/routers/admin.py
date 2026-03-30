from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import func
from database import get_db
from auth_utils import get_admin_user
from ml.recommend import train_model
import models

router = APIRouter()

@router.get("/stats")
def get_stats(db: Session = Depends(get_db), admin=Depends(get_admin_user)):
    total_users = db.query(models.User).count()
    total_movies = db.query(models.Movie).count()
    total_ratings = db.query(models.Rating).count()
    avg_rating = db.query(func.avg(models.Rating.rating)).scalar()

    top_movies = (
        db.query(models.Movie.title, func.count(models.Rating.id).label("count"))
        .join(models.Rating)
        .group_by(models.Movie.id)
        .order_by(func.count(models.Rating.id).desc())
        .limit(5)
        .all()
    )

    recent_users = (
        db.query(models.User.username, models.User.created_at)
        .order_by(models.User.created_at.desc())
        .limit(5)
        .all()
    )

    return {
        "total_users": total_users,
        "total_movies": total_movies,
        "total_ratings": total_ratings,
        "avg_rating": round(avg_rating, 2) if avg_rating else 0,
        "top_movies": [{"title": t, "count": c} for t, c in top_movies],
        "recent_users": [{"username": u, "joined": str(d)} for u, d in recent_users],
    }

@router.post("/retrain")
def retrain_model(db: Session = Depends(get_db), admin=Depends(get_admin_user)):
    ratings = db.query(models.Rating).all()
    movies = db.query(models.Movie).all()
    ratings_data = [(r.user_id, r.movie_id, r.rating) for r in ratings]
    movies_data = [(m.id, m.title, m.genres) for m in movies]
    train_model(ratings_data, movies_data)
    return {"message": "Model retrained successfully!"}

@router.get("/users")
def get_users(db: Session = Depends(get_db), admin=Depends(get_admin_user)):
    users = db.query(models.User).all()
    return [
        {"id": u.id, "username": u.username, "email": u.email, "is_admin": u.is_admin, "ratings": len(u.ratings)}
        for u in users
    ]
