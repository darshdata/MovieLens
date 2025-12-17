import React from "react";
import HeroSection from "./HeroSection";
import MovieSlider from "./MovieSlider.jsx";
import GenreSection from "./GenreSection.jsx";
import MoviesDetails from "./MoviesDetails.jsx";
import { useMovies } from "../context/MovieContext";

const MovieContent = () => {
  const { trendingMovies, popularMovies, topRatedMovies, isLoading } = useMovies();

  return (
    <>
      <HeroSection />
      <div className="bg-gradient-to-b from-neutral-900 to-neutral-950">
        {!isLoading && (
          <>
            <MovieSlider
              title="Trending Now"
              subtitle="What's hot this week"
              movies={trendingMovies}
              sectionId="trending"
            />
            <MovieSlider
              title="Popular Movies"
              subtitle="Everyone's watching"
              movies={popularMovies}
              sectionId="popular"
            />
            <MovieSlider
              title="Top Rated"
              subtitle="Highest rated films"
              movies={topRatedMovies}
              sectionId="top-rated"
            />
          </>
        )}
        <GenreSection />
      </div>
      <MoviesDetails />
    </>
  );
};

export default MovieContent;
