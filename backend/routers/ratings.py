from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from pydantic import BaseModel
from database import get_db
from auth_utils import get_current_user
import models

router = APIRouter()

class RatingRequest(BaseModel):
    movie_id: int
    rating: float

@router.post("/")
def rate_movie(req: RatingRequest, db: Session = Depends(get_db), current_user: models.User = Depends(get_current_user)):
    if req.rating < 1 or req.rating > 5:
        raise HTTPException(status_code=400, detail="Rating must be between 1 and 5")
    movie = db.query(models.Movie).filter(models.Movie.id == req.movie_id).first()
    if not movie:
        raise HTTPException(status_code=404, detail="Movie not found")
    existing = db.query(models.Rating).filter(
        models.Rating.user_id == current_user.id,
        models.Rating.movie_id == req.movie_id
    ).first()
    if existing:
        existing.rating = req.rating
        db.commit()
        return {"message": "Rating updated", "rating": req.rating}
    rating = models.Rating(user_id=current_user.id, movie_id=req.movie_id, rating=req.rating)
    db.add(rating)
    db.commit()
    return {"message": "Rating saved", "rating": req.rating}

@router.get("/my")
def my_ratings(db: Session = Depends(get_db), current_user: models.User = Depends(get_current_user)):
    ratings = db.query(models.Rating).filter(models.Rating.user_id == current_user.id).all()
    return [
        {"movie_id": r.movie_id, "movie_title": r.movie.title, "rating": r.rating}
        for r in ratings
    ]
