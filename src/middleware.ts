import { NextResponse, type NextRequest } from "next/server";
import { isAdmin } from "@/lib/auth";

export function middleware(req: NextRequest) {
  if (isAdmin(req.headers.get("authorization"))) return NextResponse.next();
  return new NextResponse("Authentication required", {
    status: 401,
    headers: { "WWW-Authenticate": 'Basic realm="KundaliPad admin", charset="UTF-8"' },
  });
}
export const config = { matcher: ["/admin/:path*"] };
