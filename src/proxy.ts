import { NextRequest, NextResponse } from "next/server"
import { auth } from "@/lib/auth"

const protectedPaths = ["/feed", "/profile"]
const authPaths = ["/auth/login", "/auth/register"]

export default async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl

  const session = await auth.api.getSession({
    headers: request.headers,
  })

  const isProtected = protectedPaths.some((p) => pathname.startsWith(p))
  const isAuthPage = authPaths.some((p) => pathname.startsWith(p))

  if (isProtected && !session) {
    return NextResponse.redirect(new URL("/auth/login", request.url))
  }

  if (isAuthPage && session) {
    return NextResponse.redirect(new URL("/feed", request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: ["/feed/:path*", "/profile/:path*", "/auth/:path*"],
}
