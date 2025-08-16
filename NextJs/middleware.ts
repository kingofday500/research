import isFeatureConfirmed, { featuresEnum } from 'config/isFeatureConfirmed';
import type { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';
const botAgents = ['adsbot-google', 'googlebot'];
isFeatureConfirmed(featuresEnum.widget_Research);
const allowedDomains = [
  new URL(process.env.API_URL!).hostname,
  // 'media.khabaronline.ir',
  // 'media.fardayeeghtesad.com',
  // 'ava.agah.com',
  // "eghtesaad24.ir",
];
export function middleware(req: NextRequest) {
  // const nonce = Buffer.from(crypto.randomUUID()).toString('base64');
  const requestHeaders = new Headers(req.headers);
  // requestHeaders.set('x-nonce', nonce);
  const res = NextResponse.next({
    request: { headers: requestHeaders },
  });
  const cspHeader =
    (isFeatureConfirmed(featuresEnum.widget_Research)
      ? 'frame-ancestors *;'
      : "frame-ancestors 'self';") +
    "default-src 'self';" +
    "media-src 'self' https://goftino.agah.com " +
    'https://*.agah.com;' +
    'img-src * data: blob:;' +
    "style-src 'self' 'unsafe-inline' " +
    'https://*.agah.com ' +
    'https://goftino.agah.com;' +
    "font-src 'self' data: " +
    'https://*.agah.com ' +
    'https://goftino.agah.com;' +
    "frame-src 'self' blob: https://www.googletagmanager.com " +
    'https://*.yektanet.com ' +
    'https://*.yandex.ru ' +
    'https://*.yandex.com ' +
    'https://td.doubleclick.net;' +
    "connect-src 'self' blob: " +
    'https://*.sentry.io ' +
    'https://*.hotjar.io ' +
    'https://*.agah.com ' +
    'https://*.doubleclick.net ' +
    'https://*.clarity.ms ' +
    'https://*.google.com ' +
    'https://google.com ' +
    'https://*.google-analytics.com ' +
    'https://*.g.doubleclick.net ' +
    'wss://ws.hotjar.com ' +
    'wss://*.agah.com ' +
    'wss://goftino.agah.com ' +
    'https://goftino.agah.com ' +
    'https://*.yektanet.com ' +
    'https://*.yandex.ru ' +
    'https://*.yandex.com ' +
    'https://www.googleadservices.com ' +
    'https://*.googlesyndication.com ' +
    'https://oauth.agah.com/;' +
    "script-src 'self' blob: " +
    "'unsafe-eval' " +
    "'unsafe-inline' " +
    // `${process.env.NODE_ENV === 'development' ? "'unsafe-eval' " : ''} ` +
    // "'unsafe-inline' " +
    // "'strict-dynamic' " +
    // `'nonce-${nonce}' ` +
    // "strict-dynamic " +
    // "'sha256-Imv8rgvxn2GP4QJH/s+T5I8tEtsRwclyX3+LH36ke+U=' " +
    // "'sha256-pVP3wiRK6EgotPvbJ2R65xpjHaVawiUq7xpvmES7HRA=' " +
    // "'sha256-wJLdpr8x7Ctv7aInycfgEM1OkX2C2xeQq0B+k21WrbM=' " +
    // "'sha256-esxbAeUsjbLVEc4bwg6oALWVYfL6ppfGVufTYtLZhpY=' " +
    // "'sha256-9j6PYm7Hw5m8q2Pyw+2a/K2HynjipP4OSrNBYI85xEQ=' " +
    // "'sha256-r43TICbP060e6/xjuMwhvQEzzFI7pADHQrdH1bSeHnk=' " +
    // "'sha256-Wc3AdbpEEX+lLFKdZbNE6SZeehcnkv3N4Bt+gCD813s=' " +
    // host-based allowlist
    'https://*.hotjar.io ' +
    'https://*.agah.com ' +
    'https://*.hotjar.com ' +
    'https://*.formaloo.com ' +
    'https://*.google-analytics.com ' +
    'https://www.googletagmanager.com ' +
    'https://*.googlesyndication.com ' + // problem
    'https://*.yandex.ru ' +
    'https://*.yandex.com ' +
    'https://www.googleadservices.com ' +
    'https://doubleclick.net ' +
    'https://google.com ' +
    'https://goftino.agah.com ' +
    'https://googleadservices.com ' +
    'https://*.g.doubleclick.net ' +
    'https://*.yektanet.com ' +
    'https://www.clarity.ms;';

  res.headers.set('Content-Security-Policy', cspHeader);

  const userAgent = req.headers.get('user-agent') || '';
  const isBot = new RegExp(botAgents.join('|'), 'i').test(userAgent);

  res.headers.set('x-user-agent', isBot ? 'bot' : 'user');
  res.headers.delete('x-middleware-rewrite');
  const { pathname, searchParams, search } = new URL(req.url);
  const imageUrlParam = searchParams.get('url');
  if (pathname.startsWith('/_next/image') && imageUrlParam) {
    if (
      !imageUrlParam.startsWith('/img') &&
      !imageUrlParam.startsWith('/_next/static') &&
      !imageUrlParam.startsWith('/public')
    ) {
      try {
        const imageUrl = new URL(imageUrlParam);
        const domain = imageUrl.hostname;
        if (!allowedDomains.includes(domain)) {
          return NextResponse.rewrite(new URL('/404', req.url)); // or any error page
        }
      } catch (error) {
        return NextResponse.rewrite(new URL('/404', req.url)); // or any error page
      }
    } 
    // else if (imageUrlParam.startsWith('/public')) {
    //   const newParams = new URLSearchParams(searchParams);
    //   newParams.set('url', `${process.env.API_URL}${imageUrlParam}`);
    //   const newUrl = new URL(`/_next/image?${newParams.toString()}`, req.url);
    //   return NextResponse.rewrite(newUrl);
    // }
  }
  return res;
}
export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!api|_next/static|favicon.ico).*)',
  ],
};
