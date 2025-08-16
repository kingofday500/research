module.exports = {
  serverUrl: process.env.NEXT_PUBLIC_ELASTIC_APM_SERVER_URL,
  serviceName: 'research-frontEnd',
  enabled: true,
  metricsInterval: '30s',
  transactionSampleRate: 1.0,
  captureBody: 'errors',
  cloudProvider: 'none',
  spanStackTraceMinDuration: '5ms',
  apiKey: process.env.NEXT_PUBLIC_ELASTIC_APM_API_KEY,
  active: true,
};
