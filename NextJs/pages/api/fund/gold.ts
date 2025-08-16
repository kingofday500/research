import addresses from 'config/api/addresses';
import mockData from 'config/api/mockData/fund/best/gold.json';
import handleRequest from 'config/api/requestHandler2';
import { FundBestResponse, GoldItem } from 'modules/Fund/Best/Shared/models';
import { Response } from 'modules/Shared/Models';
import type { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<Response<FundBestResponse<GoldItem>>>
) {
  await handleRequest<FundBestResponse<GoldItem>>({
    req,
    res,
    apiInfo: {
      url: addresses.fundBestGold,
    },
    mockData,
  });
}
