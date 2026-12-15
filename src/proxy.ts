import { NextResponse, type NextRequest } from "next/server";
import { withLocaleRequestHeader } from "@lib/i18n/locale-header";

export function proxy(request: NextRequest) {
  return NextResponse.next({
    request: { headers: withLocaleRequestHeader(request) },
  });
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};
