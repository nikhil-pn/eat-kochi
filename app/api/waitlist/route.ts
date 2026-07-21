import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { createClient } from "@/utils/supabase/server";

// Never prerender / cache — this always talks to Supabase at request time.
export const dynamic = "force-dynamic";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PLATFORMS = new Set(["x", "linkedin"]);

type Body = {
  name?: unknown;
  email?: unknown;
  socialPlatform?: unknown;
  socialHandle?: unknown;
};

function clean(v: unknown, max: number): string {
  return typeof v === "string" ? v.trim().slice(0, max) : "";
}

export async function POST(request: Request) {
  let body: Body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const name = clean(body.name, 120);
  const email = clean(body.email, 254).toLowerCase();
  const socialPlatform = clean(body.socialPlatform, 20).toLowerCase();
  const socialHandle = clean(body.socialHandle, 200);

  if (name.length < 2) {
    return NextResponse.json({ error: "Please enter your name." }, { status: 400 });
  }
  if (!EMAIL_RE.test(email)) {
    return NextResponse.json({ error: "Please enter a valid email." }, { status: 400 });
  }
  if (!PLATFORMS.has(socialPlatform)) {
    return NextResponse.json({ error: "Pick X or LinkedIn." }, { status: 400 });
  }
  if (socialHandle.length < 2) {
    return NextResponse.json(
      { error: "Please add your profile handle or link." },
      { status: 400 },
    );
  }

  const supabase = createClient(await cookies());
  // No `.select()` on purpose: the public key has insert-only RLS, so asking
  // PostgREST to return the row would trip the (absent) select policy.
  const { error } = await supabase
    .from("waitlist")
    .insert({
      name,
      email,
      social_platform: socialPlatform,
      social_handle: socialHandle,
    });

  if (error) {
    // 23505 = unique_violation (duplicate email)
    if (error.code === "23505") {
      return NextResponse.json(
        { error: "You're already on the waitlist — see you in Kochi!" },
        { status: 409 },
      );
    }
    console.error("waitlist insert failed:", error);
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 },
    );
  }

  return NextResponse.json({ ok: true }, { status: 201 });
}
