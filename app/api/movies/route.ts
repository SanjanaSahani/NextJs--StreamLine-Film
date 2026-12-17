
import { NextResponse } from "next/server";
import { searchMovies } from "@/lib/omdb";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get("q");

    if (!query?.trim()) {
      return NextResponse.json(
        { error: "Please enter a movie name." },
        { status: 400 }
      );
    }

    const movies = await searchMovies(query);

    return NextResponse.json({ movies });
  } catch (error) {
    console.error("Movie API error:", error);

    const message =
      error instanceof Error ? error.message : "Unknown error";

    return NextResponse.json(
      { error: message },
      { status: 500 }
    );
  }
}
