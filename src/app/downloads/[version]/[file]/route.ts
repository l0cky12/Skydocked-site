import { getReleaseFileTarget } from "@/lib/releases";

// Same-origin download link. Redirects to the first-party storage URL, and only
// for files the published manifest lists.
export async function GET(_request: Request, ctx: { params: Promise<{ version: string; file: string }> }) {
  const { version, file } = await ctx.params;
  const target = await getReleaseFileTarget(version, file);
  if (!target) return new Response("Not found", { status: 404 });
  return new Response(null, {
    status: 302,
    headers: { Location: target, "Cache-Control": "public, max-age=60" },
  });
}
