import { NextResponse, type NextRequest } from "next/server";
import { createServerClient } from "@supabase/ssr";
import {
  DEV_SESSION_COOKIE_NAME,
  verifyDevSessionToken,
} from "@/lib/auth/session";

const PROTECTED_PREFIXES = [
  "/dashboard",
  "/study",
  "/prayers",
  "/habits",
  "/analytics",
  "/settings",
];

function isAuthConfigured(): boolean {
  return (
    process.env.DEV_AUTH_ENABLED === "true" ||
    Boolean(
      process.env.NEXT_PUBLIC_SUPABASE_URL &&
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
    )
  );
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isProtected = PROTECTED_PREFIXES.some(
    (p) => pathname === p || pathname.startsWith(`${p}/`)
  );

  // If neither dev auth nor Supabase is configured yet (e.g., first-time local setup), allow access
  if (!isAuthConfigured()) {
    return NextResponse.next();
  }

  let hasSupabaseUser = false;
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (url && anonKey) {
    const supabase = createServerClient(url, anonKey, {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll() {
          // Read-only inside middleware check
        },
      },
    });
    const { data } = await supabase.auth.getUser();
    hasSupabaseUser = Boolean(data.user);
  }

  const devToken = request.cookies.get(DEV_SESSION_COOKIE_NAME)?.value;
  const devSession = await verifyDevSessionToken(devToken);
  const isAuthenticated = hasSupabaseUser || devSession.valid;

  if (isProtected && !isAuthenticated) {
    const loginUrl = new URL("/login", request.url);
    return NextResponse.redirect(loginUrl);
  }

  if (pathname === "/login" && isAuthenticated) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/login",
    "/dashboard/:path*",
    "/study/:path*",
    "/prayers/:path*",
    "/habits/:path*",
    "/analytics/:path*",
    "/settings/:path*",
  ],
};
