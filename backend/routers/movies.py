from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session
from database import get_db
import models

router = APIRouter()

@router.get("/")
def get_movies(
    search: str = Query(default=""),
    genre: str = Query(default=""),
    page: int = Query(default=1),
    limit: int = Query(default=20),
    db: Session = Depends(get_db)
):
    query = db.query(models.Movie)
    if search:
        query = query.filter(models.Movie.title.ilike(f"%{search}%"))
    if genre:
        query = query.filter(models.Movie.genres.ilike(f"%{genre}%"))
    total = query.count()
    movies = query.offset((page - 1) * limit).limit(limit).all()
    return {
        "total": total,
        "page": page,
        "movies": [
            {"id": m.id, "title": m.title, "genres": m.genres, "year": m.year, "poster_url": m.poster_url}
            for m in movies
        ]
    }

@router.get("/{movie_id}")
def get_movie(movie_id: int, db: Session = Depends(get_db)):
    movie = db.query(models.Movie).filter(models.Movie.id == movie_id).first()
    if not movie:
        return {"error": "Movie not found"}
    avg_rating = None
    if movie.ratings:
        avg_rating = round(sum(r.rating for r in movie.ratings) / len(movie.ratings), 2)
    return {
        "id": movie.id,
        "title": movie.title,
        "genres": movie.genres,
        "year": movie.year,
        "poster_url": movie.poster_url,
        "avg_rating": avg_rating,
        "total_ratings": len(movie.ratings)
    }

@router.get("/genres/all")
def get_genres(db: Session = Depends(get_db)):
    movies = db.query(models.Movie.genres).all()
    genres = set()
    for (g,) in movies:
        if g:
            for genre in g.split("|"):
                genres.add(genre.strip())
    return sorted(list(genres))
