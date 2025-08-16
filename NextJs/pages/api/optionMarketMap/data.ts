import addresses from 'config/api/addresses';
import mockData from 'config/api/mockData/option/marketMap/data.json';
import handleRequest from 'config/api/requestHandler2';
import { Response } from 'modules/Shared/Models';
import { TDataItem } from 'modules/Option/MarketMap/Models';
import { NextApiRequest, NextApiResponse } from 'next';
export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<Response<TDataItem[]>>
) {
  res.setHeader(
    'Cache-Control',
    'public, s-maxage=60, stale-while-revalidate=120'
  );
  await handleRequest<TDataItem[]>({
    req,
    res,
    apiInfo: {
      url: addresses.optionMarketMapData,
    },
    mockData,
  });
}
