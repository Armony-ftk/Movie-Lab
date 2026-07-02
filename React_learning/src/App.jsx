import React, { useState, useEffect } from "react";
import Search from "./components/search";
import MovieCard from "./components/movieCard"
import { useDebounce } from 'react-use';

const API_BASE_URL = "https://api.themoviedb.org/3";
const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

const API_OPTION = {
  method: "GET",
  headers: {
    accept: "application/json",
    Authorization:
      `Bearer ${API_KEY}`,
  },
};

const App = () => {
    const [searchTerm, setSearchTerm] = useState("");
    const [errorMessage, setErrorMessage] = useState("");
    const [movies, setMovies] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [debounced, SetDebounced] = useState("")

    useDebounce( () => SetDebounced(searchTerm), 700, [searchTerm]);

    const fetchMovies = async (query = '') => {
        setIsLoading(true);

        try {
          const endpoint = query
            ? `${API_BASE_URL}/search/movie?query=${encodeURI(query)}`
            : `${API_BASE_URL}/discover/movie?sort_by=popularity.desc`;

          const response = await fetch(endpoint, API_OPTION);
          
          if (!response.ok) {
            throw new Error('Failed to fetch movies')
          }


          const data = await response.json();

          if (data.Response === 'False') {
            setErrorMessage(data.Error || 'Failed to fetch movies');
            setMovies([]);
            return;
          }

          setMovies(data.results || []);
        } catch (error) {
            console.error(`Error: ${error}`)
            setErrorMessage("Error fetching movies...")
        } finally {
          setIsLoading(false);
        };
        
    }

    useEffect(() => {
      fetchMovies(debounced);
    },[debounced])

  return (
    <main>
      <div className="pattern" />

      <div className="wrapper">
        <header>
          <img src="./hero-img.png" alt="Hero Banner" />
          <h1>
            Find <span className="text-gradient">Movies</span>You Like
          </h1>

          <Search searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
        </header>
        <section className="all-movies">
            <h2 className="mt-[30px]">ALL MOVIES</h2>

            {isLoading ? (
            <p className="text-white">Loading ...</p>): errorMessage ? (
              <p className="text-red-500">{errorMessage}</p>
            ) : (
              <ul>
                {movies.map((movie) => {
                  return (
                    <MovieCard movie={movie}/>
                  )
                })}
              </ul>
            )}
        </section>

      </div>
    </main>
  );
};


export default App
