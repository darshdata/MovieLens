import React, { useEffect, useState } from "react";
import { useMovies } from "../context/MovieContext";

const HeroSection = () => {
  const { trendingMovies, isLoading } = useMovies();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const featuredMovies = trendingMovies.slice(0, 5);

  useEffect(() => {
    if (isLoading || featuredMovies.length === 0) return;

    const interval = setInterval(() => {
      setIsTransitioning(true);
      setCurrentSlide((prev) => (prev + 1) % featuredMovies.length);
      setTimeout(() => {
        setIsTransitioning(false);
      }, 300);
    }, 8000);

    return () => clearInterval(interval);
  }, [isLoading, featuredMovies.length]);

  if (isLoading || featuredMovies.length === 0) {
    return (
      <div className="relative w-full h-screen flex items-center justify-center bg-neutral-900">
        <div className="animate-pulse flex flex-col items-center">
          <div className="w-16 h-16 border-4 border-purple-500 border-t-transparent rounded-full animate-spin" />
          <p className="mt-4 text-neutral-400">Loading...</p>
        </div>
      </div>
    );
  }

  const currentMovie = featuredMovies[currentSlide];
  const formatRating = (rating) =>
    (Math.round(rating * 10) / 10).toFixed(1);

  const nextSlide = () => {
    setIsTransitioning(true);
    setCurrentSlide((prev) => (prev + 1) % featuredMovies.length);
    setTimeout(() => {
      setIsTransitioning(false);
    }, 300);
  };

  const prevSlide = () => {
    setIsTransitioning(true);
    setCurrentSlide((prev) => (prev - 1 + featuredMovies.length) % featuredMovies.length);
    setTimeout(() => {
      setIsTransitioning(false);
    }, 300);
  };

  return (
    <div className="relative w-full h-screen overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: currentMovie.backdrop_path
            ? `url(https://image.tmdb.org/t/p/w1280${currentMovie.backdrop_path})`
            : "none",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-neutral-900 via-neutral-900/70 to-neutral-900/20" />
      </div>
      <div
        className={`absolute inset-0 bg-neutral-900 transition-opacity duration-300 ${
          isTransitioning ? "opacity-100" : "opacity-0"
        }`}
        style={{ pointerEvents: isTransitioning ? "auto" : "none" }}
      />

      {/* Navigation Buttons */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-neutral-900/70 hover:bg-neutral-800/90 text-white transition-all"
        aria-label="Previous slide"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-6 w-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-neutral-900/70 hover:bg-neutral-800/90 text-white transition-all"
        aria-label="Next slide"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-6 w-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {/* Content */}
      <div className="absolute inset-0 flex items-center container mx-auto px-4">
        <div 
          key={currentSlide}
          className="max-w-3xl transition-opacity duration-300"
          style={{ opacity: isTransitioning ? 0 : 1 }}
        >
          <div className="flex items-center space-x-3 mb-4">
            <span className="bg-purple-500/90 text-xs font-semibold px-2 py-1 rounded-full">
              FEATURED
            </span>
            <div className="flex items-center text-yellow-400">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-5 h-5 mr-1"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.974a1 1 0 00.95.69h4.18c.969 0 1.371 1.24.588 1.81l-3.39 2.455a1 1 0 00-.364 1.118l1.286 3.974c.3.921-.755 1.688-1.54 1.118l-3.39-2.455a1 1 0 00-1.176 0l-3.39 2.455c-.784.57-1.838-.197-1.539-1.118l1.286-3.974a1 1 0 00-.364-1.118L2.034 9.4c-.783-.57-.38-1.81.588-1.81h4.18a1 1 0 00.95-.69l1.286-3.974z" />
              </svg>
              <span className="text-white text-sm">
                {formatRating(currentMovie.vote_average)}
              </span>
            </div>
            <span className="text-neutral-400">•</span>
            <span className="text-neutral-300 text-sm">
              {currentMovie.release_date}
            </span>
            <span className="text-neutral-400">•</span>
            <span className="bg-neutral-700 text-neutral-300 text-xs px-2 py-0.5 rounded">
              18+
            </span>
          </div>

          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
            {currentMovie.title || currentMovie.name}
          </h1>

          <p className="text-neutral-300 text-base md:text-lg mb-8 line-clamp-3 md:line-clamp-4 max-w-2xl">
            {currentMovie.overview}
          </p>

          <div className="flex gap-4 flex-wrap">
            <button className="bg-purple-600 hover:bg-purple-700 text-white font-semibold px-6 py-3 rounded-lg transition flex items-center gap-3">
              ▶ Watch Now
            </button>
            <button className="bg-neutral-800/80 hover:bg-neutral-700/80 text-white font-semibold px-5 py-3 flex items-center gap-3 rounded-md transition">
              ➕ Add to Watchlist
            </button>
          </div>
        </div>
      </div>

      {/* Pagination Dots */}
      <div className="absolute bottom-10 left-0 right-0 flex justify-center gap-2 z-10">
        {featuredMovies.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentSlide(i)}
            className={`h-2 w-6 rounded-full transition-all ${
              currentSlide === i ? "bg-purple-500 w-8" : "bg-neutral-500/50"
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default HeroSection;
