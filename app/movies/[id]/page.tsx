
import { getMovieById } from "@/lib/omdb";
import Link from "next/link";
import { notFound } from "next/navigation";

type MovieDetailsPageProps = {
  params: Promise<{ id: string }>;
};

export default async function MovieDetailsPage({
  params,
}: MovieDetailsPageProps) {
  const { id } = await params;
  const movie = await getMovieById(id);

  if (!movie) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#100F18] px-6 py-12 text-white">
      <div className="mx-auto max-w-6xl">

        <Link
          href="/"
          className="mb-8 inline-block text-sm text-red-500 hover:text-red-400"
        >
          ← Back to Home
        </Link>

        <div className="grid gap-10 md:grid-cols-[300px_1fr]">

          <div className="overflow-hidden rounded-xl border border-white/10">
            {movie.Poster !== "N/A" ? (
              <img
                src={movie.Poster}
                alt={`${movie.Title} poster`}
                className="w-full object-cover"
              />
            ) : (
              <div className="flex aspect-2/3 items-center justify-center bg-gray-900 text-7xl">
                🎬
              </div>
            )}
          </div>

          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-red-500">
              Movie Details
            </p>

            <h1 className="text-4xl font-bold sm:text-5xl">
              {movie.Title}
            </h1>

            <div className="mt-5 flex flex-wrap gap-4 text-sm text-gray-400">
              <span>{movie.Year}</span>
              <span>{movie.Runtime}</span>
              <span>{movie.Genre}</span>
              <span>★ {movie.imdbRating}</span>
            </div>

            <h2 className="mt-10 text-xl font-bold">
              Storyline
            </h2>

            <p className="mt-3 leading-7 text-gray-400">
              {movie.Plot}
            </p>

            <div className="mt-8 space-y-3 text-gray-300">
              <p>
                <span className="font-semibold text-white">Director:</span>{" "}
                {movie.Director}
              </p>

              <p>
                <span className="font-semibold text-white">Cast:</span>{" "}
                {movie.Actors}
              </p>

              <p>
                <span className="font-semibold text-white">Released:</span>{" "}
                {movie.Released}
              </p>
            </div>

            <Link
              href={`/watch?id=${movie.imdbID}`}
              className="mt-10 inline-block rounded-lg bg-red-600 px-8 py-3 font-semibold text-white transition hover:bg-red-700"
            >
              ▶ Watch Now
            </Link>
          </div>

        </div>
      </div>
    </main>
  );
}

