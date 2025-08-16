import config from 'config';
import addresses from 'config/api/addresses';
import { ssrFetcher } from 'config/api/ssrFetcher';
import { convertToPageUrl } from 'helpers/utils/string';
import { FundDetailsSitemapEntry } from 'modules/Shared/Models';
import { GetServerSideProps } from 'next';
let currentDate = new Date();
const REVALIDATE_IN_SECONDS = 60;
function generateSiteMap(items: FundDetailsSitemapEntry[], date: string) {
  return `<?xml version="1.0" encoding="UTF-8"?>
    <urlset xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xsi:schemaLocation="http://www.sitemaps.org/schemas/sitemap/0.9 http://www.sitemaps.org/schemas/sitemap/0.9/sitemap.xsd" xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
   ${items
     .map((x) => {
       const baseUrl = config.outerNextServerUrl;
       const url = convertToPageUrl(x.pageUrl);
       return `<url>
   <loc>${baseUrl}${url}</loc>
   <lastmod>${date}</lastmod>
   </url>`;
     })
     .join('')}
   </urlset>`;
}

function SiteMap() {}
export const getServerSideProps: GetServerSideProps = async ({ res }) => {
  res.setHeader('Content-Type', 'text/xml');
  const response = await ssrFetcher<FundDetailsSitemapEntry[]>({
    path: addresses.sitemapFund,
    options: {
      next: {
        revalidate: REVALIDATE_IN_SECONDS,
        tags: ['sitemap', 'fund', 'fund-sitemap'],
      },
    },
  });
  var newDate = new Date();
  if (newDate.getTime() - currentDate.getTime() > config.revalidateSitemap) {
    currentDate = newDate;
  }
  res.write(
    generateSiteMap(response.props.data ?? [], currentDate.toISOString())
  );
  res.end();
  return {
    props: {},
  };
};
export default SiteMap;
