import addresses from 'config/api/addresses';
import mockData from 'config/api/mockData/landing/historicalCurrency.json';
import mockData2 from 'config/api/mockData/landing/historicalCurrency2.json';
import handleRequest from 'config/api/requestHandler2';
import { THistorical } from 'modules/Home2/Models';
import { Response } from 'modules/Shared/Models';
import type { NextApiRequest, NextApiResponse } from 'next';

let mockCallCounter = 0;

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<Response<THistorical>>
) {
  const current = mockCallCounter++;
  const finallyMock = current % 2 === 0 ? mockData : mockData2;

  await handleRequest<THistorical>({
    req,
    res,
    apiInfo: {
      url: encodeURI(
        `${addresses.historicalCurrency}?code=${req.query.code}&type=${req.query.type}`
      ),
    },
    mockData: finallyMock,
  });
}
