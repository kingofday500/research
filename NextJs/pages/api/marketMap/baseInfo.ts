import addresses from 'config/api/addresses';
import mockData from 'config/api/mockData/marketMap/baseInfo.json';
import handleRequest from 'config/api/requestHandler2';
import { Response } from 'modules/Shared/Models';
import { MarketMapBaseInfo } from 'modules/Tools/MarketMap/model';
import { NextApiRequest, NextApiResponse } from 'next';
export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<Response<MarketMapBaseInfo>>
) {
  res.setHeader(
    'Cache-Control',
    'public, s-maxage=60, stale-while-revalidate=120'
  );
  await handleRequest<MarketMapBaseInfo>({
    req,
    res,
    apiInfo: {
      url: addresses.marketMapBaseInfo,
    },
    mockData,
  });
}
