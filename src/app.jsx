import { useState, useEffect } from "react";
import "./App.css";

import Form from "./components/Form";
import MovieDisplay from "./components/MovieDisplay";

export default function App() {
  const apiKey = "98e3fb1f";

  const [movie, setMovie] = useState(null);

  const getMovie = async (searchTerm) => {
    const response = await fetch(
      `https://www.omdbapi.com/?apikey=${apiKey}&t=${searchTerm}`
    );

    const data = await response.json();
    setMovie(data);
  };

  useEffect(() => {
    getMovie("Clueless");
  }, []);

  return (
    <div>
      <h1>Movie Search</h1>

      <Form moviesearch={getMovie} />

      <MovieDisplay movie={movie} />
    </div>
  );
}