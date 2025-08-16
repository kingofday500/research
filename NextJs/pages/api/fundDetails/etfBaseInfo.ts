import addresses from 'config/api/addresses';
import mockData from 'config/api/mockData/fundDetails/etfBaseInfo.json';
import handleRequest from 'config/api/requestHandler2';
import { convertToRealId } from 'helpers/utils/queryString';
import { EtfBaseInfoResponse } from 'modules/Fund/Shared/Models';
import { Response } from 'modules/Shared/Models';
import type { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<Response<EtfBaseInfoResponse>>
) {
  await handleRequest<EtfBaseInfoResponse>({
    req,
    res,
    apiInfo: {
      url: `${addresses.fundDetailsEtfBaseInfo}?nationalCode=${convertToRealId(req.query.nationalCode as string)}`,
    },
    mockData,
  });
}
