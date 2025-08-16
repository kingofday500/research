import addresses from 'config/api/addresses';
import mockData from 'config/api/mockData/fund/best/fixedIncome.json';
import handleRequest from 'config/api/requestHandler2';
import {
  FixedIncomeItem,
  FundBestResponse,
} from 'modules/Fund/Best/Shared/models';
import { Response } from 'modules/Shared/Models';
import type { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<Response<FundBestResponse<FixedIncomeItem>>>
) {
  await handleRequest<FundBestResponse<FixedIncomeItem>>({
    req,
    res,
    apiInfo: {
      url: addresses.fundBestFixedIncome,
    },
    mockData,
  });
}
