import { GetServerSideProps } from 'next';

const FundLanding = () => null; // No UI needed because it always redirects

export default FundLanding;

export const getServerSideProps: GetServerSideProps = async () => {
  return {
    redirect: {
      destination: '/',
      permanent: true, // 301 redirect
    },
  };
};
