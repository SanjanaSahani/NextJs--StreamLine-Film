
const OMDB_API_URL = "https://www.omdbapi.com/";

export type Movie = {
  Title: string;
  Year: string;
  imdbID: string;
  Type: string;
  Poster: string;
};

export type MovieDetails = Movie & {
  Plot: string;
  Genre: string;
  Director: string;
  Actors: string;
  Runtime: string;
  imdbRating: string;
  Released: string;
};

type OMDbResponse<T> = {
  Response: "True" | "False";
  Search?: T[];
  Error?: string;
};

function getApiKey() {
  const apiKey = process.env.OMDB_API_KEY?.trim();

  if (!apiKey) {
    throw new Error("OMDB_API_KEY is missing from .env.local");
  }

  return apiKey;
}

export async function searchMovies(
  query: string
): Promise<Movie[]> {
  if (!query.trim()) return [];

  const params = new URLSearchParams({
    apikey: getApiKey(),
    s: query,
    type: "movie",
  });

  const response = await fetch(`${OMDB_API_URL}?${params}`, {
    next: { revalidate: 3600 },
  });

 if (!response.ok) {
  const errorText = await response.text();

  console.error("OMDb HTTP status:", response.status);
  console.error("OMDb response:", errorText);

  throw new Error(
    `OMDb HTTP ${response.status}: ${errorText}`
  );
}

  const data: OMDbResponse<Movie> = await response.json();

  if (data.Response === "False") {
    return [];
  }

  return data.Search ?? [];
}

export async function getMovieById(
  id: string
): Promise<MovieDetails | null> {
  const params = new URLSearchParams({
    apikey: getApiKey(),
    i: id,
    plot: "full",
  });

  const response = await fetch(`${OMDB_API_URL}?${params}`, {
    next: { revalidate: 3600 },
  });

  if (!response.ok) {
  const errorText = await response.text();

  console.error("OMDb HTTP status:", response.status);
  console.error("OMDb response:", errorText);

  throw new Error(
    `OMDb HTTP ${response.status}: ${errorText}`
  );
}

  const data: MovieDetails & { Response: string; Error?: string } =
    await response.json();

  if (data.Response === "False") {
    return null;
  }

  return data;
}
