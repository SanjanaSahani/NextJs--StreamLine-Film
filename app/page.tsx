
"use client";

import { useState, type FormEvent } from "react";
import MovieCard from "@/components/MovieCard";
import type { Movie } from "@/lib/omdb";

const featuredMovies = [
  {
    id: 1,
    title: "Interstellar",
    year: "2014",
    rating: "8.7",
    genre: "Sci-Fi",
    color: "from-blue-950 to-black",
    emoji: "🚀",
  },
  {
    id: 2,
    title: "Inception",
    year: "2010",
    rating: "8.8",
    genre: "Thriller",
    color: "from-purple-950 to-black",
    emoji: "🌀",
  },
  {
    id: 3,
    title: "The Dark Knight",
    year: "2008",
    rating: "9.0",
    genre: "Action",
    color: "from-gray-800 to-black",
    emoji: "🦇",
  },
  {
    id: 4,
    title: "The Matrix",
    year: "1999",
    rating: "8.7",
    genre: "Sci-Fi",
    color: "from-green-950 to-black",
    emoji: "💊",
  },
];

export default function Home() {
  const [query, setQuery] = useState("");
  const [searchResults, setSearchResults] = useState<Movie[]>([]);
  const [hasSearched, setHasSearched] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!query.trim()) {
      setError("Please enter a movie name.");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setHasSearched(true);

      const response = await fetch(
        `/api/movies?q=${encodeURIComponent(query.trim())}`
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Something went wrong.");
      }

      setSearchResults(data.movies || []);

      if (!data.movies?.length) {
        setError("No movies found. Try another movie name.");
      }
    } catch (err) {
      setSearchResults([]);
      setError(
        err instanceof Error
          ? err.message
          : "Unable to search movies. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  function showFeaturedMovies() {
    setQuery("");
    setSearchResults([]);
    setHasSearched(false);
    setError("");
  }

  return (
    <main className="min-h-screen bg-[#100F18] text-white">

      {/* Hero Section */}
      <section className="px-6 py-24 text-center sm:py-32">

        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-red-500">
          Welcome to Streamline
        </p>

        <h1 className="mx-auto max-w-4xl text-4xl font-bold leading-tight sm:text-6xl">
          Discover Movies.
          <span className="block text-red-500">
            Explore Stories.
          </span>
        </h1>

        <p className="mx-auto mt-6 max-w-xl text-gray-400">
          Find your next favorite movie. Explore popular films,
          discover hidden gems, and enjoy the world of cinema.
        </p>

        {/* Search Bar */}
        <form
          onSubmit={handleSearch}
          className="mx-auto mt-10 flex max-w-xl items-center gap-3 rounded-xl border border-white/10 bg-gray-900 p-2"
        >
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search for movies..."
            aria-label="Search for movies"
            className="min-w-0 flex-1 bg-transparent px-4 py-3 text-white outline-none placeholder:text-gray-500"
          />

          <button
            type="submit"
            disabled={loading}
            className="rounded-lg bg-red-600 px-6 py-3 font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Searching..." : "Search"}
          </button>
        </form>

        <p className="mt-3 text-xs text-gray-500">
          Search movies powered by OMDb.
        </p>

        {error && (
          <p className="mt-4 text-sm text-red-400" role="status">
            {error}
          </p>
        )}

      </section>

      {/* Movies Section */}
      <section className="mx-auto max-w-7xl px-6 pb-24">

        <div className="mb-8 flex items-center justify-between">
          <div>
            <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-red-500">
              {hasSearched ? "Your search" : "Handpicked for you"}
            </p>

            <h2 className="text-3xl font-bold">
              {hasSearched ? "Search Results" : "Popular Movies"}
            </h2>
          </div>

          {hasSearched && (
            <button
              type="button"
              onClick={showFeaturedMovies}
              className="text-sm font-semibold text-red-500 transition hover:text-red-400"
            >
              Back to Popular
            </button>
          )}
        </div>

        {/* Search Results */}
        {hasSearched ? (
          searchResults.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {searchResults.map((movie) => (
                <MovieCard
                  key={movie.imdbID}
                  id={movie.imdbID}
                  title={movie.Title}
                  year={movie.Year}
                  poster={movie.Poster}
                />
              ))}
            </div>
          ) : (
            !loading && (
              <p className="py-12 text-center text-gray-400">
                {error || "No movies found."}
              </p>
            )
          )
        ) : (
          /* Featured Movies */
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredMovies.map((movie) => (
              <MovieCard
                key={movie.id}
                title={movie.title}
                year={movie.year}
                rating={movie.rating}
                genre={movie.genre}
                color={movie.color}
                fallbackEmoji={movie.emoji}
              />
            ))}
          </div>
        )}

      </section>

      {/* About Section */}
      <section
        id="about"
        className="border-t border-white/10 px-6 py-16 text-center"
      >
        <h2 className="text-2xl font-bold">
          About Streamline
        </h2>

        <p className="mx-auto mt-4 max-w-xl text-gray-400">
          Streamline is a movie discovery platform built with
          Next.js, TypeScript, and the OMDb API.
        </p>
      </section>

    </main>
  );
}
