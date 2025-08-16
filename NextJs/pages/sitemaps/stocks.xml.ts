import config from 'config';
import addresses from 'config/api/addresses';
import { ssrFetcher } from 'config/api/ssrFetcher';
import { navigateToStockDetails } from 'config/routes';
import { StockDetailsSitemapEntry } from 'modules/Shared/Models';
import { GetServerSideProps } from 'next';
let currentDate = new Date();
const REVALIDATE_IN_SECONDS = 60;
function generateSiteMap(items: StockDetailsSitemapEntry[], date: string) {
  return `<?xml version="1.0" encoding="UTF-8"?>
    <urlset xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xsi:schemaLocation="http://www.sitemaps.org/schemas/sitemap/0.9 http://www.sitemaps.org/schemas/sitemap/0.9/sitemap.xsd" xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
   ${items
     .filter((x) => !!x.isin)
     .map(
       (x) => `<url>
   <loc>${config.outerNextServerUrl}${navigateToStockDetails({ isin: x.isin ?? '', instrumentName: x.name })}</loc>
   <lastmod>${date}</lastmod>
   </url>`
     )
     .join('')}
   </urlset>`;
}

function SiteMap() {}
export const getServerSideProps: GetServerSideProps = async ({ res }) => {
  const newDate = new Date();
  if (newDate.getTime() - currentDate.getTime() > config.revalidateSitemap) {
    currentDate = newDate;
  }
  res.setHeader('Content-Type', 'text/xml');
  const response = await ssrFetcher<StockDetailsSitemapEntry[]>({
    path: addresses.sitemapFund,
    options: {
      next: {
        revalidate: REVALIDATE_IN_SECONDS,
        tags: ['sitemap', 'stock', 'stock-sitemap'],
      },
    },
  });
  // const result = await apiAxios.get<Response<StockDetailsSitemapEntry[]>>(
  //   addresses.sitemapStock,
  //   {
  //     headers: {
  //       Cookie: context.req.headers.cookie,
  //     },
  //   }
  // );
  res.write(
    generateSiteMap(response.props.data ?? [], currentDate.toISOString())
  );
  res.end();
  return {
    props: {},
  };
};
export default SiteMap;
