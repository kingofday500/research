import addresses from 'config/api/addresses';
import mockData from 'config/api/mockData/fundDetails/mutualLeverageBaseInfo.json';
import handleRequest from 'config/api/requestHandler2';
import { convertToRealId } from 'helpers/utils/queryString';
import { MutualLeverageBaseInfoResponse } from 'modules/Fund/Shared/Models';
import { Response } from 'modules/Shared/Models';
import type { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<Response<MutualLeverageBaseInfoResponse>>
) {
  await handleRequest<MutualLeverageBaseInfoResponse>({
    req,
    res,
    apiInfo: {
      url: `${addresses.fundDetailsMutualLeverageBaseInfo}?nationalCode=${convertToRealId(req.query?.nationalCode as string)}`,
    },
    mockData,
  });
}
