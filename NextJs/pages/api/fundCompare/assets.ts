import addresses from 'config/api/addresses';
import mockData from 'config/api/mockData/fundCompare/asset.json';
import handleRequest from 'config/api/requestHandler2';
import { convertArrayToQueryString } from 'helpers/utils/queryString';
import { FundCompareAsset } from 'modules/Fund/Compare/Models';
import { Response } from 'modules/Shared/Models';
import type { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<Response<FundCompareAsset[]>>
) {
  await handleRequest<FundCompareAsset[]>({
    req,
    res,
    apiInfo: {
      url: `${addresses.fundCompareAsset}?${convertArrayToQueryString(req.query.nationalCode, 'nationalCode')}${req.query.to ? `&to=${req.query.to}` : ''}`,
    },
    mockData,
  });
}
