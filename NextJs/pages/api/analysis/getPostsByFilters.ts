// Next.js API route support: https://nextjs.org/docs/api-routes/introduction
import addresses from 'config/api/addresses';
import mockData from 'config/api/mockData/analysis/analysisPostsBySubCategory.json';
import mockData1 from 'config/api/mockData/analysis/analysisPostsBySubCategory1.json';
import mockData2 from 'config/api/mockData/analysis/analysisPostsBySubCategory2.json';
import mockData3 from 'config/api/mockData/analysis/analysisPostsBySubCategory3.json';
import mockData4 from 'config/api/mockData/analysis/analysisPostsBySubCategory4.json';
import handleRequest from 'config/api/requestHandler2';
import { convertToQueryString } from 'helpers/utils/queryString';
import { Response } from 'modules/Shared/Models';
import { TSubCategoriesResponse } from 'modules/Shared/Models/Posts';
import type { NextApiRequest, NextApiResponse } from 'next';
const DEFAULT_PAGESIZE = 9;
const DEFAULT_PAGE = 1;
const getRandomMockData = () => {
  const mockDataArray = [mockData, mockData1, mockData2, mockData3, mockData4];
  const randomIndex = Math.floor(Math.random() * mockDataArray.length);
  return mockDataArray[randomIndex];
};
export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<Response<TSubCategoriesResponse>>
) {
  let randomMockData;
  if (process.env.NODE_ENV !== 'production')
    randomMockData = getRandomMockData();
  await handleRequest<TSubCategoriesResponse>({
    req,
    res,
    apiInfo: {
      url: `${addresses.analysisPostsByFilters}${convertToQueryString(req.query)}&page=${
        req.query.page ?? DEFAULT_PAGE
      }&pageSize=${req.query.pageSize ?? DEFAULT_PAGESIZE}`,
    },
    mockData: randomMockData,
  });
}
