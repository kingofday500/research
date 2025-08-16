// server.js
const express = require('express');
const next = require('next');
const { parse } = require('url');
const compression = require('compression');
const http = require('http');
const https = require('https');

const dev = false;

const app = next({ dev });
const handle = app.getRequestHandler();
const port = process.env.PORT;
//const hostname = process.env.hostname;

app.prepare().then(() => {
  const server = express();
  server.use(compression({ brotli: { enabled: true } }));
  server.all('/backend/:path(*)', (req, res) => {
    const targetBase = `${process.env.API_URL}/${req.params.path}`;
    const originalUrl = new URL(req.url, `http://${req.headers.host}`);
    const queryString = originalUrl.search || ''; 
    const targetUrl = new URL(targetBase + queryString);
    const lib = targetUrl.protocol === 'https:' ? https : http;

    const proxyReq = lib.request(
      {
        hostname: targetUrl.hostname,
        port: targetUrl.port || (targetUrl.protocol === 'https:' ? 443 : 80),
        path: targetUrl.pathname + targetUrl.search,
        method: req.method,
        headers: req.headers,
      },
      (proxyRes) => {
        res.writeHead(proxyRes.statusCode, proxyRes.headers);
        proxyRes.pipe(res, { end: true });
      }
    );

    req.pipe(proxyReq, { end: true });

    proxyReq.on('error', (err) => {
      console.error('Proxy error:', err);
      res.statusCode = 500;
      res.end('Proxy error');
    });
  });
  server.all('*', (req, res) => {
    const parsedUrl = parse(req.url, true);
    // if (parsedUrl.pathname.includes('/backend/')) {
    //   parsedUrl.pathname = parsedUrl.pathname.replace('/backend', '/api');
    //   return app.render(req, res, parsedUrl.pathname, parsedUrl.query);
    // }
    if (
      parsedUrl.pathname.includes('_next/image') &&
      parsedUrl.query?.url.startsWith('/public')
    ) {
      const originalUrl = decodeURIComponent(parsedUrl.query.url);
      parsedUrl.query.url = process.env.API_URL + originalUrl;
      return app.render(req, res, parsedUrl.pathname, parsedUrl.query);
    }
    return handle(req, res, parsedUrl);
  });

  server.listen(port, () => {
    console.log(`> Ready on http://localhost:${port}`);
  });
});
