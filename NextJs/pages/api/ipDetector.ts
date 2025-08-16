import geoip from 'geoip-lite';
import { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (process.env.NEXT_PUBLIC_USE_MOCK_FOR_ALL_APIS === 'true') {
    // const mock = (Math.random() * 20) / 2 > 5;
    res.status(200).json({
      errorMessage: '',
      isSuccess: true,
      statusCode: 200,
      data: { internalUser: false, ipUser: '5.160.72.50' },
    });
    return;
  } else {
    const xForwardedFor = req.headers['x-forwarded-for'];
    const ipWithPort = Array.isArray(xForwardedFor)
      ? xForwardedFor[0]
      : xForwardedFor?.split(',')[0] || req.socket?.remoteAddress;

    const ip = ipWithPort?.split(':')[0];
    let internalUser = false;
    if (ip) {
      const geo = geoip.lookup(ip);
      internalUser = geo?.country === 'IR';
    }
    res.status(200).json({
      errorMessage: '',
      isSuccess: true,
      statusCode: 200,
      data: { internalUser, ipUser: ip },
    });
  }
}
