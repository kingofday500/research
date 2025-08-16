import config from 'config';
import type { NextApiRequest, NextApiResponse } from 'next';
const SUCCESS_STATUS = 200;
export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<unknown>
) {
  res.status(SUCCESS_STATUS).json(`pong:${config.outerNextServerUrl}`);
  res.end();
}
