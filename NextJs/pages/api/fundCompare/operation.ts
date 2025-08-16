import addresses from 'config/api/addresses';
import mockData from 'config/api/mockData/fundCompare/operation.json';
import handleRequest from 'config/api/requestHandler2';
import { convertArrayToQueryString } from 'helpers/utils/queryString';
import { FundCompareOperation } from 'modules/Fund/Compare/Models';
import { Response } from 'modules/Shared/Models';
import type { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<Response<FundCompareOperation[]>>
) {
  await handleRequest<FundCompareOperation[]>({
    req,
    res,
    apiInfo: {
      url: `${addresses.fundCompareOperation}?${convertArrayToQueryString(req.query.nationalCode, 'nationalCode')}${req.query.to ? `&to=${req.query.to}` : ''}`,
    },
    mockData,
  });
}
