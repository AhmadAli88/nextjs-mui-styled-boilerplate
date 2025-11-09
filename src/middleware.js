import { withAuth } from "next-auth/middleware";
import { NextRequest, NextResponse } from "next/server";
import { USER_ROLE } from "./config";

export default withAuth(
  function middleware(req) {
    console.log("Middleware token:", req.nextauth?.token);
    console.log("User role:", req.nextauth?.token?.roleId || req.nextauth?.token?.role);

    const token = req.nextauth?.token;
    const userRole = token?.roleId || token?.role;

    // Check admin routes
    if (
      req.nextUrl.pathname.startsWith("/admin") &&
      userRole !== USER_ROLE.admin
    ) {
      return NextResponse.redirect(new URL("/", req.url));
    }

    // Check doctor routes
    if (
      req.nextUrl.pathname.startsWith("/doctor") &&
      userRole !== USER_ROLE.doctor
    ) {
      return NextResponse.redirect(new URL("/", req.url));
    }

    // Check patient routes
    if (
      req.nextUrl.pathname.startsWith("/patient") &&
      userRole !== USER_ROLE.patient
    ) {
      return NextResponse.redirect(new URL("/", req.url));
    }

    // Check dashboard route - only allow suppliers
    if (req.nextUrl.pathname.startsWith("/suppliers")) {
      if (userRole === USER_ROLE.supplier || userRole === "supplier") {
        return NextResponse.next();
      }
      // If not a supplier, redirect to login
      return NextResponse.redirect(new URL("/", req.url));
    }

    return NextResponse.next();
  },
  {
    callbacks: {
      authorized: ({ token, req }) => {
        // If no token, redirect to login page
        if (!token) {
          return false;
        }
        return true;
      },
    },
  }
);

export const config = {
  matcher: [
    "/dashboard",
    "/dashboard/:path*",
    "/doctor/:path*",
    "/patient/:path*",
    "/admin/:path*"
  ],
};
