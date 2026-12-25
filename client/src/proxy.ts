import { NextResponse, type NextRequest } from "next/server";
import {
  AUTH_CLIENT_CONSTANTS,
  AUTH_ROUTES,
  PROTECTED_ROUTES,
  ROUTES,
} from "@/constants";

/**
 * Next.js 16 Proxy guard (replaces deprecated middleware.ts).
 * Uses the lightweight non-HttpOnly session hint cookie to avoid flashes
 * while true cryptographic verification happens on the Express API.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const hasHint =
    request.cookies.get(AUTH_CLIENT_CONSTANTS.SESSION_HINT_COOKIE)?.value === "1";

  const isProtected = PROTECTED_ROUTES.some(
    (route) => pathname === route || pathname.startsWith(`${route}/`)
  );
  const isAuthPage = AUTH_ROUTES.some(
    (route) => pathname === route || pathname.startsWith(`${route}/`)
  );

  if (isProtected && !hasHint) {
    const loginUrl = new URL(ROUTES.LOGIN, request.url);
    loginUrl.searchParams.set("next", pathname);
    return NextResponse.redirect(loginUrl);
  }

  if (isAuthPage && hasHint) {
    return NextResponse.redirect(new URL(ROUTES.HOME, request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|images/).*)"],
};
