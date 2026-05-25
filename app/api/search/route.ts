import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get("q");

  if (!q || !q.trim()) {
    return NextResponse.json({ results: [] });
  }

  try {
    const res = await fetch(
      `https://registry.npmjs.org/-/v1/search?text=${encodeURIComponent(q.trim())}&size=20`,
      { next: { revalidate: 60 } }
    );

    if (!res.ok) {
      return NextResponse.json(
        { error: "npm registry search failed" },
        { status: res.status }
      );
    }

    const data = await res.json();

    const results = (data.objects || []).map((obj: any) => ({
      name: obj.package.name,
      description: obj.package.description || "",
      version: obj.package.version,
      publisher: obj.package.publisher?.username || "unknown",
      keywords: obj.package.keywords || [],
      score: obj.package.score
        ? Math.round(obj.package.score.final * 100)
        : Math.round((obj.score?.final ?? 0) * 100),
      date: obj.package.date || obj.package.created || "",
    }));

    return NextResponse.json({ results });
  } catch (error) {
    console.error("Search error:", error);
    return NextResponse.json(
      { error: "Failed to search npm registry" },
      { status: 500 }
    );
  }
}
