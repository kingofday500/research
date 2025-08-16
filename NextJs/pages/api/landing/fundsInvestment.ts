import addresses from 'config/api/addresses';
import mockData from 'config/api/mockData/landing/fundInvestment2.json';
import handleRequest2 from 'config/api/requestHandler2';
import { TFundsInvestment } from 'modules/Home2/Models';
import { Response } from 'modules/Shared/Models';
import type { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<Response<TFundsInvestment>>
) {
  await handleRequest2<TFundsInvestment>({
    req,
    res,
    apiInfo: {
      url: addresses.landingFundsInvestment,
    },
    mockData: mockData,
    cache: {
      maxAge: 60,
      revalidate: 120,
    },
  });
}
