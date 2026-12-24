
import Link from "next/link";

type MovieCardProps = {
  id?: string;
  title: string;
  year: string;
  poster?: string;
  rating?: string;
  genre?: string;
  fallbackEmoji?: string;
  color?: string;
};

export default function MovieCard({
  id,
  title,
  year,
  poster,
  rating,
  genre,
  fallbackEmoji = "🎬",
  color = "from-gray-800 to-black",
}: MovieCardProps) {
  const hasPoster = poster && poster !== "N/A";

  const cardContent = (
    <div className="group overflow-hidden rounded-xl border border-white/10 bg-gray-900 transition duration-300 hover:-translate-y-2 hover:border-red-500/50">
      {/* Movie Poster */}
      <div className="relative flex aspect-2/3 items-center justify-center overflow-hidden">
        {hasPoster ? (
          <img
            src={poster}
            alt={`${title} poster`}
            className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
          />
        ) : (
          <div
            className={`flex h-full w-full items-center justify-center bg-linear-to-br ${color}`}
          >
            <span className="text-8xl transition duration-300 group-hover:scale-110">
              {fallbackEmoji}
            </span>
          </div>
        )}
      </div>

      {/* Movie Information */}
      <div className="p-4">
        <h3 className="truncate text-lg font-bold text-white">
          {title}
        </h3>

        <div className="mt-2 flex items-center justify-between gap-2 text-sm text-gray-400">
          <span>{year}</span>
          <span className="truncate">{genre || "Movie"}</span>
        </div>

        {rating && (
          <div className="mt-4 flex items-center gap-2">
            <span className="text-yellow-400">★</span>
            <span className="font-semibold text-white">{rating}</span>
          </div>
        )}
      </div>
    </div>
  );

  if (!id) {
    return cardContent;
  }

  return (
    <Link
      href={`/movies/${id}`}
      className="block rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red-500"
      aria-label={`View details for ${title}`}
    >
      {cardContent}
    </Link>
  );
}
