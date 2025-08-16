import addresses from 'config/api/addresses';
import mockData from 'config/api/mockData/fundCompare/topFiveIndustries.json';
import handleRequest from 'config/api/requestHandler2';
import { convertArrayToQueryString } from 'helpers/utils/queryString';
import { FundCompareTopFiveIndustries } from 'modules/Fund/Compare/Models';
import { Response } from 'modules/Shared/Models';
import type { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<Response<FundCompareTopFiveIndustries>>
) {
  await handleRequest<FundCompareTopFiveIndustries>({
    req,
    res,
    apiInfo: {
      url: `${addresses.fundCompareTopFiveIndustries}?${convertArrayToQueryString(req.query.nationalCode, 'nationalCode')}&to=${req.query.to}`,
    },
    mockData,
  });
}
