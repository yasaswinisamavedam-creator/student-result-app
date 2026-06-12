import { useState } from "react";
import "./App.css";

function App() {
  const [movies, setMovies] = useState([]);

  const movieData = {
    Action: [
      {
        title: "John Wick",
        rating: "8.5",
        desc: "Legendary assassin seeks revenge."
      },
      {
        title: "Mad Max: Fury Road",
        rating: "8.1",
        desc: "Post-apocalyptic action adventure."
      }
    ],

    Comedy: [
      {
        title: "The Mask",
        rating: "7.0",
        desc: "A funny magical mask changes a man's life."
      },
      {
        title: "Home Alone",
        rating: "7.7",
        desc: "Kid defends his house from burglars."
      }
    ],

    Horror: [
      {
        title: "The Conjuring",
        rating: "7.5",
        desc: "Paranormal investigators help a family."
      },
      {
        title: "Insidious",
        rating: "6.8",
        desc: "A terrifying supernatural thriller."
      }
    ],

    Romance: [
      {
        title: "Titanic",
        rating: "7.9",
        desc: "Epic love story aboard the Titanic."
      },
      {
        title: "The Notebook",
        rating: "7.8",
        desc: "A touching romantic drama."
      }
    ],

    SciFi: [
      {
        title: "Interstellar",
        rating: "8.7",
        desc: "Journey through space and time."
      },
      {
        title: "Inception",
        rating: "8.8",
        desc: "Dreams inside dreams."
      }
    ]
  };

  const showMovies = (genre) => {
    setMovies(movieData[genre]);
  };

  return (
    <div>
      <nav className="navbar">
  <h2>CineMatch</h2>

  <div>
    <a href="#">Home</a>
    <a href="#">Trending</a>
    <a href="#">About</a>
    <a href="#">Contact</a>
  </div>
</nav>
      <header>
        <h1>🎬 CineMatch</h1>
        <p>Find Your Next Favorite Movie</p>
      </header>
<div className="search-container">
  <input
    type="text"
    placeholder="🔍 Search your favorite movie..."
    className="search-bar"
  />
</div>
      <section className="genres">
        <h2>Select Genre</h2>

        <button onClick={() => showMovies("Action")}>Action</button>

        <button onClick={() => showMovies("Comedy")}>Comedy</button>

        <button onClick={() => showMovies("Horror")}>Horror</button>

        <button onClick={() => showMovies("Romance")}>Romance</button>

        <button onClick={() => showMovies("SciFi")}>Sci-Fi</button>
      </section>
<h2 className="trending-title">
  🔥 Trending Movies
</h2>
<div className="movies">
  <div className="card">
    <h2>Avengers: Endgame</h2>
    <h3>⭐ 8.4</h3>
    <p>Earth's heroes unite for one final battle.</p>
  </div>

  <div className="card">
    <h2>Avatar</h2>
    <h3>⭐ 7.9</h3>
    <p>A visually stunning sci-fi adventure.</p>
  </div>

  <div className="card">
    <h2>Joker</h2>
    <h3>⭐ 8.5</h3>
    <p>The origin story of Gotham's villain.</p>
  </div>
</div>
      <section className="movies">
        {movies.map((movie, index) => (
          <div className="card" key={index}>
            <h2>{movie.title}</h2>
            <h3>⭐ {movie.rating}</h3>
            <p>{movie.desc}</p>
          </div>
        ))}
      </section>
<section className="about">
  <h2>About CineMatch</h2>

  <p>
    CineMatch is a movie recommendation system
    developed using React. It helps users discover
    movies based on their favorite genres. Enjoy your watch time!
  </p>
</section>
<section className="contact">
  <h2>Contact Us</h2>

  <p>Email: cinematch@gmail.com</p>
  <p>Phone: +91 9876543210</p>
</section>
      <footer>
        <p>Movie Recommendation System using React</p>
      </footer>
    </div>
  );
}

export default App;