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

  const encoded = encodeURIComponent(name.trim());

  // Try Bundlephobia first
  try {
    const bpRes = await fetch(
      `https://bundlephobia.com/api/size?package=${encoded}`,
      { next: { revalidate: 3600 } }
    );

    if (bpRes.ok) {
      const bpData = await bpRes.json();
      return NextResponse.json({
        size: bpData.size || 0,
        gzip: bpData.gzip || 0,
      });
    }
  } catch {
    // Fall through to fallback
  }

  // Fallback: estimate from tarball metadata
  try {
    const pkgRes = await fetch(
      `https://registry.npmjs.org/${encoded}/latest`,
      { next: { revalidate: 3600 } }
    );

    if (pkgRes.ok) {
      const pkg = await pkgRes.json();
      // Rough estimate based on tarball size and dependency count
      const depCount = Object.keys(pkg.dependencies || {}).length;
      const tarballSize = pkg.dist?.unpackedSize || 0;

      if (tarballSize > 0 || depCount > 0) {
        const estimatedSize = tarballSize > 0 ? tarballSize : depCount * 5000;
        const estimatedGzip = Math.round(estimatedSize * 0.3);
        return NextResponse.json({
          size: estimatedSize,
          gzip: estimatedGzip,
        });
      }
    }
  } catch {
    // Return null if everything fails
  }

  return NextResponse.json(
    { error: "Could not estimate size" },
    { status: 404 }
  );
}
