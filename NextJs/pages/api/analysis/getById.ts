// Next.js API route support: https://nextjs.org/docs/api-routes/introduction
import addresses from 'config/api/addresses';
import mockData from 'config/api/mockData/analysis/analysisDetails.json';
import handleRequest from 'config/api/requestHandler2';
import { AnalysisDetailsResponse } from 'modules/Analysis/models';
import { Response } from 'modules/Shared/Models';
import type { NextApiRequest, NextApiResponse } from 'next';
export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<Response<AnalysisDetailsResponse>>
) {
  await handleRequest<AnalysisDetailsResponse>({
    req,
    res,
    apiInfo: {
      url: `${addresses.analysisDetails}?id=${req.query.id}`,
    },
    mockData,
  });
}
