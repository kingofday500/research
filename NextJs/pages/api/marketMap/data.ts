import addresses from 'config/api/addresses';
import mockData from 'config/api/mockData/marketMap/data.json';
import handleRequest from 'config/api/requestHandler2';
import { Response } from 'modules/Shared/Models';
import { DataItem } from 'modules/Tools/MarketMap/model';
import { NextApiRequest, NextApiResponse } from 'next';
export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<Response<DataItem[]>>
) {
  res.setHeader(
    'Cache-Control',
    'public, s-maxage=60, stale-while-revalidate=120'
  );
  await handleRequest<DataItem[]>({
    req,
    res,
    apiInfo: {
      url: addresses.marketMapData,
    },
    mockData,
  });
}
