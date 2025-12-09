import { NextResponse, type NextRequest } from "next/server";
import { jwtVerify } from "jose";

const secretKey = process.env.SESSION_SECRET || "your-secret-key-change-in-production";
const encodedKey = new TextEncoder().encode(secretKey);

const protectedRoutes = [
  "/dashboard",
  "/dat-chi",
  "/dat-thung",
  "/kho-chi",
  "/dinh-muc-chi",
  "/nha-cung-cap-chi",
  "/don-hang-po",
];

const authRoutes = ["/login"];

async function verifyToken(token: string): Promise<boolean> {
  try {
    await jwtVerify(token, encodedKey, { algorithms: ["HS256"] });
    return true;
  } catch {
    return false;
  }
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const sessionCookie = request.cookies.get("session");

  const isProtectedRoute = protectedRoutes.some((route) => pathname.startsWith(route));
  const isAuthRoute = authRoutes.some((route) => pathname.startsWith(route));

  if (isProtectedRoute) {
    if (!sessionCookie?.value) {
      return NextResponse.redirect(new URL("/login", request.url));
    }

    const isValid = await verifyToken(sessionCookie.value);
    if (!isValid) {
      const response = NextResponse.redirect(new URL("/login", request.url));
      response.cookies.delete("session");
      return response;
    }
  }

  if (isAuthRoute && sessionCookie?.value) {
    const isValid = await verifyToken(sessionCookie.value);
    if (isValid) {
      return NextResponse.redirect(new URL("/dashboard", request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/dat-chi/:path*",
    "/dat-thung/:path*",
    "/kho-chi/:path*",
    "/dinh-muc-chi/:path*",
    "/nha-cung-cap-chi/:path*",
    "/don-hang-po/:path*",
    "/login",
  ],
};

