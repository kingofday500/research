// Next.js API route support: https://nextjs.org/docs/api-routes/introduction
import addresses from 'config/api/addresses';
import mockData from 'config/api/mockData/industry/details/instruments.json';
import handleRequest from 'config/api/requestHandler2';
import { convertToRealId } from 'helpers/utils/queryString';
import { CoGroupsInstrument } from 'modules/Industry/Details/Models';
import { Response } from 'modules/Shared/Models';
import type { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<Response<CoGroupsInstrument>>
) {
  await handleRequest<CoGroupsInstrument>({
    req,
    res,
    apiInfo: {
      url: `${addresses.industryDetailsCoGroups}?isin=${convertToRealId(req?.query?.isin as string)}`,
    },
    mockData,
  });
}
