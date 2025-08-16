import isFeatureConfirmed, { featuresEnum } from 'config/isFeatureConfirmed';

const log = (params: any, ...optionalParams: any[]) => {
  if (isFeatureConfirmed(featuresEnum.log))
    console.log(params, ...optionalParams);
};

export default log;
