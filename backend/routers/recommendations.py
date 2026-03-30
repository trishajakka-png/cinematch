from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from database import get_db
from auth_utils import get_current_user
from ml.recommend import get_hybrid_recommendations
import models

router = APIRouter()

@router.get("/")
def get_recommendations(db: Session = Depends(get_db), current_user: models.User = Depends(get_current_user)):
    all_movies = db.query(models.Movie).all()
    all_movie_ids = [m.id for m in all_movies]

    user_ratings = db.query(models.Rating).filter(models.Rating.user_id == current_user.id).all()
    rated_ids = [r.movie_id for r in user_ratings]

    if len(rated_ids) < 3:
        # Not enough ratings — return popular movies
        from sqlalchemy import func
        popular = (
            db.query(models.Movie.id, func.avg(models.Rating.rating).label("avg"))
            .join(models.Rating, models.Movie.id == models.Rating.movie_id)
            .group_by(models.Movie.id)
            .order_by(func.avg(models.Rating.rating).desc())
            .limit(10)
            .all()
        )
        rec_ids = [r[0] for r in popular] if popular else all_movie_ids[:10]
        message = "Rate more movies to get personalized recommendations!"
    else:
        rec_ids = get_hybrid_recommendations(current_user.id, rated_ids, all_movie_ids)
        message = "Personalized for you"

    movies = db.query(models.Movie).filter(models.Movie.id.in_(rec_ids)).all()
    return {
        "message": message,
        "recommendations": [
            {"id": m.id, "title": m.title, "genres": m.genres, "year": m.year, "poster_url": m.poster_url}
            for m in movies
        ]
    }
