import { toPersianDate } from 'helpers/utils/date';
import { sortDesc } from 'helpers/utils/sort';
import { mergeClass } from 'helpers/utils/string';
import PieChartBySideBarLegend from 'modules/Shared/Components/Charts/PieChartBySideBarLegend';
import ManageNumber from 'modules/Shared/Components/ManageNumber';
import Table from 'modules/Shared/Components/Table';
import { IStockHolders } from 'modules/Stock/Details/Models';
import dynamic from 'next/dynamic';
import styles from 'public/styles/app/stock/details/share-holders.module.scss';
import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Col, Row } from 'react-kod';

const ShareHoldersModal = dynamic(() => import('./ShareHoldersModal'));

const Shareholders = ({ data }: { data: IStockHolders | undefined }) => {
  const { t } = useTranslation();
  const [toggleModal, setToggleModal] = useState<string | null>(null);
  const chartData = useMemo(() => {
    if (!data) return [];
    return data?.stockHolderList?.sort(sortDesc('count')).map((item) => ({
      key: item.name,
      value: item.percent,
      extraValue: item.count,
      code: item.code,
    }));
  }, [data]);
  const handleToggleModal = (code: string | null) => {
    setToggleModal(code);
  };
  const ownershipColumns = [
    {
      title: 'shareHolders',
      key: 'name',
      render: (key: string, item: any) => <span>{item.name}</span>,
    },
    {
      title: 'stock',
      key: 'count',
      render: (key: string, item: any) => (
        <ManageNumber
          type='bigNum'
          value={item.count}

        />
      ),
    },
    {
      title: 'change',
      key: 'changeAmount',
      render: (key: string, item: any) => (
        <div className="count-change">
          {item.changeAmount ? (
            item.changeAmount > 0 ? (
              <svg
                width="12"
                height="12"
                viewBox="0 0 12 12"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M8.5 5.5L6 3L3.5 5.5"
                  stroke={'var(--green)'}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M8.5 9L6 6.5L3.5 9"
                  stroke={'var(--green)'}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            ) : (
              <svg
                width="13"
                height="12"
                viewBox="0 0 13 12"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M4 6.5L6.5 9L9 6.5"
                  stroke={'var(--red)'}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M4 3L6.5 5.5L9 3"
                  stroke={'var(--red)'}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            )
          ) : null}
          <ManageNumber
            type='bigNum'
            value={item.changeAmount}

          />
        </div>
      ),
    },
  ];
  return (
    <div id="shareholders" className={styles['shareholders']}>
      <Row gutter={[20, 20]}>
        <Col className="xs-24 sm-24 lg-12">
          <PieChartBySideBarLegend
            onClick={(code) => handleToggleModal(code)}
            height="auto"
            hasLineThrough={false}
            hasCollapse
            title="topOnePercentShareholders"
            data={chartData!}
            id="shareholdersCompositionChart"
          />
        </Col>
        <Col className={mergeClass('xs-24 sm-24 lg-12', styles.wrapper_table)}>
          <h3 className={styles.title}>
            {t('ownershipChanges')}{' '}
            {data?.changeDate
              ? `(${toPersianDate(data?.changeDate ?? '')})`
              : null}
          </h3>
          <div
            className={mergeClass(
              styles['ownership-table-container'],
              'vertical-scroll-bar'
            )}
          >
            <Table
              handleRowClick={(item) => handleToggleModal(item?.code)}
              className={styles['ownership-table']}
              columns={ownershipColumns}
              data={data?.stockHolderChangeList?.sort(sortDesc('count')) ?? []}
            />
          </div>
        </Col>
      </Row>
      {toggleModal ? (
        <ShareHoldersModal
          setToggleModal={setToggleModal}
          toggleModal={toggleModal}
        />
      ) : null}
    </div>
  );
};

export default Shareholders;
