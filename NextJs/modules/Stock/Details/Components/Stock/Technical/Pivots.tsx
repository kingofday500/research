import { mergeClass, thousondSeparator } from 'helpers/utils/string';
import Table from 'modules/Shared/Components/Table';
import useTabsChangeQS from 'modules/Shared/Hooks/useTabsChangeQS';
import { PivotItem } from 'modules/Stock/Details/Models';
import styles from 'public/styles/app/shared/technical.module.scss';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Col, Row, Spinner, TabButtons } from 'react-kod';
const Pivots = ({
  loading,
  lastMonth,
  lastSeason,
  lastYear,
}: {
  loading: boolean;
  lastMonth?: PivotItem[] | null;
  lastSeason?: PivotItem[] | null;
  lastYear?: PivotItem[] | null;
}) => {
  const { t } = useTranslation();
  const [data, setData] = useState<PivotItem[] | null>();

  const { activeTab, onTabChange } = useTabsChangeQS('pivot', 'lastMonth');
  const pivotsColumns = [
    {
      title: 'model',
      key: 'model',
      headClassName: 'text-right',
    },
    {
      title: `${t('classic')} (Classic)`,
      key: 'classic',
      headClassName: 'text-right',
      render: (key: string, item: any) => thousondSeparator(item.classic),
    },
    {
      title: `${t('fibonacci')} (Fibonacci)`,
      key: 'fibonacci',
      headClassName: 'text-right',
      render: (key: string, item: any) => thousondSeparator(item.fibonacci),
    },
    {
      title: `${t('woodie')} (Woodie)`,
      key: 'woodie',
      headClassName: 'text-right',
      render: (key: string, item: any) => thousondSeparator(item.woodie),
    },
    {
      title: `${t('camarilla')} (Camarilla)`,
      key: 'camarilla',
      headClassName: 'text-right',
      render: (key: string, item: any) => thousondSeparator(item.camarilla),
    },
    {
      title: `${t('dimar')} (DM)`,
      key: 'dm',
      headClassName: 'text-right',
      render: (key: string, item: any) => thousondSeparator(item.dm),
    },
  ];
  const handleChangeTab = (key: string) => {
    switch (key) {
      case 'lastMonth':
        setData(lastMonth);
        onTabChange('lastMonth');
        break;
      case 'lastSeason':
        setData(lastSeason);
        onTabChange('lastSeason');
        break;
      case 'lastYear':
        setData(lastYear);
        onTabChange('lastYear');
        break;
    }
  };
  useEffect(() => {
    switch (activeTab) {
      case 'lastSeason':
        setData(lastSeason);
        break;
      case 'lastYear':
        setData(lastYear);
        break;
      default:
        setData(lastMonth);
        break;
    }
  }, [lastMonth, lastSeason, lastYear]);
  return (
    <Row gutter={[0, 30]} id="pivots">
      <Col className={mergeClass(styles.title, 'xs-24 sm-24')}>
        {t('pivots')} (Pivots)
        {/* <InfoTooltip title="لورم ایپسوم" /> */}
      </Col>
      <Col className="xs-24 sm-24">
        <Col
          className={mergeClass('xs-24 sm-24', styles.adaptive)}
        >
          <TabButtons
            activeKey={activeTab ?? 'lastMonth'}
            onChange={(k) => handleChangeTab(k)}
            tabs={[
              {
                key: 'lastMonth',
                text: t('lastMonth'),
              },
              {
                key: 'lastSeason',
                text: t('lastSeason'),
              },
              {
                key: 'lastYear',
                text: t('lastYear'),
              },
            ]}
          />
        </Col>
        {loading ? (
          <Spinner />
        ) : (
          <div className="horizontal-scroll-bar">
            <Table
              columns={pivotsColumns}
              data={data ?? []}
              contentTextAlign="right"
            />
          </div>
        )}
      </Col>
    </Row>
  );
};

export default Pivots;
