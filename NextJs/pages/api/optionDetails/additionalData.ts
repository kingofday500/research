import addresses from 'config/api/addresses';
import { convertToRealId } from 'helpers/utils/queryString';
import { NextApiRequest, NextApiResponse } from 'next';
import { Response } from 'modules/Shared/Models';
import mockData from 'config/api/mockData/optionDetails/optionAdditional.json';
import handleRequest from 'config/api/requestHandler2';
import { IOptionAdditonalData } from 'modules/Option/Details/Models';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<Response<IOptionAdditonalData>>
) {
  await handleRequest<IOptionAdditonalData>({
    req,
    res,
    apiInfo: {
      url: `${addresses.optionDetailsAdditionalData}?isin=${convertToRealId(req?.query?.isin as String)}`,
    },
    mockData,
  });
}
