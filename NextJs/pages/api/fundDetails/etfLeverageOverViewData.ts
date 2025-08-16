import addresses from 'config/api/addresses';
import mockData from 'config/api/mockData/fundDetails/etfLeverageOverViewData.json';
import handleRequest from 'config/api/requestHandler2';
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
      url: `${addresses.fundDetailsEtfLeverageOverViewData}?nationalCode=${req.query.nationalCode}`,
    },
    mockData,
  });
}
