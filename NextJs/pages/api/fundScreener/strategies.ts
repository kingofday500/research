import { apiAxios } from 'config/api';
import addresses from 'config/api/addresses';
import mockStrategies from 'config/api/mockData/fundScreener/strategies.json';
import handleRequest from 'config/api/requestHandler';
import StrategiesResponse from 'modules/Fund/Compare/Models';
import { Response } from 'modules/Shared/Models';
import type { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<Response<StrategiesResponse>>
) {
  await handleRequest<StrategiesResponse>(
    req,
    res,
    async () => await apiAxios.get(addresses.fundScreenerStrategies),
    mockStrategies
  );
}
