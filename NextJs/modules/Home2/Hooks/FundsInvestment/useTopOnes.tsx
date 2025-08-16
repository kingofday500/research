import { convertToPageUrl, thousondSeparator } from 'helpers/utils/string';
import { FundsTypeEnum, TFormattedFundsInvestment } from 'modules/Home2/Models';
import CustomImage from 'modules/Shared/Components/CustomImage';
import ManageNameFund from 'modules/Shared/Components/ManageNameFund';
import RedGreenText from 'modules/Shared/Components/RedGreenText';
import { TableColumns } from 'modules/Shared/Components/Table';
import TextEllipsis from 'modules/Shared/Components/TextEllipsis';
import useManegeAltImage from 'modules/Shared/Hooks/useManegeAltImage';
import { useRouter } from 'next/router';
import styles from 'public/styles/app/home2/funds-investment.module.scss';
import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Tag } from 'react-kod';
export const useTopOnes = (
  data: TFormattedFundsInvestment | null,
  isMobile?: boolean
) => {
  const { push } = useRouter();
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState<string>(
    Object.keys(data?.funds ?? {})[0]
  );
  const manageAlt = useManegeAltImage('fund');
  const columns = useMemo<TableColumns[]>(
    () => [
      {
        title: 'fundName',
        key: 'title',
        headClassName: `nowrap`,
        cellClassName: `nowrap ${styles.main_cell}`,
        isHeadNowrap: true,
        render: (key: string, item: any) => (
          <div className="have-icon">
            <div className="have-icon-wrapper">
              <div className="title">
                <ManageNameFund fundData={item} />
              </div>
              <CustomImage
                avatar
                src={item.icon}
                width={24}
                height={24}
                size="small"
                alt={manageAlt(item.nikeName, item.name)}
              />
            </div>
          </div>
        ),
      },
      {
        title: 'oneMonthEffort',
        key: 'month',
        headClassName: 'nowrap',
        cellClassName: 'nowrap',
        render: (key: string, item: any) => (
          <RedGreenText value={item.month}>
            {thousondSeparator(item.month, { suffix: '%' })}
          </RedGreenText>
        ),
      },
      ...(isMobile
        ? []
        : [
            {
              title: 'fundManager',
              key: 'manager',
              headClassName: 'manager-header nowrap',
              cellClassName: `nowrap ${styles.fund_manager}`,
              render: (key: string, item: any) => (
                <div className="rtl manager-column" title={item.manager}>
                  <TextEllipsis>{item.manager}</TextEllipsis>
                </div>
              ),
            },
          ]),
      {
        title: 'type',
        key: 'type',
        headClassName: 'nowrap',
        cellClassName: 'nowrap',
        render: (key: string, item: any) => (
          <>{item.isEtf ? <Tag>ETF</Tag> : t('mutual')}</>
        ),
      },
    ],
    []
  );
  const tabs = useMemo(
    () =>
      Object.keys(data?.funds ?? {}).map((key) => {
        let title = '';
        switch (key) {
          case FundsTypeEnum.stockType:
            title = t('stockType');
            break;
          case FundsTypeEnum.fixedIncome:
            title = t('fixedIncome');
            break;
          case FundsTypeEnum.commodity:
            title = t('commodity');
            break;
        }
        return {
          key,
          title,
          data: data?.funds ? data.funds[key as keyof typeof data.funds] : [],
        };
      }),
    [data?.funds]
  );
  const handleFilterNavigate = (type: string) => {
    switch (type) {
      case FundsTypeEnum.stockType:
        return {
          id: '4',
          value: JSON.stringify(['6']),
        };
      case FundsTypeEnum.fixedIncome:
        return {
          id: '4',
          value: JSON.stringify(['4']),
        };
      case FundsTypeEnum.commodity:
        return {
          id: '4',
          value: JSON.stringify(['5']),
        };

      default:
        return {
          id: '4',
          value: JSON.stringify(['6']),
        };
    }
  };
  const handleRowClick = (params: any) => {
    if (params.isComingSoon) {
    } else {
      const target = '_self';
      window.open(convertToPageUrl(params?.pageUrl), target);
    }
  };
  return {
    columns,
    activeTab,
    tabs,
    push,
    setActiveTab,
    handleRowClick,
    handleFilterNavigate,
  };
};
