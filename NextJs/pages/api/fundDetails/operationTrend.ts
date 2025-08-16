import addresses from 'config/api/addresses';
import mockData from 'config/api/mockData/fundDetails/operationTrend.json';
import handleRequest from 'config/api/requestHandler2';
import { convertToRealId } from 'helpers/utils/queryString';
import { OperationTrend } from 'modules/Fund/Shared/Models';
import { Response } from 'modules/Shared/Models';
import type { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<Response<OperationTrend>>
) {
  await handleRequest<OperationTrend>({
    req,
    res,
    apiInfo: {
      url: `${addresses.fundDetailsOperationTrend}?nationalCode=${convertToRealId(req.query.nationalCode as string)}&dateTime=${req.query.dateTime}`,
    },
    mockData,
  });
}
