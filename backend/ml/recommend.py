import pickle
import os
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity
import pandas as pd

MODEL_PATH = "ml/model.pkl"

def train_model(ratings_data, movies_data):
    if movies_data:
        movies_df = pd.DataFrame(movies_data, columns=["movie_id", "title", "genres"])
        movies_df["genres"] = movies_df["genres"].fillna("").str.replace("|", " ")
        tfidf = TfidfVectorizer(stop_words="english")
        tfidf_matrix = tfidf.fit_transform(movies_df["genres"])
        content_sim = cosine_similarity(tfidf_matrix)
        movie_ids = movies_df["movie_id"].tolist()
    else:
        content_sim = None
        movie_ids = []

    model = {"content_sim": content_sim, "movie_ids": movie_ids}
    os.makedirs("ml", exist_ok=True)
    with open(MODEL_PATH, "wb") as f:
        pickle.dump(model, f)
    return model

def load_model():
    if not os.path.exists(MODEL_PATH):
        return None
    with open(MODEL_PATH, "rb") as f:
        return pickle.load(f)

def get_hybrid_recommendations(user_id, rated_movie_ids, all_movie_ids, n=10):
    model = load_model()
    if model is None or not rated_movie_ids:
        candidates = [m for m in all_movie_ids if m not in rated_movie_ids]
        return candidates[:n]

    content_sim = model["content_sim"]
    movie_ids = model["movie_ids"]
    scores = {}

    if content_sim is not None:
        for rated_id in rated_movie_ids[-5:]:
            if rated_id in movie_ids:
                idx = movie_ids.index(rated_id)
                for i, score in enumerate(content_sim[idx]):
                    mid = movie_ids[i]
                    if mid not in rated_movie_ids:
                        scores[mid] = scores.get(mid, 0) + score

    if not scores:
        return [m for m in all_movie_ids if m not in rated_movie_ids][:n]

    return [mid for mid, _ in sorted(scores.items(), key=lambda x: x[1], reverse=True)][:n]