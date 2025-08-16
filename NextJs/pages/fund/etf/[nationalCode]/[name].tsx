import Gone from 'modules/Gone';
import { GetServerSideProps } from 'next';

const Etf = () => {
  return <Gone />;
};
export default Etf;
export const getServerSideProps: GetServerSideProps = async (context) => {
  context.res.statusCode = 410;
  return {
    props: {},
  };
};
