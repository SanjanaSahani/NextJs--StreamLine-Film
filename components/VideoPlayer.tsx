
"use client";

import { useRef, useState } from "react";

type VideoPlayerProps = {
  src: string;
  title: string;
  poster?: string;
};

export default function VideoPlayer({
  src,
  title,
  poster,
}: VideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [error, setError] = useState("");

  const toggleFullscreen = async () => {
    if (!videoRef.current) return;

    try {
      if (!document.fullscreenElement) {
        await videoRef.current.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      setError("Fullscreen is not available in this browser.");
    }
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-black shadow-2xl">
      <video
        ref={videoRef}
        controls
        playsInline
        preload="metadata"
        poster={poster}
        className="aspect-video w-full bg-black"
        onError={() =>
          setError("Video could not be loaded. Please check the video source.")
        }
      >
        <source src={src} type="video/mp4" />
        Your browser does not support video playback.
      </video>

      <div className="flex items-center justify-between gap-3 p-4">
        <div className="min-w-0">
          <p className="truncate font-semibold text-white">{title}</p>
          <p className="text-xs text-gray-400">Streamline Video Player</p>
        </div>

        <button
          type="button"
          onClick={toggleFullscreen}
          className="shrink-0 rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-700"
        >
          Fullscreen
        </button>
      </div>

      {error && (
        <p role="alert" className="px-4 pb-4 text-sm text-red-400">
          {error}
        </p>
      )}
    </div>
  );
}
