// src/services/api.js
const BASE_URL = "https://api.themoviedb.org/3";
const TOKEN = import.meta.env.VITE_TMDB_TOKEN;

const headers = {
  accept: "application/json",
  Authorization: `Bearer ${TOKEN}`,
};

// Fetch Trending Movies
export const fetchTrendingMovies = async () => {
  try {
    const res = await fetch(`${BASE_URL}/trending/movie/week?language=en-US`, {
      headers,
    });
    if (!res.ok) throw new Error("Network response was not ok");
    const data = await res.json();
    return data.results;
  } catch (error) {
    console.error("Error fetching trending movies:", error);
    throw error;
  }
};

// Fetch Popular Movies
export const fetchPopularMovies = async () => {
  try {
    const res = await fetch(`${BASE_URL}/movie/popular?language=en-US&page=1`, {
      headers,
    });
    if (!res.ok) throw new Error("Network response was not ok");
    const data = await res.json();
    return data.results;
  } catch (error) {
    console.error("Error fetching popular movies:", error);
    throw error;
  }
};

// Fetch Top Rated Movies
export const fetchTopRatedMovies = async () => {
  try {
    const res = await fetch(`${BASE_URL}/movie/top_rated?language=en-US&page=1`, {
      headers,
    });
    if (!res.ok) throw new Error("Network response was not ok");
    const data = await res.json();
    return data.results;
  } catch (error) {
    console.error("Error fetching top rated movies:", error);
    throw error;
  }
};

// Fetch Genres
export const fetchGenres = async () => {
  try {
    const res = await fetch(`${BASE_URL}/genre/movie/list?language=en-US`, {
      headers,
    });
    if (!res.ok) throw new Error("Network response was not ok");
    const data = await res.json();
    return data.genres;
  } catch (error) {
    console.error("Error fetching genres:", error);
    throw error;
  }
};

// Fetch Movies by Genre
export const fetchMoviesByGenre = async (genreId) => {
  try {
    const res = await fetch(
      `${BASE_URL}/discover/movie?language=en-US&with_genres=${genreId}&page=1`,
      { headers }
    );
    if (!res.ok) throw new Error("Network response was not ok");
    const data = await res.json();
    return data.results;
  } catch (error) {
    console.error("Error fetching movies by genre:", error);
    throw error;
  }
};

// Fetch Movie Details
export const fetchMovieDetails = async (movieId) => {
  try {
    const res = await fetch(`${BASE_URL}/movie/${movieId}?language=en-US`, {
      headers,
    });
    if (!res.ok) throw new Error("Network response was not ok");
    const data = await res.json();
    return data;
  } catch (error) {
    console.error("Error fetching movie details:", error);
    throw error;
  }
};

// Search Movies
export const searchMovies = async (query) => {
  try {
    const res = await fetch(
      `${BASE_URL}/search/movie?query=${encodeURIComponent(query)}&include_adult=false&language=en-US&page=1`,
      { headers }
    );
    if (!res.ok) throw new Error("Network response was not ok");
    const data = await res.json();
    return data.results;
  } catch (error) {
    console.error("Error searching movies:", error);
    throw error;
  }
};

// Get Image URL
export const getImageUrl = (path, size = "original") => {
  if (!path)
    return "https://via.placeholder.com/400x600?text=No+Image+Available";
  return `https://image.tmdb.org/t/p/${size}${path}`;
};
