
import Link from "next/link";
import { getMovieById } from "@/lib/omdb";
import VideoPlayer from "@/components/VideoPlayer";
import { notFound } from "next/navigation";

type WatchPageProps = {
  searchParams: Promise<{ id?: string }>;
};

// Add legally authorized full movie video paths here.
const videoSources: Record<string, string> = {
  // "tt0372784": "/videos/authorized-movie.mp4",
};

// YouTube trailer IDs mapped to IMDb movie IDs.
const trailerSources: Record<string, string> = {
  "tt0372784": "neY2xVmOfUM", // Batman Begins (2005)
};

export default async function WatchPage({
  searchParams,
}: WatchPageProps) {
  const { id } = await searchParams;

  if (!id) {
    return (
      <main className="min-h-screen bg-[#100F18] px-5 py-16 text-white">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="text-3xl font-bold">Streamline Player</h1>
          <p className="mt-4 text-gray-400">
            Please select a movie from the homepage first.
          </p>
          <Link href="/" className="mt-6 inline-block text-red-500">
            ← Back to Home
          </Link>
        </div>
      </main>
    );
  }

  const movie = await getMovieById(id);

  if (!movie) {
    notFound();
  }

  const videoSource = videoSources[id];
  const trailerId = trailerSources[id];

  const trailerSearchUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(
    `${movie.Title} ${movie.Year} official trailer`
  )}`;

  return (
    <main className="min-h-screen bg-[#100F18] px-5 py-10 text-white sm:px-10">
      <div className="mx-auto max-w-5xl">
        <Link
          href={`/movies/${id}`}
          className="mb-8 inline-block text-sm text-gray-400 hover:text-red-400"
        >
          ← Back to Movie Details
        </Link>

        <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-red-500">
          Streamline Player
        </p>

        <h1 className="mb-3 text-3xl font-bold sm:text-4xl">
          {movie.Title}
        </h1>

        <p className="mb-8 text-gray-400">
          {movie.Year} · {movie.Genre} · {movie.Runtime}
        </p>

        {videoSource ? (
          <VideoPlayer
            src={videoSource}
            title={movie.Title}
            poster={movie.Poster !== "N/A" ? movie.Poster : undefined}
          />
        ) : trailerId ? (
          <div className="overflow-hidden rounded-2xl border border-white/10 bg-black shadow-2xl">
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${trailerId}`}
              title={`${movie.Title} trailer`}
              className="aspect-video w-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
            <div className="p-4">
              <p className="font-semibold">{movie.Title} – Trailer</p>
              <p className="mt-1 text-xs text-gray-400">
                Playing trailer inside Streamline
              </p>
            </div>
          </div>
        ) : (
          <div className="rounded-2xl border border-white/10 bg-[#191824] p-8 text-center">
            <p className="text-5xl">🎬</p>
            <h2 className="mt-4 text-xl font-bold">
              Trailer not added yet
            </h2>
            <p className="mt-3 text-sm text-gray-400">
              Search for this movie's trailer on YouTube.
            </p>
            <a
              href={trailerSearchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex rounded-lg bg-red-600 px-6 py-3 font-semibold hover:bg-red-700"
            >
              ▶ Find Trailer on YouTube
            </a>
          </div>
        )}

        <div className="mt-8 rounded-xl border border-white/10 bg-[#191824] p-5">
          <h2 className="text-xl font-bold">About this movie</h2>
          <p className="mt-3 leading-7 text-gray-400">
            {movie.Plot}
          </p>

          <div className="mt-5 space-y-2 text-sm text-gray-300">
            <p><strong className="text-white">Director:</strong> {movie.Director}</p>
            <p><strong className="text-white">Cast:</strong> {movie.Actors}</p>
            <p><strong className="text-white">IMDb Rating:</strong> ★ {movie.imdbRating}</p>
          </div>
        </div>
      </div>
    </main>
  );
}
