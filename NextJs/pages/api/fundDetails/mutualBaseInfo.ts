import addresses from 'config/api/addresses';
import mockData from 'config/api/mockData/fundDetails/mutualBaseInfo.json';
import handleRequest from 'config/api/requestHandler2';
import { convertToRealId } from 'helpers/utils/queryString';
import { MutualBaseInfoResponse } from 'modules/Fund/Shared/Models';
import { Response } from 'modules/Shared/Models';
import type { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<Response<MutualBaseInfoResponse>>
) {
  await handleRequest<MutualBaseInfoResponse>({
    req,
    res,
    apiInfo: {
      url: `${addresses.fundDetailsMutualBaseInfo}?nationalCode=${convertToRealId(req.query.nationalCode as string)}`,
    },
    mockData,
  });
}
