import addresses from 'config/api/addresses';
import mockData from 'config/api/mockData/stockDetails/overViewData1.json';
import handleRequest from 'config/api/requestHandler2';
import { convertToRealId } from 'helpers/utils/queryString';
import { Response, TOverView } from 'modules/Shared/Models';
import type { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<Response<TOverView>>
) {
  await handleRequest<TOverView>({
    req,
    res,
    apiInfo: {
      url: `${addresses.stockOverviewData}?isin=${convertToRealId(req?.query?.isin as string)}`,
    },
    mockData,
  });
}
