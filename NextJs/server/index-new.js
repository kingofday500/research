//const { createServer } = require('http');
const express = require('express');
const { parse } = require('url');
const next = require('next');
const dotenv = require('dotenv');
const path = require('path');
const socketHandler = require('./socket/index');
var timeout = require('connect-timeout');
dotenv.config({
  path: path.resolve(__dirname, `../env/.env.build-dv`),
});
const timeoutInSeconds = 10;
const dev = process.env.NODE_ENV === 'development';
const hostname = new URL(process.env.NEXT_PUBLIC_OUTER_NEXT_SERVER_URL)
  .hostname;
const nextPort = process.env.INNER_NEXT_SERVER_PORT;
const serverPort = process.env.PORT || 3000;
const dir = path.resolve(__dirname, '..');
const app = next({ dev, hostname, port: nextPort, quiet: true, dir });
const handler = app.getRequestHandler();
app.prepare().then(() => {
  const server = express();
  server.use(timeout(`${timeoutInSeconds}s`));
  server.use((req, res, next) => {
    res.removeHeader('X-Middleware-Rewrite');
    res.removeHeader('Server');
    res.removeHeader('X-Powered-By');
    next();
  });
  server.use(async (req, res, next) => {
    if (req.url.includes('//')) {
      const parsedUrl = parse('/404', true);
      await app.render(req, res, '/_error', parsedUrl.query);
      return;
    }
    next();
  });
  server.get('*', async (req, res) => {
    const parsedUrl = parse(req.url, true);
    const { pathname, query } = parsedUrl;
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
      return await handler(req, res, parsedUrl);
    }
  });
  const httpServer = server
    .once('error', (err) => {
      console.error(err);
      process.exit(1);
    })
    .listen(serverPort, (err) => {
      if (err) throw err;
      console.log(`> Ready on http://${hostname}:${serverPort}`);
    });
  if (process.env.NEXT_PUBLIC_FEATURE_SOCKET === 'true')
    socketHandler(httpServer);
  setInterval(() => {
    if (global.gc) {
      global.gc();
    }
  }, 60000);
});

