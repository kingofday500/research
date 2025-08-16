import config from 'config';
import routes from 'config/routes';
import { GetServerSideProps } from 'next';
var currentDate = new Date();

function generateSiteMap(date: string) {
  return `<?xml version="1.0" encoding="UTF-8"?> 
  <urlset xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xsi:schemaLocation="http://www.sitemaps.org/schemas/sitemap/0.9 http://www.sitemaps.org/schemas/sitemap/0.9/sitemap.xsd" xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
    <url> 
    <loc>${config.outerNextServerUrl}</loc>
    <lastmod>${date}</lastmod> 
    </url> 
    <url> 
    <loc>${config.outerNextServerUrl}/${routes.fundScreenerBeginner}</loc>
    <lastmod>${config.lastBuildDateTime}</lastmod> 
    </url>  
    <url> 
    <loc>${config.outerNextServerUrl}/${routes.fundScreener}</loc>
    <lastmod>${date}</lastmod> 
    </url>
    <url> 
    <loc>${config.outerNextServerUrl}/${routes.marketMap}</loc>
    <lastmod>${date}</lastmod> 
    </url>
    <url>
    <loc>${config.outerNextServerUrl}/${routes.marketOverview}</loc>
    <lastmod>${date}</lastmod> 
    </url>
    <url>
    <loc>${config.outerNextServerUrl}/${routes.marketInfo}</loc>
    <lastmod>${date}</lastmod> 
    </url>
    <url>
    <loc>${config.outerNextServerUrl}/${routes.technicalTools}</loc>
    <lastmod>${config.lastBuildDateTime}</lastmod> 
    </url>
    <url>
    <loc>${config.outerNextServerUrl}/${routes.fundScreenerLanding}</loc>
    <lastmod>${config.lastBuildDateTime}</lastmod> 
    </url>
    <url>
    <loc>${config.outerNextServerUrl}/${routes.releaseNote}</loc>
    <lastmod>${config.lastBuildDateTime}</lastmod>
    </url>
    </urlset>
    `;
}

function SiteMap() {}
export const getServerSideProps: GetServerSideProps = async (context) => {
  context.res.setHeader(
    'Cache-Control',
    'public, s-maxage=240, stale-while-revalidate=300'
  );
  var newDate = new Date();
  if (newDate.getTime() - currentDate.getTime() > config.revalidateSitemap) {
    currentDate = newDate;
  }
  context.res.setHeader('Content-Type', 'text/xml');
  context.res.write(generateSiteMap(currentDate.toISOString()));
  context.res.end();
  return {
    props: {},
  };
};
export default SiteMap;
