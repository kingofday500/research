import addresses from 'config/api/addresses';
import mockData from 'config/api/mockData/fundCompare/cashflow.json';
import handleRequest from 'config/api/requestHandler2';
import { convertArrayToQueryString } from 'helpers/utils/queryString';
import { NetCashFlowResponse } from 'modules/Fund/Compare/Models';
import { Response } from 'modules/Shared/Models';
import type { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<Response<NetCashFlowResponse>>
) {
  await handleRequest<NetCashFlowResponse>({
    req,
    res,
    apiInfo: {
      url: `${addresses.fundCompareCashFlow}?${convertArrayToQueryString(req.query.nationalCode, 'nationalCode')}`,
    },
    mockData,
  });
}
