import { mergeClass } from 'helpers/utils/string';
import context from 'modules/Fund/Compare/Context/CompareContext';
import CustomImage from 'modules/Shared/Components/CustomImage';
import ListItem from 'modules/Shared/Components/ListItem';
import ManageNameFund from 'modules/Shared/Components/ManageNameFund';
import useManegeAltImage from 'modules/Shared/Hooks/useManegeAltImage';
import { FundItem } from 'modules/Shared/Models/Fund';
import { useContext } from 'react';
import { Tag } from 'react-kod';

const CompareSearchResult = ({
  data,
  afterClick,
}: {
  data: FundItem[];
  afterClick: () => void;
}) => {
  const ctx = useContext(context);
  const manageAlt = useManegeAltImage('fund');

  const handleSelectFund = (item: FundItem) => {
    if (item.isComingSoon) return;
    if (
      !ctx?.fundsInfo.filter((c) => c.nationalCode === item.nationalCode).length
    )
      ctx?.addFund({
        ...item,
      });
    afterClick();
  };
  return (
    <ListItem
      className={mergeClass(
        'list',
        'vertical-scroll-bar compare-search-result'
      )}
      data={data}
      itemClassName={(item) => (item.isComingSoon ? 'noDrop' : '')}
      renderItem={(item, idx) => (
        <div className="rowWrapper" onClick={() => handleSelectFund(item)}>
          <CustomImage
            avatar
            width={24}
            height={24}
            alt={manageAlt(item.nickName, item.name)}
            src={item.icon}
            size="small"
          />
          <div className={`item-row ${item.isComingSoon ? 'disableText' : ''}`}>
            <ManageNameFund fundData={item} data-testid="fund-item-searched" />
            {item.isEtf && <Tag>ETF</Tag>}
          </div>
        </div>
      )}
    />
  );
};
export default CompareSearchResult;
