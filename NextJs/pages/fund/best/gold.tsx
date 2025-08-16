import { navigateToFundScreener } from 'config/routes';
import { GetServerSideProps } from 'next';

const FundGold = () => {
  return <></>;
};
export default FundGold;
export const getServerSideProps: GetServerSideProps = async (context) => {
  context.res.statusCode = 301;
  context.res.setHeader(
    'Location',
    navigateToFundScreener({
      filters: [
        {
          id: '4',
          value: JSON.stringify(['5']),
        },
      ],
    })
  );
  context.res.end();
  return {
    redirect: {
      destination: navigateToFundScreener({
        filters: [
          {
            id: '4',
            value: JSON.stringify(['5']),
          },
        ],
      }),
      permanent: true,
    },
    props: {},
  };
};
