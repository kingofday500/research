import { navigateTo } from 'config/routes';
import { GetServerSideProps } from 'next';

const Advance = () => {
  return <div></div>;
};
export default Advance;
export const getServerSideProps: GetServerSideProps = async (context) => {
  context.res.statusCode = 301;
  context.res.setHeader('Location', navigateTo.fundScreenerLanding);
  context.res.end();
  return {
    redirect: {
      permanent: true,
      destination: navigateTo.fundScreenerLanding,
    },
    props: {},
  };
};
