/* eslint-disable no-magic-numbers */

import addresses from 'config/api/addresses';
import mockData1 from 'config/api/mockData/tradingView/history/1.json';
import mockData2 from 'config/api/mockData/tradingView/history/2.json';
import mockData3 from 'config/api/mockData/tradingView/history/3.json';
import mockData4 from 'config/api/mockData/tradingView/history/4.json';
import mockData5 from 'config/api/mockData/tradingView/history/5.json';
import mockData6 from 'config/api/mockData/tradingView/history/6.json';
import handleRequest from 'config/api/requestHandler2';
import { convertToQueryString } from 'helpers/utils/queryString';
import type { NextApiRequest, NextApiResponse } from 'next';
let counter = 7;
export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<{ [key: string]: unknown }>
) {
  let mockData: { [key: string]: unknown } = mockData6;
  if (process.env.NODE_ENV !== 'production') {
    switch (counter % 6) {
      case 1:
        mockData = mockData1;
        break;
      case 2:
        mockData = mockData2;
        break;
      case 3:
        mockData = mockData3;
        break;
      case 4:
        mockData = mockData4;
        break;
      case 5:
        mockData = mockData5;
        break;
      default:
        mockData = mockData6;
        break;
    }
    counter++;
  }
  await handleRequest<{ [key: string]: unknown }>({
    req,
    res,
    apiInfo: {
      url: `${addresses.tradingviewHistory}${convertToQueryString(req.query)}`,
    },
    mockData,
  });
}
