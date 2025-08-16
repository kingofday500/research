import { convertToPageUrl } from 'helpers/utils/string';
import { AddSquare } from 'iconsax-react';
import AvatarGroup from 'modules/Shared/Components/AvatarGroup';
import useManegeAltImage from 'modules/Shared/Hooks/useManegeAltImage';
import styles from 'public/styles/app/fund/compare/list-funds-compare.module.scss';
import { SetStateAction } from 'react';
import { FundCompareBaseInfoItem } from '../../Models';

const ListFundsCompareMobile = ({
  fundsInfo,
  handleRemoveFund,
  setShowAddFundModal,
}: {
  setShowAddFundModal: (value: SetStateAction<boolean>) => void;
  fundsInfo: FundCompareBaseInfoItem[];
  handleRemoveFund: (nc?: string) => void;
}) => {
  const mangeAlt = useManegeAltImage('fund');

  return (
    <div
      className={styles.listFunds_compare_mobile_adaptive}
    >
      <AvatarGroup
        list={fundsInfo.map((x) => ({
          label: x.symbol ?? x.name,
          href: convertToPageUrl(x.pageUrl),
          src: x.icon ?? '',
          actionParam: x.nationalCode,
          alt: mangeAlt(x.nickName, x.name),
        }))}
        max={5}
        action={(nc) => handleRemoveFund(nc)}
        responsiveMode
        displayWhenEmpty
      />
      {fundsInfo.length < 5 ? (
        <div onClick={() => setShowAddFundModal(true)}>
          <AddSquare color={'var(--blue)'} />
          {/* <span className={styles.text_chooseFund}>{t('chooseFund')}</span> */}
        </div>
      ) : null}
    </div>
  );
};
export default ListFundsCompareMobile;
