
import Link from "next/link";
import VideoPlayer from "@/components/VideoPlayer";

export default function WatchPage() {
  return (
    <main className="min-h-screen bg-[#100F18] px-5 py-10 text-white sm:px-10">
      <div className="mx-auto max-w-5xl">

        <Link
          href="/"
          className="mb-8 inline-block text-sm text-gray-400 hover:text-red-400"
        >
          ← Back to Streamline
        </Link>

        <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-red-500">
          Streamline Originals
        </p>

        <h1 className="mb-3 text-3xl font-bold sm:text-4xl">
          Welcome to Streamline Player
        </h1>

        <p className="mb-8 text-gray-400">
          Enjoy your favorite legally licensed movies and videos.
        </p>

        <VideoPlayer
          src="/videos/demo.mp4"
          title="Streamline Demo Movie"
        />

        <div className="mt-8 rounded-xl border border-white/10 bg-[#191824] p-5">
          <h2 className="text-xl font-bold">About this video</h2>
          <p className="mt-2 text-sm leading-6 text-gray-400">
            This is your Streamline video player demonstration.
            You can use it to play full-length videos for which
            you have the necessary distribution or playback rights.
          </p>
        </div>

      </div>
    </main>
  );
}
