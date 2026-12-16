
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const menuItems = [
  { label: "Home", icon: "⌂", href: "/" },
  { label: "Discover", icon: "◈", href: "/discover" },
  { label: "Coming Soon", icon: "◷", href: "/coming-soon" },
];

const libraryItems = [
  { label: "Recent", icon: "◷" },
  { label: "Liked", icon: "♡" },
  { label: "Top Rated", icon: "☆" },
  { label: "Downloaded", icon: "↓" },
];

export default function Sidebar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const navigationLinks = (
    <>
      <div className="mb-4 text-xs uppercase tracking-widest text-gray-500">
        Menu
      </div>

      <nav className="space-y-2">
        {menuItems.map((item) => {
          const isActive = pathname === item.href;

          return (
            <Link
              key={item.label}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className={`flex items-center gap-4 rounded-lg px-3 py-3 text-sm transition ${
                isActive
                  ? "bg-orange-500/10 text-orange-400"
                  : "text-gray-300 hover:bg-orange-500/10 hover:text-orange-400"
              }`}
            >
              <span className="text-lg">{item.icon}</span>
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="mb-4 mt-10 text-xs uppercase tracking-widest text-gray-500">
        Library
      </div>

      <nav className="space-y-2">
        {libraryItems.map((item) => (
          <button
            key={item.label}
            type="button"
            className="flex w-full items-center gap-4 rounded-lg px-3 py-3 text-left text-sm text-gray-300 transition hover:bg-orange-500/10 hover:text-orange-400"
          >
            <span className="text-lg">{item.icon}</span>
            {item.label}
          </button>
        ))}
      </nav>

      <div className="mb-4 mt-10 text-xs uppercase tracking-widest text-gray-500">
        General
      </div>

      <nav className="space-y-2">
        <button className="w-full rounded-lg px-3 py-3 text-left text-sm text-gray-300 hover:bg-white/5">
          ⚙ Settings
        </button>

        <button className="w-full rounded-lg px-3 py-3 text-left text-sm text-gray-300 hover:bg-white/5">
          ? Help
        </button>
      </nav>
    </>
  );

  return (
    <>
      {/* Mobile Header */}
      <header className="flex h-16 items-center justify-between border-b border-white/10 bg-[#171622] px-5 lg:hidden">
        <Link href="/" className="text-xl font-bold">
          🎬 <span className="text-orange-500">Stream</span>line
        </Link>

        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
          className="rounded-lg bg-[#242230] px-4 py-2 text-xl text-white"
        >
          {isOpen ? "✕" : "☰"}
        </button>
      </header>

      {/* Mobile Navigation Drawer */}
      {isOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            aria-label="Close navigation"
            onClick={() => setIsOpen(false)}
            className="absolute inset-0 bg-black/70"
          />

          <aside
            id="mobile-navigation"
            className="absolute bottom-0 left-0 top-0 flex w-72 max-w-[85vw] flex-col overflow-y-auto border-r border-white/10 bg-[#171622] px-5 py-6 shadow-2xl"
          >
            <div className="mb-10 flex items-center justify-between">
              <Link
                href="/"
                onClick={() => setIsOpen(false)}
                className="text-xl font-bold"
              >
                🎬 <span className="text-orange-500">Stream</span>line
              </Link>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close navigation"
                className="text-xl text-gray-400"
              >
                ✕
              </button>
            </div>

            {navigationLinks}

            <div className="mt-auto pt-10">
              <div className="rounded-xl bg-[#242230] p-3 text-center text-sm text-gray-300">
                🌙 Dark Mode
              </div>
            </div>
          </aside>
        </div>
      )}

      {/* Desktop Sidebar */}
      <aside className="hidden min-h-screen w-60 shrink-0 flex-col border-r border-white/5 bg-[#171622] px-6 py-7 text-white lg:flex">
        <Link href="/" className="mb-12 text-2xl font-bold">
          🎬 <span className="text-orange-500">Stream</span>line
        </Link>

        {navigationLinks}

        <div className="mt-auto pt-10">
          <div className="rounded-xl bg-[#242230] p-3 text-center text-sm text-gray-300">
            🌙 Dark Mode
          </div>
        </div>
      </aside>
    </>
  );
}

