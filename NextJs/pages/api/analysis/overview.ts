// Next.js API route support: https://nextjs.org/docs/api-routes/introduction
import addresses from 'config/api/addresses';
import mockData from 'config/api/mockData/analysis/analysisOverview.json';
import handleRequest from 'config/api/requestHandler2';
import TAnalysisResponse from 'modules/Analysis/models';
import { Response } from 'modules/Shared/Models';
import type { NextApiRequest, NextApiResponse } from 'next';
export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<Response<TAnalysisResponse>>
) {
  await handleRequest<TAnalysisResponse>({
    req,
    res,
    apiInfo: {
      url: addresses.analysisOverview,
    },
    mockData,
  });
}
