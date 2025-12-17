import React, { createContext, useContext, useState, useEffect } from "react";
import {
  fetchTrendingMovies,
  fetchPopularMovies,
  fetchTopRatedMovies,
  fetchGenres,
  fetchMoviesByGenre,
  fetchMovieDetails,
  searchMovies,
  getImageUrl,
} from "../services/api";

const MovieContext = createContext();

export const useMovies = () => {
  const context = useContext(MovieContext);
  if (!context) {
    throw new Error("useMovies must be used within MoviesProvider");
  }
  return context;
};

export const MoviesProvider = ({ children }) => {
  const [trendingMovies, setTrendingMovies] = useState([]);
  const [popularMovies, setPopularMovies] = useState([]);
  const [topRatedMovies, setTopRatedMovies] = useState([]);
  const [genres, setGenres] = useState([]);
  const [selectedGenre, setSelectedGenre] = useState(null);
  const [genreMovies, setGenreMovies] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoadingGenre, setIsLoadingGenre] = useState(false);

  useEffect(() => {
    const loadInitialData = async () => {
      try {
        setIsLoading(true);
        const [trending, popular, topRated, genreList] = await Promise.all([
          fetchTrendingMovies(),
          fetchPopularMovies(),
          fetchTopRatedMovies(),
          fetchGenres(),
        ]);
        setTrendingMovies(trending);
        setPopularMovies(popular);
        setTopRatedMovies(topRated);
        setGenres(genreList);
      } catch (error) {
        console.error("Error loading initial data:", error);
      } finally {
        setIsLoading(false);
      }
    };

    loadInitialData();
  }, []);

  // Set Action genre as default when genres are loaded
  useEffect(() => {
    if (genres.length > 0 && selectedGenre === null) {
      const actionGenre = genres.find((genre) => genre.name === "Action");
      if (actionGenre) {
        setSelectedGenre(actionGenre.id);
      }
    }
  }, [genres, selectedGenre]);

  useEffect(() => {
    const loadGenreMovies = async () => {
      if (!selectedGenre) {
        setGenreMovies([]);
        return;
      }

      try {
        setIsLoadingGenre(true);
        const movies = await fetchMoviesByGenre(selectedGenre);
        setGenreMovies(movies);
      } catch (error) {
        console.error("Error loading genre movies:", error);
      } finally {
        setIsLoadingGenre(false);
      }
    };

    loadGenreMovies();
  }, [selectedGenre]);

  const handleSearchMovies = async (query) => {
    if (!query || query.trim().length < 3) return [];
    try {
      return await searchMovies(query);
    } catch (error) {
      console.error("Error searching movies:", error);
      return [];
    }
  };

  const handleSelectMovie = async (movieId) => {
    try {
      const details = await fetchMovieDetails(movieId);
      setSelectedMovie(details);
    } catch (error) {
      console.error("Error loading movie details:", error);
      setSelectedMovie(null);
    }
  };

  const handleCloseMovieDetails = () => {
    setSelectedMovie(null);
  };

  const value = {
    trendingMovies,
    popularMovies,
    topRatedMovies,
    genres,
    selectedGenre,
    setSelectedGenre,
    genreMovies,
    selectedMovie,
    isLoading,
    isLoadingGenre,
    searchMovies: handleSearchMovies,
    selectMovie: handleSelectMovie,
    closeMovieDetails: handleCloseMovieDetails,
    getImageUrl,
  };

  return <MovieContext.Provider value={value}>{children}</MovieContext.Provider>;
};
