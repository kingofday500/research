import addresses from 'config/api/addresses';
import mockData from 'config/api/mockData/fundCompare/baseInfo.json';
import handleRequest from 'config/api/requestHandler2';
import { convertArrayToQueryString } from 'helpers/utils/queryString';
import { FundCompareBaseInfoItem } from 'modules/Fund/Compare/Models';
import { Response } from 'modules/Shared/Models';
import type { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<Response<FundCompareBaseInfoItem>>
) {
  const query = !req.query.nationalCode
    ? `${addresses.fundCompareBaseInfo}?nationalCode=}`
    : `${addresses.fundCompareBaseInfo}?${convertArrayToQueryString(req.query.nationalCode, 'nationalCode')}`;
  await handleRequest<FundCompareBaseInfoItem>({
    req,
    res,
    apiInfo: {
      url: query,
    },
    mockData,
  });
}
