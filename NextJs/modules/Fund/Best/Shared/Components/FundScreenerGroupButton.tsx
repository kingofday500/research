import { navigateTo } from 'config/routes';
import { Button } from 'react-kod';
import CustomLink from 'modules/Shared/Components/CustomLink';
import { FundScreener } from '../models';
import styles from 'public/styles/app/fund/best.module.scss';
import sharedContext from 'modules/Shared/Context';
import { useContext } from 'react';
const FundScreenerGroupButton = ({ data }: { data: FundScreener }) => {
  return (
    <div className={styles['fund-screener']}>
      <div>
        <p>{data.description}</p>
      </div>
      <div>
        <CustomLink
          href={navigateTo.fundScreener}
          target={'_self'}
        >
          <Button size="medium">{data.labelButton}</Button>
        </CustomLink>
      </div>
    </div>
  );
};

export default FundScreenerGroupButton;
