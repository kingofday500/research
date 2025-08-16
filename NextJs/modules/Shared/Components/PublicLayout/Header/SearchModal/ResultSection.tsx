import { navigateToIndustryDetails, navigateToNewsDetails, navigateToOptionDetails, navigateToStockDetails } from 'config/routes';
import { getInstrumentColor } from 'helpers/utils/color';
import { convertToPageUrl, mergeClass, shortText } from 'helpers/utils/string';
import ComingSoon from 'modules/Shared/Components/ComingSoon';
import ListItem from 'modules/Shared/Components/ListItem';
import ManageNameFund from 'modules/Shared/Components/ManageNameFund';
import LockedStatus from 'modules/Shared/Components/StatusLock';
import useManegeAltImage from 'modules/Shared/Hooks/useManegeAltImage';
import styles from 'public/styles/app/public-layout/header/search-modal.module.scss';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Spinner, Tag } from 'react-kod';
import CustomImage from '../../../CustomImage';
import TextEllipsis from '../../../TextEllipsis';

export type Data = {
  [x: string]: any;
  icon: string | null;
  nationalCode?: string;
  name?: string;
  nickName?: string;
  isEtf?: boolean;
  // fundType?: string
  additionalFundType?: string;
  id?: string;
  instrumentIsin?: string;
  companyName?: string;
  marketPositionColor?: string;
  symbol?: string | null;
  title?: string;
  isComingSoon?: boolean;
  pageUrl?: string;
  isOkToTrade?: boolean;
};

interface IResultSectionProps {
  data: Data[];
  loading: boolean;
  icon: JSX.Element;
  title: string;
  isComingSoon?: boolean;
  type: 'stock' | 'fund' | 'industry' | 'option' | 'newsAndAnalysis';
}

const ResultSection = ({
  data,
  loading,
  icon,
  title,
  isComingSoon,
  type,
}: IResultSectionProps) => {
  const [statusComingSoonModal, setOpenComingSoonModal] = useState(false);
  const { t } = useTranslation();
  const manageAltFund = useManegeAltImage('fund');
  const manageAltStock = useManegeAltImage('stock');
  const manageAltIndustry = useManegeAltImage('industry');

  const getImageAlt = (item: Data) => {
    let alt = '';
    switch (type) {
      case 'fund':
        alt = manageAltFund(item.nickName!, item.name!);
        break;
      case 'stock':
        alt = manageAltStock(item.symbol!);
        break;
      case 'industry':
        alt = manageAltIndustry(item.name!);
        break;
      case 'newsAndAnalysis':
        alt = t('newsImage');
        break;
    }
    return alt;
  };
  const getItemLink = (item: Data) => {
    let link = '#';
    switch (type) {
      case 'fund':
        link = convertToPageUrl(item.pageUrl as string) ?? '#';
        break;
      case 'stock':
        link = item.isin
          ? navigateToStockDetails({ isin: item.isin })
          : '#';
        break;
      case 'industry':
        link = item.isin
          ? navigateToIndustryDetails({ isin: item.isin })
          : '#';
        break;
      case 'option':
        link = item.isin
          ? navigateToOptionDetails({ isin: item.isin })
          : '#';
        break;
      case 'newsAndAnalysis':
        link = item.id ? navigateToNewsDetails({ id: item.id }) : '#';
        break;
    }
    window.open(link, '_self');
    // afterRedirect();
  };

  const toggleModalComingSoon = () => {
    setOpenComingSoonModal((prev) => !prev);
  };

  return (
    <div id="result-section">
      <div className={styles.head}>
        {title} {icon}
      </div>

      {loading ? (
        <div className={styles.resualtLoading}>
          <Spinner />
        </div>


      )   : isComingSoon?  <ComingSoon />:(
        <ListItem
          className={mergeClass(styles.list, 'vertical-scroll-bar')}
          data={data ?? []}
          renderItem={(item, idx) => {
            if (!data?.length && !loading && !isComingSoon) {
              return <div>{t('noRecords')}</div>;
            }

            const handleItemClick = () => {
              return item.isComingSoon
                ? toggleModalComingSoon()
                : getItemLink(item);
            };

            return (
              <div
                key={idx}
                className={styles.listItemWrapper}
                onClick={handleItemClick}
              >
                <div className={styles.listItem}>
                  <CustomImage
                    avatar
                    size="small"
                    src={item.icon}
                    width={24}
                    height={24}
                    alt={getImageAlt(item)}
                  />
                  <span className={styles['text']}>
                    {type === 'stock' && (
                      <>
                        <div className={styles.titleWrapper}>
                          <TextEllipsis
                            color={getInstrumentColor(item.marketPositionColor)}
                            children={item.symbol ?? ''}
                          />

                          <LockedStatus
                            isLock={
                              typeof item.isOkToTrade === 'boolean' &&
                              !item.isOkToTrade
                            }
                          />
                        </div>
                        <TextEllipsis
                          className={styles['company-name']}
                          children={item.companyName ?? ''}
                        />
                      </>
                    )}
                    {type === 'fund' && (
                      <div>
                        <ManageNameFund fundData={item} />

                        <LockedStatus
                          isLock={
                            typeof item.isOkToTrade === 'boolean' &&
                            !item.isOkToTrade
                          }
                        />
                      </div>
                    )}
                    {type === 'industry' && (
                      <>
                        <div className={styles.titleWrapper}>
                          <TextEllipsis
                            color={getInstrumentColor(item.marketPositionColor)}
                            children={item.name ?? ''}
                          />

                        </div>
                     
                      </>
                    )}
                    {type === 'option' && (
                      <>
                        <div className={styles.titleWrapper}>
                          <TextEllipsis
                            color={getInstrumentColor(item.marketPositionColor)}
                            children={item.name ?? ''}
                          />

                          {/* <LockedStatus
                            isLock={
                              typeof item.isOkToTrade === 'boolean' &&
                              !item.isOkToTrade
                            }
                          /> */}
                        </div>
                        <TextEllipsis
                          className={styles['company-name']}
                          children={item.company ?? ''}
                        />
                      </>
                    )}
                    {type === 'newsAndAnalysis' && shortText(item.title ?? '', 40)}
                  </span>
                  {type === 'fund' && item.isEtf ? (
                    <div>
                      <Tag>ETF</Tag>
                    </div>
                  ) : null}
                </div>
                <div className={styles.additional_fundType}>
                  {item.additionalFundType
                    ? `(${item.additionalFundType})`
                    : null}
                </div>
              </div>
            );
          }}
        />
      )}
      <ComingSoon
        modalMode
        statusOpen={statusComingSoonModal}
        handleClose={toggleModalComingSoon}
      />
    </div>
  );
};

export default ResultSection;
