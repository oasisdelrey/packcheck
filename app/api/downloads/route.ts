import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const name = searchParams.get("name");

  if (!name || !name.trim()) {
    return NextResponse.json(
      { error: "Package name is required" },
      { status: 400 }
    );
  }

  try {
    const encodedName = encodeURIComponent(name.trim());

    // Fetch total downloads for last year
    const [pointRes, rangeRes] = await Promise.all([
      fetch(
        `https://api.npmjs.org/downloads/point/last-year/${encodedName}`,
        { next: { revalidate: 3600 } }
      ),
      fetch(
        `https://api.npmjs.org/downloads/range/last-month/${encodedName}`,
        { next: { revalidate: 3600 } }
      ),
    ]);

    if (!pointRes.ok && !rangeRes.ok) {
      return NextResponse.json(
        { error: "Download data unavailable" },
        { status: 404 }
      );
    }

    let total = 0;
    let daily: { day: string; downloads: number }[] = [];

    if (pointRes.ok) {
      const pointData = await pointRes.json();
      total = pointData.downloads || 0;
    }

    if (rangeRes.ok) {
      const rangeData = await rangeRes.json();
      daily = (rangeData.downloads || []).map((d: any) => ({
        day: d.day,
        downloads: d.downloads,
      }));
    }

    return NextResponse.json({ total, daily });
  } catch (error) {
    console.error("Downloads error:", error);
    return NextResponse.json(
      { error: "Failed to fetch download data" },
      { status: 500 }
    );
  }
}
