from fastapi import FastAPI, HTTPException, Form
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import requests

app = FastAPI()

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# OMDB API
API_KEY = "8b2506ba"

# Fake Databases
users = []
favorites = []

# MODELS
class User(BaseModel):
    username: str
    password: str

class FavoriteMovie(BaseModel):
    movie_id: str
    title: str
    poster: str
    year: str

# HOME
@app.get("/")
def home():
    return {"message": "Backend Running"}

# REGISTER
@app.post("/register")
def register(user: User):

    # Check existing user
    for existing_user in users:
        if (
            existing_user["username"]
            == user.username
        ):
            raise HTTPException(
                status_code=400,
                detail="User already exists"
            )

    users.append(user.dict())

    return {
        "message": "User Registered"
    }

# LOGIN
@app.post("/login")
def login(
    username: str = Form(...),
    password: str = Form(...)
):

    for user in users:

        if (
            user["username"] == username
            and user["password"] == password
        ):

            return {
                "access_token":
                "fake-jwt-token",
                "token_type": "bearer"
            }

    raise HTTPException(
        status_code=401,
        detail="Invalid username or password"
    )

# SEARCH MOVIES
@app.get("/movies")
def search_movies(title: str):

    url = (
        f"http://www.omdbapi.com/"
        f"?apikey={API_KEY}&s={title}"
    )

    response = requests.get(url)

    return response.json()

# GET FAVORITES
@app.get("/favorites")
def get_favorites():
    return favorites

# ADD FAVORITE
@app.post("/favorites")
def add_favorite(movie: FavoriteMovie):

    favorites.append(movie.dict())

    return {
        "message": "Movie Added"
    }

# DELETE FAVORITE
@app.delete("/favorites/{movie_id}")
def delete_favorite(movie_id: str):

    global favorites

    favorites = [
        movie
        for movie in favorites
        if movie["movie_id"] != movie_id
    ]

    return {
        "message": "Movie Removed"
    }