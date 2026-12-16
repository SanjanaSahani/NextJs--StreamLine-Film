
const movies = [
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
        <div className="mx-auto mt-10 flex max-w-xl items-center gap-3 rounded-xl border border-white/10 bg-gray-900 p-2">

          <input
            type="search"
            placeholder="Search for movies..."
            aria-label="Search for movies"
            disabled
            className="min-w-0 flex-1 bg-transparent px-4 py-3 text-white outline-none placeholder:text-gray-500"
          />

          <button
            type="button"
            disabled
            className="rounded-lg bg-red-600 px-6 py-3 font-semibold text-white opacity-70"
          >
            Search
          </button>

        </div>

        <p className="mt-3 text-xs text-gray-500">
          Movie search will be enabled when we integrate TMDB.
        </p>

      </section>

      {/* Popular Movies */}
      <section className="mx-auto max-w-7xl px-6 pb-24">

        <div className="mb-8 flex items-center justify-between">
          <div>
            <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-red-500">
              Handpicked for you
            </p>

            <h2 className="text-3xl font-bold">
              Popular Movies
            </h2>
          </div>
        </div>

        {/* Movie Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">

          {movies.map((movie) => (
            <div
              key={movie.id}
              className="group overflow-hidden rounded-xl border border-white/10 bg-gray-900 transition duration-300 hover:-translate-y-2 hover:border-red-500/50"
            >

              {/* Poster Placeholder */}
              <div
                className={`flex aspect-2/3 items-center justify-center bg-linear-to-br ${movie.color}`}
              >
                <span className="text-8xl transition duration-300 group-hover:scale-110">
                  {movie.emoji}
                </span>
              </div>

              {/* Movie Information */}
              <div className="p-4">

               <h3 className="truncate text-lg font-bold text-white">
                  {movie.title}
                </h3>

                <div className="mt-2 flex items-center justify-between text-sm text-gray-400">
                  <span>{movie.year}</span>
                  <span>{movie.genre}</span>
                </div>

                <div className="mt-4 flex items-center gap-2">
                  <span className="text-yellow-400">★</span>
                  <span className="font-semibold">
                    {movie.rating}
                  </span>
                </div>

              </div>

            </div>
          ))}

        </div>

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
          Next.js, TypeScript, and the TMDB API.
        </p>
      </section>

    </main>
  );
}