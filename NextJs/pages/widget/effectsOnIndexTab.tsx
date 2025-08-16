import isFeatureConfirmed, { featuresEnum } from 'config/isFeatureConfirmed';
import EffectsOnIndexTab from 'modules/widget/EffectsOnIndexTab/Index';
import { GetServerSideProps } from 'next';
import { ReactNode } from 'react';

const EffectsOnIndexTabPage = () => {
  return <EffectsOnIndexTab />;
};

export default EffectsOnIndexTabPage;

EffectsOnIndexTabPage.getLayout = function getLayout(page: ReactNode) {
  return <>{page}</>;
};

export const getServerSideProps: GetServerSideProps = async () => {
  if (!isFeatureConfirmed(featuresEnum.widget_Research)) {
    return {
      props: {
        statusCode: 404,
      },
      notFound: true,
    };
  }

  return {
    props: {},
  };
};
