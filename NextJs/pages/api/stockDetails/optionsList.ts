import addresses from 'config/api/addresses';
import mockData from 'config/api/mockData/stockDetails/optionDueDate.json';
import handleRequest from 'config/api/requestHandler2';
import { convertToRealId } from 'helpers/utils/queryString';
import { Response } from 'modules/Shared/Models';
import { IOptionsDueDateResponse } from 'modules/Stock/Details/Models/OptionDueDate';
import { NextApiRequest, NextApiResponse } from 'next';
export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<Response<IOptionsDueDateResponse>>
) {
  await handleRequest<IOptionsDueDateResponse>({
    req,
    res,
    apiInfo: {
      url: `${addresses.stockDetailsOptionDueDate}?isin=${convertToRealId(req?.query?.isin as String)}&endDate=${req.query.from}`,
    },
    mockData,
  });
}
