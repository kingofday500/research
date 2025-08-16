import isFeatureConfirmed, { featuresEnum } from 'config/isFeatureConfirmed';
import EffectsOnIndexTabCustomization from 'modules/widget/EffectsOnIndexTab/EffectsOnIndexTabCustomization';
import { GetServerSideProps } from 'next';

const EffectsOnIndexTabCustomizePage = () => {
  return <EffectsOnIndexTabCustomization />;
};

export default EffectsOnIndexTabCustomizePage;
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
