import addresses from 'config/api/addresses';
import mockData from 'config/api/mockData/fundCompare/screener.json';
import handleRequest from 'config/api/requestHandler2';
import { convertArrayToQueryString } from 'helpers/utils/queryString';
import StrategiesResponse from 'modules/Fund/Compare/Models';
import { Response } from 'modules/Shared/Models';
import type { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<Response<StrategiesResponse>>
) {
  await handleRequest<StrategiesResponse>({
    req,
    res,
    apiInfo: {
      url: `${addresses.fundCompareScreener}?${convertArrayToQueryString(req.query.nationalCode, 'nationalCode')}`,
    },
    mockData,
  });
}
