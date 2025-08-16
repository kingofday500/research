import config from 'config';
import { GetServerSideProps } from 'next';

export default function SilentLogin() {
  return null;
}
export const getServerSideProps: GetServerSideProps = async () => {
  const target = `${config.authApiAddressPrefix}/signin-oidc`;

  return {
    redirect: {
      destination: target,
      permanent: false, // temporary redirect
    },
  };
};
