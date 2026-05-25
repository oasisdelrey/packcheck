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
    const res = await fetch(
      `https://registry.npmjs.org/${encodeURIComponent(name.trim())}`,
      { next: { revalidate: 120 } }
    );

    if (res.status === 404) {
      return NextResponse.json(
        { error: "Package not found" },
        { status: 404 }
      );
    }

    if (!res.ok) {
      return NextResponse.json(
        { error: "Failed to fetch package details" },
        { status: res.status }
      );
    }

    const data = await res.json();

    const latestVersion = data["dist-tags"]?.latest || data["dist-tags"]?.next || "";
    const latestData = data.versions?.[latestVersion] || {};

    // Get last 20 versions sorted by date
    const versions = Object.keys(data.versions || {})
      .sort((a: string, b: string) => {
        const dateA = data.versions?.[a]?.version;
        const dateB = data.versions?.[b]?.version;
        // Sort by semver if dates arent available
        try {
          return (
            new Date(data.time?.[b] || 0).getTime() -
            new Date(data.time?.[a] || 0).getTime()
          );
        } catch {
          return 0;
        }
      })
      .slice(0, 20);

    const readme = data.readme || latestData.readme || "";
    const truncatedReadme = readme.length > 2000 ? readme.slice(0, 2000) + "..." : readme;

    const repository =
      latestData.repository?.url ||
      (typeof latestData.repository === "string"
        ? latestData.repository
        : "");

    const detail = {
      name: data.name,
      description: latestData.description || data.description || "",
      version: latestVersion,
      license: latestData.license || data.license || "N/A",
      author:
        typeof latestData.author === "object"
          ? latestData.author.name
          : latestData.author || data.author?.name || "N/A",
      homepage: latestData.homepage || data.homepage || "",
      repository: repository
        .replace(/^git\+/, "")
        .replace(/\.git$/, ""),
      keywords: latestData.keywords || data.keywords || [],
      dependencies: latestData.dependencies || {},
      devDependencies: latestData.devDependencies || {},
      maintainers: (data.maintainers || []).map((m: any) => ({
        name: m.name,
        email: m.email || "",
      })),
      versions,
      readme: truncatedReadme,
      updatedAt: data.time?.[latestVersion] || data.time?.created || "",
      createdAt: data.time?.created || "",
    };

    return NextResponse.json(detail);
  } catch (error) {
    console.error("Package detail error:", error);
    return NextResponse.json(
      { error: "Failed to fetch package details" },
      { status: 500 }
    );
  }
}
