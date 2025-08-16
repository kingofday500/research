import { convertToPageUrl } from 'helpers/utils/string';
import { FundCompareBaseInfoItem, FundCompareBaseInfoItemByColor } from 'modules/Fund/Compare/Models';
import CustomImage from 'modules/Shared/Components/CustomImage';
import MinusCircleIcon from 'modules/Shared/Components/Icons/MinusCircleIcon';
import ManageNameFund from 'modules/Shared/Components/ManageNameFund';
import useManegeAltImage from 'modules/Shared/Hooks/useManegeAltImage';
import styles from 'public/styles/app/fund/compare/fund-compare-item.module.scss';
const FundCompareItem = ({
  data,
  itemKey,
  onRemove,
}: {
  data: FundCompareBaseInfoItemByColor;
  itemKey: number;
  isMinimized?: boolean;
  onRemove: (nc: string) => void;
}) => {
  const handleNavigate = () => {
    const target = '_self';
    window.open(convertToPageUrl(data.pageUrl), target);
  };
  const manageAlt = useManegeAltImage('fund');

  return (
    <div
      onClick={handleNavigate}
      className={`${styles.fund_item}`}
      key={itemKey}
      data-testid="fund-item"
    >
      <span
        className={styles.color_indicator}
        style={{ backgroundColor: data.color }}
      ></span>
      <CustomImage
        avatar
        src={data.icon}
        size="small"
        width={24}
        height={24}
        alt={manageAlt(data.nickName, data.name)}
      />
      {/* {!isMinimized ? (
                <> */}
      <div className={styles.info}>
        <span className={styles.name}>
          {/* <Tooltip
            title={`${data.name} ${data.symbol ? `(${data.symbol})` : ''}`}
          >
            {data.nickName} {data.symbol ? `(${data.symbol})` : ''}
          </Tooltip> */}
          <ManageNameFund fundData={data} data-testid="name-fund" />
        </span>
        <span className={styles.types}>
          {data.fundType} {data.isEtf ? '-ETF' : null}
        </span>
      </div>
      <span
        onClick={(e) => {
          e.stopPropagation();
          onRemove(data.nationalCode);
        }}
        data-testid="removed-item"
      >
        <MinusCircleIcon className={styles.remove_fund} size={15} />
      </span>
    </div>
  );
};

export default FundCompareItem;
