import addresses from 'config/api/addresses';
import mockData from 'config/api/mockData/fundDetails/etfLeverageBaseInfo.json';
import handleRequest from 'config/api/requestHandler2';
import { convertToRealId } from 'helpers/utils/queryString';
import { EtfLeverageBaseInfoResponse } from 'modules/Fund/Shared/Models';
import { Response } from 'modules/Shared/Models';
import type { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<Response<EtfLeverageBaseInfoResponse>>
) {
  await handleRequest<EtfLeverageBaseInfoResponse>({
    req,
    res,
    apiInfo: {
      url: `${addresses.fundDetailsEtfLeverageBaseInfo}?nationalCode=${convertToRealId(req.query?.nationalCode as string)}`,
    },
    mockData,
  });
}
