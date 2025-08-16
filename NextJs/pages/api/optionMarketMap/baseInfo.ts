import addresses from 'config/api/addresses';
import handleRequest from 'config/api/requestHandler2';
import { Response } from 'modules/Shared/Models';
import { TBaseInfo } from 'modules/Option/MarketMap/Models';
import { NextApiRequest, NextApiResponse } from 'next';
import mockData from 'config/api/mockData/option/marketMap/baseInfo.json';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<Response<TBaseInfo>>
) {
  res.setHeader(
    'Cache-Control',
    'public, s-maxage=60, stale-while-revalidate=120'
  );
  await handleRequest<TBaseInfo>({
    req,
    res,
    apiInfo: {
      url: addresses.optionMarketMapBaseInfo,
    },
    mockData,
  });
}
