import addresses from 'config/api/addresses';
import mockData from 'config/api/mockData/option/search.json';
import handleRequest from 'config/api/requestHandler2';
import { Response } from 'modules/Shared/Models';
import { OptionItem } from 'modules/Shared/Models/option';
import type { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<Response<OptionItem[]>>
) {
  await handleRequest<OptionItem[]>({
    req,
    res,
    apiInfo: {
      url: addresses.optionSearch,
    },
    mockData,
  });
}
