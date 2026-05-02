import { clerkMiddleware, createRouteMatcher } from '@clerk/nextjs/server';
import { NextResponse } from 'next/server';

const isPublicRoute = createRouteMatcher([
  '/', 
  '/sign-in(.*)', 
  '/sign-up(.*)', 
  '/api/webhooks(.*)'
]);

const isSellerRoute = createRouteMatcher(['/seller(.*)']);
const isAdminRoute = createRouteMatcher(['/admin(.*)']);
const isDeliveryRoute = createRouteMatcher(['/delivery(.*)']);
const isShopRoute = createRouteMatcher(['/shop(.*)']);

export default clerkMiddleware(async (auth, req) => {
  if (!isPublicRoute(req)) {
    const authData = await auth();
    if (!authData.userId) {
      return authData.redirectToSignIn();
    }

    const role = (authData.sessionClaims?.metadata as { role?: string })?.role || 'customer';

    if (isAdminRoute(req) && role !== 'admin') {
      return NextResponse.redirect(new URL('/', req.url));
    }

    if (isSellerRoute(req) && role !== 'seller' && role !== 'admin') {
      return NextResponse.redirect(new URL('/', req.url));
    }

    if (isDeliveryRoute(req) && role !== 'delivery' && role !== 'admin') {
      return NextResponse.redirect(new URL('/', req.url));
    }
  }
});

export const config = {
  matcher: ['/((?!.*\\..*|_next).*)', '/', '/(api|trpc)(.*)'],
};
