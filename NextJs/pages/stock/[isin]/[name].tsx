import Gone from 'modules/Gone';
import { GetServerSideProps } from 'next';

const SingleStock = () => {
  return <Gone />;
};
export default SingleStock;
export const getServerSideProps: GetServerSideProps = async (context) => {
  context.res.statusCode = 410;
  return {
    props: {},
  };
};
