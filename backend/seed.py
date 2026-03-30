"""
Run this script ONCE to seed the database with MovieLens movies.
Download movies.csv from: https://grouplens.org/datasets/movielens/latest/
Place it in the /data folder as movies.csv
Then run: python seed.py
"""
import csv
import re
from database import SessionLocal, engine, Base
import models

Base.metadata.create_all(bind=engine)

def seed():
    db = SessionLocal()

    # Check if already seeded
    if db.query(models.Movie).count() > 0:
        print("Database already seeded!")
        db.close()
        return

    # Create admin user
    from auth_utils import hash_password
    admin = models.User(
        username="admin",
        email="admin@cinematch.com",
        hashed_password=hash_password("admin123"),
        is_admin=True
    )
    db.add(admin)

    # Load movies from CSV
    csv_path = "../data/movies.csv"
    try:
        with open(csv_path, newline="", encoding="utf-8") as f:
            reader = csv.DictReader(f)
            count = 0
            for row in reader:
                title_full = row["title"]
                # Extract year from title e.g. "Toy Story (1995)"
                match = re.search(r'\((\d{4})\)', title_full)
                year = int(match.group(1)) if match else None
                title = re.sub(r'\s*\(\d{4}\)', '', title_full).strip()

                movie = models.Movie(
                    id=int(row["movieId"]),
                    title=title,
                    genres=row["genres"],
                    year=year,
                    poster_url=None
                )
                db.add(movie)
                count += 1
                if count % 1000 == 0:
                    print(f"Loaded {count} movies...")
            db.commit()
            print(f"✅ Seeded {count} movies and admin user (admin/admin123)")
    except FileNotFoundError:
        print("⚠️  movies.csv not found. Adding sample movies instead...")
        sample_movies = [
            models.Movie(id=1, title="Toy Story", genres="Animation|Children|Comedy", year=1995),
            models.Movie(id=2, title="Jumanji", genres="Adventure|Children|Fantasy", year=1995),
            models.Movie(id=3, title="Grumpier Old Men", genres="Comedy|Romance", year=1995),
            models.Movie(id=4, title="The Lion King", genres="Animation|Children|Drama|Musical", year=1994),
            models.Movie(id=5, title="Pulp Fiction", genres="Crime|Drama|Thriller", year=1994),
            models.Movie(id=6, title="The Matrix", genres="Action|Sci-Fi|Thriller", year=1999),
            models.Movie(id=7, title="Forrest Gump", genres="Comedy|Drama|Romance", year=1994),
            models.Movie(id=8, title="The Shawshank Redemption", genres="Crime|Drama", year=1994),
            models.Movie(id=9, title="Inception", genres="Action|Crime|Drama|Mystery|Sci-Fi|Thriller", year=2010),
            models.Movie(id=10, title="Interstellar", genres="Sci-Fi|Drama|Adventure", year=2014),
            models.Movie(id=11, title="The Dark Knight", genres="Action|Crime|Drama|Thriller", year=2008),
            models.Movie(id=12, title="Avengers: Endgame", genres="Action|Adventure|Sci-Fi", year=2019),
            models.Movie(id=13, title="Parasite", genres="Comedy|Drama|Thriller", year=2019),
            models.Movie(id=14, title="Whiplash", genres="Drama|Music", year=2014),
            models.Movie(id=15, title="Get Out", genres="Horror|Mystery|Thriller", year=2017),
            models.Movie(id=16, title="La La Land", genres="Comedy|Drama|Musical|Romance", year=2016),
            models.Movie(id=17, title="Joker", genres="Crime|Drama|Thriller", year=2019),
            models.Movie(id=18, title="1917", genres="Drama|War", year=2019),
            models.Movie(id=19, title="Knives Out", genres="Comedy|Crime|Drama|Mystery", year=2019),
            models.Movie(id=20, title="Dune", genres="Adventure|Drama|Sci-Fi", year=2021),
        ]
        for m in sample_movies:
            db.add(m)
        db.commit()
        print("✅ Seeded 20 sample movies and admin user (admin/admin123)")

    db.close()

if __name__ == "__main__":
    seed()
