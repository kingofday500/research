import config from 'config';
import { GetServerSideProps } from 'next';
var date = new Date();

function generateSiteMap(dt: string) {
  return `<?xml version="1.0" encoding="UTF-8"?>
    <sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
    <sitemap>
    <loc>${config.outerNextServerUrl}/sitemaps/pages.xml</loc>
    <lastmod>${dt}</lastmod>
    </sitemap> 
    <sitemap>
    <loc>${config.outerNextServerUrl}/sitemaps/funds.xml</loc>
    <lastmod>${dt}</lastmod>
    </sitemap>
    <sitemap>
    <loc>${config.outerNextServerUrl}/sitemaps/stocks.xml</loc>
    <lastmod>${dt}</lastmod>
    </sitemap>
    </sitemapindex>`;
}

function SiteMap() {}
export const getServerSideProps: GetServerSideProps = async (context) => {
  context.res.setHeader(
    'Cache-Control',
    'public, s-maxage=240, stale-while-revalidate=300'
  );
  var newDate = new Date();
  if (newDate.getTime() - date.getTime() > config.revalidateSitemap) {
    date = newDate;
  }
  context.res.setHeader('Content-Type', 'text/xml');
  context.res.write(generateSiteMap(date.toISOString()));
  context.res.end();
  return {
    props: {},
  };
};
export default SiteMap;
