import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  const authToken = request.cookies.get("auth")?.value;
  const loginUrl = new URL("/login", request.url);

  if (authToken) {
    return NextResponse.next();
  }

  return NextResponse.redirect(loginUrl);
}
