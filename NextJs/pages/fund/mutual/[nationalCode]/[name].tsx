import Gone from 'modules/Gone';
import { GetServerSideProps } from 'next';

const Mutual = () => {
  return <Gone />;
};
export default Mutual;
export const getServerSideProps: GetServerSideProps = async (context) => {
  context.res.statusCode = 410;
  return {
    props: {},
  };
};
