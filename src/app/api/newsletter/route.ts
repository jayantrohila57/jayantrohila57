import { type NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import {
  collectNewsletterEmail,
  newsletterCookie,
  newsletterStorageAvailable,
} from "@/lib/newsletter/store";

const payloadSchema = z.object({
  email: z.string().trim().toLowerCase().max(254).pipe(z.email()),
  website: z.string().max(254).optional().default(""),
});

function reply(ok: boolean, status: number) {
  return Response.json(
    { ok },
    { status, headers: { "Cache-Control": "no-store" } },
  );
}

export async function POST(request: NextRequest) {
  if (!newsletterStorageAvailable()) return reply(false, 503);
  const origin = request.headers.get("origin");
  const url = new URL(request.url);
  // Next normalizes loopback request URLs to localhost; use the actual Host.
  const protocol =
    request.headers.get("x-forwarded-proto") ?? url.protocol.slice(0, -1);
  const host = request.headers.get("host") ?? url.host;
  if (origin && origin !== `${protocol}://${host}`) return reply(false, 403);
  if (!request.headers.get("content-type")?.startsWith("application/json"))
    return reply(false, 415);
  if (Number(request.headers.get("content-length")) > 2048)
    return reply(false, 413);

  // Cap the actual request body too, including chunked input.
  const reader = request.body?.getReader();
  if (!reader) return reply(false, 400);
  let size = 0;
  let text = "";
  const decoder = new TextDecoder();
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > 2048) {
        await reader.cancel();
        return reply(false, 413);
      }
      text += decoder.decode(value, { stream: true });
    }
    text += decoder.decode();
    const parsed = payloadSchema.safeParse(JSON.parse(text));
    if (!parsed.success) return reply(false, 400);
    // Hidden bot trap; do not persist such submissions.
    if (parsed.data.website) return reply(true, 202);
    try {
      // Duplicate submissions return the same response to avoid disclosing membership.
      const management = await collectNewsletterEmail(
        parsed.data.email,
        request.cookies.get(newsletterCookie)?.value,
      );
      if (!management) return reply(false, 503);
      const response = NextResponse.json(
        { ok: true },
        { status: 202, headers: { "Cache-Control": "no-store" } },
      );
      response.cookies.set(newsletterCookie, management, {
        httpOnly: true,
        sameSite: "strict",
        secure: process.env.NODE_ENV === "production",
        path: "/",
        maxAge: 60 * 60 * 24 * 365,
      });
      return response;
    } catch {
      return reply(false, 503);
    }
  } catch {
    return reply(false, 400);
  }
}
