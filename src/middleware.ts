import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, locales } from "@/i18n/config";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname === "/sitemap.xml" ||
    pathname === "/robots.txt"
  ) {
    return;
  }

  // Statický koncept QB Coffee (public/projects/qb, build z projektu qb-coffee)
  if (pathname === "/projects/qb" || pathname === "/projects/qb/") {
    const url = request.nextUrl.clone();
    url.pathname = "/projects/qb/index.html";
    return NextResponse.rewrite(url);
  }

  // Starobělská 52 concept (public/projects/starobelska, static export from the starobelska project:
  // `node scripts/export-demo.mjs` there, then copy out-demo/ here)
  if (pathname === "/projects/starobrnenska" || pathname.startsWith("/projects/starobrnenska/")) {
    const url = request.nextUrl.clone();
    url.pathname = pathname.replace("/projects/starobrnenska", "/projects/starobelska");
    return NextResponse.redirect(url);
  }
  if (pathname === "/projects/starobelska" || pathname.startsWith("/projects/starobelska/")) {
    const url = request.nextUrl.clone();
    url.pathname = `${pathname.replace(/\/$/, "")}/index.html`;
    return NextResponse.rewrite(url);
  }

  // Cesta z obezity redesign (public/projects/cestazobezity, static export from the cestazobezity project:
  // `npm run export:uitherapy` there, then copy out/ here)
  if (pathname === "/projects/cestazobezity" || pathname.startsWith("/projects/cestazobezity/")) {
    const url = request.nextUrl.clone();
    url.pathname = `${pathname.replace(/\/$/, "")}/index.html`;
    return NextResponse.rewrite(url);
  }

  // Sweet Dreams concept (public/projects/sweetdreams, static export from the sweetdreams-web project:
  // `npm run export:uitherapy` there, then copy out-uitherapy/ here)
  if (pathname === "/projects/sweetdreams" || pathname === "/projects/sweetdreams/") {
    const url = request.nextUrl.clone();
    url.pathname = "/projects/sweetdreams/index.html";
    return NextResponse.rewrite(url);
  }

  const pathnameLocale = locales.find(
    (locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`),
  );

  if (pathnameLocale === defaultLocale) {
    const url = request.nextUrl.clone();
    url.pathname =
      pathname.replace(new RegExp(`^/${defaultLocale}(?=/|$)`), "") || "/";
    return NextResponse.redirect(url);
  }

  // English public URL → internal /en/redesign route
  if (pathname === "/en/website-redesign") {
    const url = request.nextUrl.clone();
    url.pathname = "/en/redesign";
    return NextResponse.rewrite(url);
  }

  if (pathnameLocale) return;

  // Czech public URLs → internal /cs/articles routes
  if (pathname === "/clanky" || pathname.startsWith("/clanky/")) {
    const url = request.nextUrl.clone();
    url.pathname = pathname.replace(/^\/clanky/, `/${defaultLocale}/articles`);
    return NextResponse.rewrite(url);
  }

  // Czech public URL → internal /cs/projects route
  if (pathname === "/projekty") {
    const url = request.nextUrl.clone();
    url.pathname = `/${defaultLocale}/projects`;
    return NextResponse.rewrite(url);
  }

  // Czech public URL → internal /cs/redesign route
  if (pathname === "/redesign-webu") {
    const url = request.nextUrl.clone();
    url.pathname = `/${defaultLocale}/redesign`;
    return NextResponse.rewrite(url);
  }

  // Czech public URL → internal /cs/pricing route
  if (pathname === "/cenik") {
    const url = request.nextUrl.clone();
    url.pathname = `/${defaultLocale}/pricing`;
    return NextResponse.rewrite(url);
  }

  // Canonical Czech pricing path is /cenik
  if (pathname === "/pricing") {
    const url = request.nextUrl.clone();
    url.pathname = "/cenik";
    return NextResponse.redirect(url);
  }

  // Canonical Czech projects path is /projekty
  if (pathname === "/projects") {
    const url = request.nextUrl.clone();
    url.pathname = "/projekty";
    return NextResponse.redirect(url);
  }

  // Canonical Czech articles path is /clanky
  if (pathname === "/articles" || pathname.startsWith("/articles/")) {
    const url = request.nextUrl.clone();
    url.pathname = pathname.replace(/^\/articles/, "/clanky");
    return NextResponse.redirect(url);
  }

  const url = request.nextUrl.clone();
  url.pathname = `/${defaultLocale}${pathname === "/" ? "" : pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\..*).*)"],
};
