import Image from "next/image";

export default function Home() {
  return (
    
        <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
          <h1 className="text-center text-3xl"> StreamLine Film</h1>
        </div>
  );
}




// Absolutely. I’ll describe it as if I’m your software company manager assigning this project to a junior developer.

// 🎬 Project: Movie Search App
// Project Level

// Beginner → Intermediate

// Recommended Stack
// Frontend: Next.js + React
// Language: TypeScript
// Styling: Tailwind CSS
// API: OMDb API or TMDB API
// Deployment: Vercel
// Version Control: Git + GitHub
// 1. 🧑‍💼 Project Brief

// Manager's requirement:

// We need a web application where users can search for movies and view detailed information about each movie.

// The application should consume data from a public movie API rather than storing movie information ourselves.

// The user should be able to:

// Open the application.
// Search for a movie.
// See matching movies.
// Click on a movie.
// View detailed information.
// Navigate back to search results.
// See proper loading and error states.

// The application should work well on both mobile and desktop.

// 2. 🎯 Business Goal

// From a company perspective, the goal isn't simply "make a movie website."

// We're testing whether you can build a small real-world application that demonstrates:

// API integration
// Frontend architecture
// Routing
// Dynamic pages
// State management
// Error handling
// Responsive UI
// Reusable components
// Git workflow
// Deployment

// This is exactly the kind of project I'd give to a junior developer to evaluate their fundamentals.

// 3. 👤 User Story

// As a user:

// "I want to search for a movie by name so that I can quickly find information about it."

// For example:

// User opens website

//         ↓

// Searches "Interstellar"

//         ↓

// Application calls movie API

//         ↓

// Results appear

//         ↓

// User clicks Interstellar

//         ↓

// /movies/tt0816692

//         ↓

// Movie details appear

// 4. 📋 Functional Requirements

// As your manager, I'd give you these requirements.

// Requirement 1 — Home Page

// Create a homepage:

// ------------------------------------------------
//               🎬 MovieFinder

//        Search for your favorite movie

//      [ Interstellar          ] [ Search ]

// ------------------------------------------------

// Popular Movies

// [Movie] [Movie] [Movie] [Movie]


// The homepage should contain:

// Application logo/name
// Search input
// Search button
// Movie cards
// Responsive layout
// 5. 🔎 Movie Search

// When the user enters:

// Interstellar


// you should make an API request.

// Conceptually:

// Frontend
//    ↓
// Next.js
//    ↓
// Movie API
//    ↓
// Movie data
//    ↓
// Frontend


// The API might return something similar to:

// {
//   "Title": "Interstellar",
//   "Year": "2014",
//   "imdbID": "tt0816692",
//   "Type": "movie",
//   "Poster": "..."
// }


// You should then display the results as cards.

// 6. 🃏 Movie Card

// Create a reusable component:

// MovieCard


// It might look like:

// ┌─────────────────────┐
// │                     │
// │      MOVIE POSTER   │
// │                     │
// ├─────────────────────┤
// │ Interstellar        │
// │ 2014                │
// │ ⭐ 8.7              │
// │                     │
// │     View Details →  │
// └─────────────────────┘


// The important part is that MovieCard should be reusable.

// Don't write separate HTML for every movie.

// Instead:

// <MovieCard movie={movie} />

// 7. 🔗 Dynamic Routing

// This is one of the most important Next.js requirements.

// When the user clicks:

// Interstellar


// they should go to something like:

// /movies/tt0816692


// Not:

// /movies/interstellar-page


// The movie's unique ID should identify the movie.

// Your Next.js structure could be:

// app/
// │
// ├── page.tsx
// │
// └── movies/
//     └── [id]/
//         └── page.tsx


// The [id] is a dynamic route.

// For example:

// /movies/tt0816692
// /movies/tt1375666
// /movies/tt0133093


// All of these can use the same page component.

// 8. 🎥 Movie Details Page

// When the user visits:

// /movies/tt0816692


// show:

// ------------------------------------------------

// [ Poster ]

//                 Interstellar
//                 2014

//                 ⭐ 8.7

// Genre:
// Adventure, Drama, Sci-Fi

// Director:
// Christopher Nolan

// Actors:
// Matthew McConaughey
// Anne Hathaway
// Jessica Chastain

// Plot:
// A team of explorers travel through
// a wormhole in space...

// [ ← Back to Search ]

// ------------------------------------------------


// The details page should fetch the movie using its ID.

// Conceptually:

// URL
//  ↓
// /movies/tt0816692
//  ↓
// Extract ID
//  ↓
// Call API
//  ↓
// Get movie details
//  ↓
// Display movie

// 9. ⏳ Loading State

// Imagine the API takes 2 seconds to respond.

// You shouldn't leave the user staring at a blank screen.

// Instead:

//           Loading movie...

//              ⏳


// Or use skeleton cards:

// ┌──────────────┐
// │ ████████████ │
// │ ████████████ │
// │ ███████      │
// └──────────────┘


// Next.js provides mechanisms such as loading.tsx that you can use for route loading UI.

// For example:

// movies/
// └── [id]/
//     ├── page.tsx
//     └── loading.tsx

// 10. ❌ Error Handling

// This is something junior developers often forget.

// What happens if:

// API is unavailable?
// Movie doesn't exist?
// User enters an invalid search?
// Internet connection fails?
// API limit is reached?

// You need to handle these situations.

// For example:

//         😕 Movie not found

// We couldn't find a movie matching
// your search.

//         [ Try Again ]


// And for an API failure:

//         ⚠️ Something went wrong

// We couldn't load the movies.

//         [ Try Again ]


// Never assume the API will always work.

// 11. 🔍 Empty Search Results

// Suppose the user searches:

// xyzabc123movie


// and the API returns nothing.

// Don't show an empty page.

// Show:

// No movies found 😔

// Try searching for another movie.


// This is called an empty state.

// 12. 📱 Responsive Design

// As a company, we'd expect the application to work on:

// Mobile
// Tablet
// Laptop
// Desktop

// Desktop:

// [Movie] [Movie] [Movie] [Movie]


// Mobile:

// [ Movie ]
// [ Movie ]
// [ Movie ]


// With Tailwind CSS, you can implement responsive layouts relatively easily.

// 13. 🧩 Component Architecture

// I wouldn't want everything inside page.tsx.

// I'd expect something approximately like:

// components/
// │
// ├── Navbar.tsx
// ├── SearchBar.tsx
// ├── MovieCard.tsx
// ├── MovieGrid.tsx
// ├── LoadingSpinner.tsx
// ├── ErrorMessage.tsx
// └── EmptyState.tsx


// And:

// app/
// │
// ├── page.tsx
// │
// ├── movies/
// │   └── [id]/
// │       ├── page.tsx
// │       └── loading.tsx
// │
// └── ...


// This teaches you an important professional concept:

// Don't build one giant component. Break the application into reusable pieces.

// 14. 🔐 API Key

// If you're using an API that requires a key, you should not expose the secret API key in client-side code.

// Use environment variables:

// .env.local


// For example:

// MOVIE_API_KEY=your_key_here


// And make sure .env.local isn't committed to GitHub.

// Your .gitignore should protect it.

// 15. 🏗️ Suggested Development Phases

// If you were my junior developer, I'd give you the project in phases.

// Phase 1 — Project Setup

// Your tasks:

// Create Next.js project
// Configure TypeScript
// Configure Tailwind
// Initialize Git
// Create GitHub repository
// Create basic layout

// Expected result:

// MovieFinder

// Search for your favorite movies

// Phase 2 — Build the UI

// Build:

// Navbar
// Search bar
// Movie card
// Movie grid
// Footer

// At this stage, don't worry about the API yet.

// Use fake data.

// For example:

// Interstellar
// Inception
// The Dark Knight
// The Matrix


// This lets you focus on UI.

// 16. Phase 3 — API Integration

// Now connect your movie API.

// Your workflow becomes:

// Search input
//       ↓
// Search button
//       ↓
// API request
//       ↓
// Response
//       ↓
// Movie cards


// You should learn:

// fetch()
// HTTP requests
// Query parameters
// JSON
// API responses
// Error handling
// 17. Phase 4 — Dynamic Movie Pages

// Now implement:

// /movies/[id]


// Clicking a movie should navigate to its details page.

// For example:

// Home
//  ↓
// Search "Batman"
//  ↓
// Batman results
//  ↓
// Click Batman
//  ↓
// /movies/tt0372784
//  ↓
// Batman details


// This is where you'll learn one of the most useful Next.js concepts: dynamic routing.

// 18. Phase 5 — Loading & Error States

// Now deliberately test failure scenarios.

// Test 1

// Disconnect internet.

// Expected:

// Something went wrong.

// Test 2

// Search an unknown movie.

// Expected:

// No movies found.

// Test 3

// Open an invalid movie ID:

// /movies/invalid123


// Expected:

// Movie not found.

// Test 4

// Slow API response.

// Expected:

// Loading...


// This is where your application starts feeling like a professional product rather than a tutorial project.

// 19. Phase 6 — Polish

// Now I'd ask you to improve:

// UI
// Better typography
// Better spacing
// Hover effects
// Buttons
// Cards
// Dark mode
// UX
// Search on Enter
// Disable search button while loading
// Preserve search query
// Back button
// Responsive navigation
// Accessibility
// Proper button labels
// Image alt text
// Keyboard navigation
// Good color contrast
// 20. Phase 7 — Testing

// Before you tell me:

// "Project is complete."

// I'd ask you to test:

// ✓ Search valid movie
// ✓ Search invalid movie
// ✓ Search empty input
// ✓ Search multiple movies
// ✓ Open movie details
// ✓ Open invalid movie URL
// ✓ API failure
// ✓ Slow API
// ✓ Mobile layout
// ✓ Desktop layout
// ✓ Refresh details page
// ✓ Navigate back

// 21. Phase 8 — Git Workflow

// I don't want you doing:

// git add .
// git commit -m "done"


// after three weeks of work.

// Use small commits.

// For example:

// git commit -m "setup nextjs project"
// git commit -m "create movie card component"
// git commit -m "add movie search"
// git commit -m "add movie details page"
// git commit -m "add loading state"
// git commit -m "handle api errors"
// git commit -m "make movie grid responsive"


// This teaches you how professional development works.

// 22. Phase 9 — Deployment

// Once everything works locally:

// Local
//   ↓
// GitHub
//   ↓
// Vercel
//   ↓
// Production


// Your final application should have a public URL such as:

// https://your-movie-app.vercel.app


// And your GitHub repository should contain the source code.

// 23. 🚀 Features I'd Add After MVP

// Don't build these immediately.

// First finish the basic application.

// Then we can add:

// Version 2
// ⭐ Favorite movies
// 🔎 Search suggestions
// 🎭 Filter by genre
// 📅 Filter by year
// Pagination
// Sort by rating
// Version 3
// User authentication
// Personal watchlist
// User reviews
// Movie ratings
// Database

// Eventually:

// MovieFinder
// │
// ├── Search
// ├── Movie Details
// ├── Favorites
// ├── Watchlist
// ├── Login
// ├── Profile
// └── Reviews


// At that point, you've moved from a beginner project toward a real full-stack application.

// 🧑‍💼 What I Would Expect From You

// If I were your manager, the MVP acceptance criteria would be:

// Requirement	Expected
// Next.js	✅
// TypeScript	✅
// Responsive UI	✅
// Movie API	✅
// Search	✅
// Movie cards	✅
// Dynamic routing	✅
// Movie details	✅
// Loading state	✅
// Error state	✅
// Empty state	✅
// Reusable components	✅
// Git/GitHub	✅
// Deployment	✅
// Final architecture
//                     ┌──────────────┐
//                     │    User      │
//                     └──────┬───────┘
//                            │
//                            ▼
//                     ┌──────────────┐
//                     │   Next.js    │
//                     │     App      │
//                     └──────┬───────┘
//                            │
//              ┌─────────────┴─────────────┐
//              ▼                           ▼
//        Search Page                 Movie Details
//              │                           │
//              │                           │
//              └──────────┬────────────────┘
//                         ▼
//                   Movie API
//                         │
//                         ▼
//                  Movie Database

// 🎯 Your actual learning path

// If you're a beginner, don't try to build the entire thing in one shot.

// I'd give you these milestones:

// Milestone 1: Build the static UI
// ↓
// Milestone 2: Learn fetch() and connect the API
// ↓
// Milestone 3: Implement search
// ↓
// Milestone 4: Implement /movies/[id]
// ↓
// Milestone 5: Add loading/error/empty states
// ↓
// Milestone 6: Make it responsive
// ↓
// Milestone 7: Deploy to Vercel

// Once you can complete those seven milestones without copying a tutorial line-for-line, you'll have learned a very solid foundation in Next.js.