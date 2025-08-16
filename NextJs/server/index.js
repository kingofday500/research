const { createServer } = require('http');
const { parse } = require('url');
const next = require('next');
const dotenv = require('dotenv');
const path = require('path');
dotenv.config({
  path: path.resolve(__dirname, `../env/.env.build-stage`),
});
const dev = process.env.NODE_ENV === 'development';
const hostname = new URL(process.env.NEXT_PUBLIC_OUTER_NEXT_SERVER_URL)
  .hostname;
const nextPort = process.env.INNER_NEXT_SERVER_PORT;
const serverPort = process.env.PORT || 3000;
const dir = path.resolve(__dirname, '..');
const app = next({ dev, hostname, port: nextPort, quiet: true, dir });
const handler = app.getRequestHandler();
app.prepare().then(() => {
  const server = createServer(async (req, res) => {
    const parsedUrl = parse(req.url, true);
    const { pathname, query } = parsedUrl;
    const originalWriteHead = res.writeHead;
    res.writeHead = function (statusCode, headers) {
      if (headers) {
        delete headers['X-Middleware-Rewrite'];
      }
      res.removeHeader('X-Middleware-Rewrite');
      res.removeHeader('Server');
      res.removeHeader('X-Powered-By');
      originalWriteHead.apply(this, arguments);
    };
    if (
      pathname.startsWith('/fonts') ||
      pathname.startsWith('/img') ||
      pathname.startsWith('/static') ||
      pathname.startsWith('/widgets')
    ) {
      res.setHeader('Cache-Control', 'public,max-age=31536000,immutable');
    }
    if (pathname === '/a') {
      await app.render(req, res, '/a', query);
    } else if (pathname === '/b') {
      await app.render(req, res, '/b', query);
    } else {
      await handler(req, res, parsedUrl);
    }
  });
  server.setTimeout(10 * 1000);
  //====
  const httpServer = server
    .once('error', (err) => {
      console.error(err);
      process.exit(1);
    })
    .listen(serverPort, (err) => {
      if (err) throw err;
      console.log(`> Ready on http://${hostname}:${serverPort}`);
    });
});