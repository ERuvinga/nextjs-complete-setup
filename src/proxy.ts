// Route mange Authentifiaction user session
import { cookiesKeyType } from '@/utils/constants/Types';
import { type NextRequest, NextResponse } from 'next/server';

export async function proxy(req: NextRequest) {
  const session = req.cookies.get(cookiesKeyType.TOKEN)?.value;

  const response = NextResponse.next();
  const url = req.nextUrl.clone();

  // for Dynamics Pages
  if (req.nextUrl.pathname.includes('/_next/static/chunks/app/')) {
    const decodedPathname = decodeURIComponent(url.pathname);

    if (url.pathname !== decodedPathname) {
      url.pathname = decodedPathname;
      return NextResponse.rewrite(url);
    }

    return NextResponse.next();
  }

  // if is Authentificated pages
  if (req.nextUrl.pathname.startsWith('/Demo')) {
    if (session) {
      // and user Authentifaicated
      return response;
    } else {
      // user dont't have active session
      return NextResponse.redirect(new URL('/Auth/SignIn', req.url)); // redirect to Login page
    }
  }

  // if is Login page
  else if (
    req.nextUrl.pathname == '/' ||
    req.nextUrl.pathname?.startsWith('/Auth')
  ) {
    if (session) {
      // and user Authetificated, redirect to dashBoard
      console.log('user with Session ');
      return NextResponse.redirect(new URL('/Demo/Home', req.url)); // if user have a session , go to DashBoard
    } else {
      return response;
    }
  }
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico, sitemap.xml, robots.txt (metadata files)
     */
    '/((?!api|_next/static|_next/image|images|fonts|favicon.ico|sitemap.xml|robots.txt|logo.svg).*)',
  ],
};
