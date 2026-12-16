
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 border-b border-white/10 bg-gray-950/95 px-6 py-5 text-white backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between">

        {/* Logo */}
        <Link
          href="/"
          className="text-2xl font-bold tracking-wide text-red-500"
        >
          🎬 Streamline
        </Link>

        {/* Navigation */}
        <div className="flex items-center gap-6 text-sm font-medium text-gray-300">
          <Link
            href="/"
            className="transition hover:text-red-500"
          >
            Home
          </Link>

          <Link
            href="#about"
            className="transition hover:text-red-500"
          >
            About
          </Link>
        </div>

      </div>
    </nav>
  );
}
