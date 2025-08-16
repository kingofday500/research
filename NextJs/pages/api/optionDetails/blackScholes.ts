import addresses from 'config/api/addresses';
import mockData from 'config/api/mockData/optionDetails/blackSholes.json';
import handleRequest from 'config/api/requestHandler2';
import { convertToRealId } from 'helpers/utils/queryString';
import { IBshTableData } from 'modules/Option/Details/Models';
import { Response } from 'modules/Shared/Models';
import { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<Response<IBshTableData>>
) {
  await handleRequest<IBshTableData>({
    req,
    res,
    apiInfo: {
      url: `${addresses.optionDetailsBlackScholes}?isin=${convertToRealId(req?.query?.isin as String)}`,
    },
    mockData,
  });
}
