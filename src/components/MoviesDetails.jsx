import React, { useEffect } from "react";
import { useMovies } from "../context/MovieContext";
import { getImageUrl } from "../services/api";

const MoviesDetails = () => {
  const { selectedMovie, closeMovieDetails, getImageUrl: getImgUrl } = useMovies();

  useEffect(() => {
    if (selectedMovie) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [selectedMovie]);

  if (!selectedMovie) return null;

  const formatRating = (rating) => (rating ? rating.toFixed(1) : "N/A");
  const formatCurrency = (amount) => {
    if (!amount) return "N/A";
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
    }).format(amount);
  };
  const formatRuntime = (minutes) => {
    if (!minutes) return "N/A";
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return hours > 0 ? `${hours}h ${mins}m` : `${mins}m`;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-neutral-900/95 backdrop-blur-sm mt-20 mb-5">
      <div className="relative w-full max-w-5xl bg-neutral-800 rounded-lg shadow-xl max-h-[90vh] overflow-y-auto">
        <button
          onClick={closeMovieDetails}
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-neutral-700/80 text-white hover:bg-neutral-600/80 transition-all"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div>
          <div className="relative h-72 md:h-96 w-full">
            {selectedMovie.backdrop_path ? (
              <img
                src={getImgUrl(selectedMovie.backdrop_path, "w1280")}
                alt={selectedMovie.title}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full bg-neutral-700"></div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-neutral-800 via-neutral-800/70 to-transparent"></div>
          </div>

          <div className="p-6 md:p-8">
            <div className="md:flex gap-8 -mt-32 md:-mt-48 relative">
              <div className="w-32 md:w-64 shrink-0 mb-4 md:mb-0">
                <div className="rounded-lg overflow-hidden shadow-lg border border-neutral-700">
                  {selectedMovie.poster_path ? (
                    <img
                      src={getImgUrl(selectedMovie.poster_path, "w500")}
                      alt={selectedMovie.title}
                      className="w-full h-auto"
                    />
                  ) : (
                    <div className="w-full aspect-[2/3] bg-neutral-700 flex items-center justify-center text-neutral-400 text-sm">
                      No Poster Available
                    </div>
                  )}
                </div>
              </div>

              <div className="flex-1">
                <h1 className="text-3xl md:text-4xl font-bold text-white">
                  {selectedMovie.title}
                  {selectedMovie.release_date && (
                    <span className="text-neutral-400 font-normal ml-2">
                      ({selectedMovie.release_date.split("-")[0]})
                    </span>
                  )}
                </h1>

                <div className="flex flex-wrap gap-x-4 gap-y-2 mt-3 text-sm items-center">
                  {selectedMovie.vote_average > 0 && (
                    <div className="flex items-center">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-5 w-5 text-yellow-400"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.974a1 1 0 00.95.69h4.18c.969 0 1.371 1.24.588 1.81l-3.39 2.455a1 1 0 00-.364 1.118l1.287 3.974c.3.921-.755 1.688-1.54 1.118l-3.39-2.455a1 1 0 00-1.175 0l-3.39 2.455c-.784.57-1.838-.197-1.539-1.118l1.286-3.974a1 1 0 00-.364-1.118L2.034 9.4c-.783-.57-.38-1.81.588-1.81h4.18a1 1 0 00.951-.69l1.286-3.974z" />
                      </svg>
                      <span className="ml-1 font-medium">{formatRating(selectedMovie.vote_average)}</span>
                    </div>
                  )}
                  {selectedMovie.runtime && (
                    <span className="text-neutral-300">{formatRuntime(selectedMovie.runtime)}</span>
                  )}
                  {selectedMovie.release_date && (
                    <span className="text-neutral-300">{selectedMovie.release_date}</span>
                  )}
                  {selectedMovie.adult && (
                    <span className="bg-red-500/80 text-white text-xs px-2 py-0.5 rounded">18+</span>
                  )}
                </div>

                {selectedMovie.genres && selectedMovie.genres.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {selectedMovie.genres.map((genre) => (
                      <span key={genre.id} className="bg-neutral-700 text-neutral-300 px-3 py-1 rounded-full text-xs">
                        {genre.name}
                      </span>
                    ))}
                  </div>
                )}

                {selectedMovie.tagline && (
                  <p className="mt-4 text-neutral-400 italic">{selectedMovie.tagline}</p>
                )}

                {selectedMovie.overview && (
                  <div className="mt-6">
                    <h2 className="text-xl font-semibold text-white mb-2">Overview</h2>
                    <p className="text-neutral-300">{selectedMovie.overview}</p>
                  </div>
                )}

                <div className="mt-8 flex flex-wrap gap-3">
                  <button className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg flex items-center gap-2 transition-colors">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                        fillRule="evenodd"
                        clipRule="evenodd"
                      />
                    </svg>
                    Watch Now
                  </button>
                  <button className="bg-neutral-700 hover:bg-neutral-600 text-white px-6 py-3 rounded-lg flex items-center gap-2 transition-all">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                    Add to Watchlist
                  </button>
                </div>
              </div>
            </div>

            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h2 className="text-xl font-semibold text-white mb-4">Details</h2>
                <div className="space-y-4">
                  {selectedMovie.production_companies && selectedMovie.production_companies.length > 0 && (
                    <div className="text-neutral-400 text-sm mb-1">
                      <h3 className="text-neutral-400 text-sm mb-1">Production Companies</h3>
                      <p className="text-white">
                        {selectedMovie.production_companies.map((company) => company.name).join(", ")}
                      </p>
                    </div>
                  )}
                  {selectedMovie.spoken_languages && selectedMovie.spoken_languages.length > 0 && (
                    <div className="text-neutral-400 text-sm mb-1">
                      <h3 className="text-neutral-400 text-sm mb-1">Language</h3>
                      <p className="text-white">
                        {selectedMovie.spoken_languages.map((lang) => lang.name).join(", ")}
                      </p>
                    </div>
                  )}
                  {selectedMovie.budget > 0 && (
                    <div className="text-neutral-400 text-sm mb-1">
                      <h3 className="text-neutral-400 text-sm mb-1">Budget</h3>
                      <p className="text-white">{formatCurrency(selectedMovie.budget)}</p>
                    </div>
                  )}
                  {selectedMovie.revenue > 0 && (
                    <div className="text-neutral-400 text-sm mb-1">
                      <h3 className="text-neutral-400 text-sm mb-1">Revenue</h3>
                      <p className="text-white">{formatCurrency(selectedMovie.revenue)}</p>
                    </div>
                  )}
                  {selectedMovie.status && (
                    <div className="text-neutral-400 text-sm mb-1">
                      <h3 className="text-neutral-400 text-sm mb-1">Status</h3>
                      <p className="text-white">{selectedMovie.status}</p>
                    </div>
                  )}
                  {selectedMovie.original_language && (
                    <div className="text-neutral-400 text-sm mb-1">
                      <h3 className="text-neutral-400 text-sm mb-1">Original Language</h3>
                      <p className="text-white">{selectedMovie.original_language.toUpperCase()}</p>
                    </div>
                  )}
                </div>
              </div>

              <div>
                <h2 className="text-xl font-semibold text-white mb-4">Rating</h2>
                {selectedMovie.vote_average > 0 ? (
                  <div className="flex items-center">
                    <div className="w-24 h-24 rounded-full border-4 border-purple-500 flex items-center justify-center mr-4">
                      <span className="text-3xl font-bold">{formatRating(selectedMovie.vote_average)}</span>
                    </div>
                    <div>
                      <p className="text-neutral-300">
                        {selectedMovie.vote_count ? `${selectedMovie.vote_count.toLocaleString()} votes` : "No votes"}
                      </p>
                      <div className="w-full bg-neutral-700 rounded-full h-2.5 mt-2">
                        <div
                          className="bg-purple-600 h-2.5 rounded-full"
                          style={{ width: `${(selectedMovie.vote_average / 10) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <p className="text-neutral-400">No ratings available for this movie.</p>
                )}
              </div>
            </div>

            <div className="mt-8 space-y-4">
              {selectedMovie.homepage && (
                <a
                  href={selectedMovie.homepage}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center bg-neutral-700 hover:bg-neutral-600 text-white px-4 py-2 rounded transition-all"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5 mr-2"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3a9 9 0 000 18m0-18v18m9-9 2.126-1.95M9 8.5h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  Official Website
                </a>
              )}
              {selectedMovie.imdb_id && (
                <a
                  href={`https://www.imdb.com/title/${selectedMovie.imdb_id}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center bg-yellow-700 hover:bg-yellow-600 text-white px-4 py-2 rounded transition-colors"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5 mr-2"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M11.998 0C5.372 0 0 5.373 0 12c0 6.627 5.372 12 11.998 12C18.626 24 24 18.627 24 12c0-6.627-5.374-12-12.002-12zm5.93 16.518h-1.634c-.406 0-.75-.33-.75-.737v-1.634c0-.407.344-.737.75-.737h1.634c.406 0 .75.33.75.737v1.634c0 .407-.344.737-.75.737zm0-4.902h-1.634c-.406 0-.75-.33-.75-.737v-1.634c0-.407.344-.737.75-.737h1.634c.406 0 .75.33.75.737v1.634c0 .407-.344.737-.75.737zm-9.86 4.902h-1.634c-.406 0-.75-.33-.75-.737v-1.634c0-.407.344-.737.75-.737h1.634c.406 0 .75.33.75.737v1.634c0 .407-.344.737-.75.737zm0-4.902h-1.634c-.406 0-.75-.33-.75-.737v-1.634c0-.407.344-.737.75-.737h1.634c.406 0 .75.33.75.737v1.634c0 .407-.344.737-.75.737z" />
                  </svg>
                  View on IMDB
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MoviesDetails;
