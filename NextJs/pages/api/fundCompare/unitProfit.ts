import addresses from 'config/api/addresses';
import mockData from 'config/api/mockData/fundCompare/profitSharing.json';
import handleRequest from 'config/api/requestHandler2';
import { convertArrayToQueryString } from 'helpers/utils/queryString';
import { Response } from 'modules/Shared/Models';
import type { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<
    Response<[number, number | null, number | null, number | null][]>
  >
) {
  await handleRequest<[number, number | null, number | null, number | null][]>({
    req,
    res,
    apiInfo: {
      url: `${addresses.fundCompareProfitSharing}?${convertArrayToQueryString(req.query.nationalCode, 'nationalCode')}`,
    },
    mockData,
  });
}
