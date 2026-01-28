import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Middleware disabled for client-side authentication
// The app uses localStorage for JWT tokens which aren't accessible in middleware
// Auth checking is handled client-side in components and hooks

export function middleware(request: NextRequest) {
  // Allow all requests to pass through
  // Client-side components will handle authentication checks
  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder files
     */
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
