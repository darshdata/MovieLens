import React, { useEffect, useRef, useState } from "react";
import { useMovies } from "../context/MovieContext";

const Navbar = () => {
  const { searchMovies, selectMovie } = useMovies();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [showSearchResults, setShowSearchResults] = useState(false);

  const searchContainerRef = useRef(null);

  useEffect(() => {
    const fetchResults = async () => {
      if (searchQuery.trim().length < 3) {
        setShowSearchResults(false);
        setSearchResults([]);
        return;
      }

      setIsSearching(true);
      try {
        const results = await searchMovies(searchQuery);
        setSearchResults(results || []);
        setShowSearchResults(true);
      } catch (error) {
        console.error("Search error:", error);
        setSearchResults([]);
      } finally {
        setIsSearching(false);
      }
    };

    const timeout = setTimeout(fetchResults, 500);
    return () => clearTimeout(timeout);
  }, [searchQuery, searchMovies]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (searchContainerRef.current && !searchContainerRef.current.contains(e.target)) {
        setShowSearchResults(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleMovieClick = (movieId) => {
    selectMovie(movieId);
    setShowSearchResults(false);
    setSearchQuery("");
  };

  const renderSearchDropdown = () => (
    <>
      {showSearchResults && searchResults.length > 0 && (
        <div className="absolute mt-2 w-72 bg-neutral-800 rounded-lg shadow-lg z-50 overflow-hidden">
          <ul className="divide-y divide-neutral-700">
            {searchResults.map((movie) => (
              <li key={movie.id} className="hover:bg-neutral-700">
                <button
                  onClick={() => handleMovieClick(movie.id)}
                  className="flex items-center p-3 w-full text-left"
                >
                  <div className="w-10 h-10 bg-neutral-700 rounded overflow-hidden shrink-0">
                    {movie.poster_path ? (
                      <img
                        src={`https://image.tmdb.org/t/p/w200${movie.poster_path}`}
                        alt={movie.title}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-neutral-500 text-xs">
                        No Image
                      </div>
                    )}
                  </div>
                  <div className="ml-3 flex-1">
                    <p className="text-sm font-medium text-white truncate">{movie.title}</p>
                    <p className="text-xs text-neutral-400">{movie.release_date || "Unknown"}</p>
                  </div>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      {showSearchResults &&
        searchQuery.trim().length > 2 &&
        searchResults.length === 0 &&
        !isSearching && (
          <div className="absolute mt-2 w-72 bg-neutral-800 rounded-lg shadow-lg z-50 overflow-hidden">
            <div className="p-4 text-center text-neutral-400 text-sm">No movies found matching your query.</div>
          </div>
        )}
    </>
  );

  const renderSearchInput = (isMobile = false) => (
    <div
      className={`relative ${isMobile ? "w-full mt-3" : "hidden md:block"} search-container`}
      ref={searchContainerRef}
    >
      <div className="relative">
        <input
          type="text"
          placeholder="Search Movies"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className={`bg-neutral-800/80 text-white py-2 px-4 rounded-full text-sm transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-purple-500/50 ${
            isMobile ? "w-full" : "w-48 focus:w-64"
          }`}
        />
        {isSearching ? (
          <div className="absolute right-3 top-2.5 animate-spin">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-4 h-4 text-neutral-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <circle className="opacity-25" cx="12" cy="12" r="10" strokeWidth="4" />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.4 0 0 5.4 0 12h4z"
              />
            </svg>
          </div>
        ) : (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-4 h-4 text-neutral-400 absolute right-3 top-2.5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        )}
      </div>
      {renderSearchDropdown()}
    </div>
  );

  return (
    <header className="fixed top-0 left-0 right-0 w-full z-[1000] bg-neutral-900">
      <div className="container mx-auto py-4 px-4">
        <div className="flex items-center justify-between">
          <a href="/" className="flex items-center">
            <span className="text-white font-bold text-3xl">
              MovieLens
            </span>
          </a>

          <nav className="hidden md:flex space-x-6">
            <a href="#" className="hover:text-purple-400 text-white transition-all font-medium">
              Home
            </a>
            <a href="#trending" className="hover:text-purple-400 text-white transition-all font-medium">
              Trending
            </a>
            <a href="#popular" className="hover:text-purple-400 text-white transition-all font-medium">
              Popular
            </a>
            <a href="#top-rated" className="hover:text-purple-400 text-white transition-all font-medium">
              Top Rated
            </a>
          </nav>

          {renderSearchInput()}

          <button
            className="md:hidden text-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>

        {isMobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 space-y-4">
            <a href="#" className="block text-white py-2 hover:text-purple-400 transition-colors">
              Home
            </a>
            <a href="#trending" className="block text-white py-2 hover:text-purple-400 transition-colors">
              Trending
            </a>
            <a href="#popular" className="block text-white py-2 hover:text-purple-400 transition-colors">
              Popular
            </a>
            <a href="#top-rated" className="block text-white py-2 hover:text-purple-400 transition-colors">
              Top Rated
            </a>
            {renderSearchInput(true)}
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;
