import addresses from 'config/api/addresses';
import mockData from 'config/api/mockData/fundDetails/netAssetValue.json';
import handleRequest from 'config/api/requestHandler2';
import { convertToRealId } from 'helpers/utils/queryString';
import { Response } from 'modules/Shared/Models';
import type { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<Response<[number, number][]>>
) {
  await handleRequest<[number, number][]>({
    req,
    res,
    apiInfo: {
      url: `${addresses.fundDetailsLeverageNormalInvestorsCountTrend}?nationalCode=${convertToRealId(req.query.nationalCode as string)}`,
    },
    mockData,
  });
}
