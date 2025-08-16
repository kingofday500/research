import { navigateToFundScreener } from 'config/routes';
import { GetServerSideProps } from 'next';

const FundFixedIncome = () => {
  return <></>;
};

export default FundFixedIncome;
export const getServerSideProps: GetServerSideProps = async (context) => {
  context.res.statusCode = 301;
  context.res.setHeader(
    'Location',
    navigateToFundScreener({
      filters: [
        {
          id: '4',
          value: JSON.stringify(['4']),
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
            value: JSON.stringify(['4']),
          },
        ],
      }),
      permanent: true,
    },
    props: {},
  };
};
