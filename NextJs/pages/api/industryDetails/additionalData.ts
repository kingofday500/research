// Next.js API route support: https://nextjs.org/docs/api-routes/introduction
import addresses from 'config/api/addresses';
import mockData from 'config/api/mockData/industry/details/additionalData1.json';
import handleRequest from 'config/api/requestHandler2';
import { convertToRealId } from 'helpers/utils/queryString';
import { IndustryAdditionalData } from 'modules/Industry/Details/Models';
import { Response } from 'modules/Shared/Models';
import type { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<Response<IndustryAdditionalData>>
) {
  await handleRequest<IndustryAdditionalData>({
    req,
    res,
    apiInfo: {
      url: `${addresses.industryAdditionalData}?isin=${convertToRealId(req?.query?.isin as string)}`,
    },
    mockData,
  });
}
