import infoDescription from 'config/api/realData/tooltipInfo.json';
import { navigateToMarketInfo } from 'config/routes';
import { mergeClass, thousondSeparator } from 'helpers/utils/string';
import {
    IOverViewIndustryAdditonal,
    IRatioValues,
} from 'modules/MarketOverview/models';
import InfoIcon from 'modules/Shared/Components/Icons/InfoIcon';
import InfoTooltip from 'modules/Shared/Components/InfoTooltip';
import ManageNumber from 'modules/Shared/Components/ManageNumber';
import More from 'modules/Shared/Components/More';
import Table, { TableColumns } from 'modules/Shared/Components/Table';
import Title from 'modules/Shared/Components/Title';
import styles from 'public/styles/app/market-overview/financial-ratio-table.module.scss';
import { useMemo } from 'react';
import { Card, Col, Row, Tooltip } from 'react-kod';

const FinancialRatio = ({
  financialData,
}: {
  financialData: IOverViewIndustryAdditonal;
}) => {
  const handleRowClick = (params: any) => {
    const target = '_self';
    window.open(params.pageUrl, target);
  };

  const columns: TableColumns<IRatioValues>[] = useMemo(
    () => [
      {
        title: 'industry',
        key: 'key',
        render: (key: string, item: any) => <span>{item?.key!}</span>,
      },
      {
        title: (
          <Row gutter={4}>
            <Col>P/E ttm</Col>
            <Col>
              <InfoTooltip title={infoDescription.PE} />
            </Col>
          </Row>
        ),
        key: 'ptoE',
        render: (key: string, item: any) => (
          <>
            {item.ptoE > 0 ? (
              <span className="green">{thousondSeparator(item.ptoE!)}</span>
            ) : (
              <span className="red">
                {thousondSeparator(Math.abs(item.ptoE!))}
              </span>
            )}
          </>
        ),
      },
      {
        title: (
          <Row gutter={4}>
            <Col>P/S ttm</Col>
            <Col>
              <InfoTooltip title={infoDescription.PS} />
            </Col>
          </Row>
        ),
        key: 'ptoS',
        render: (key: string, item: any) => {
          return item.ptoS > 0 ? (
            <span className="green">{thousondSeparator(item.ptoS!)}</span>
          ) : (
            <span className="red">
              {thousondSeparator(Math.abs(item.ptoS!))}
            </span>
          );
        },
      },
      {
        title: 'P/B',
        key: 'ptoB',
        render: (key: string, item: any) =>
          item.ptoB > 0 ? (
            <span className="green">{thousondSeparator(item.ptoB!)}</span>
          ) : (
            <span className="red">
              {thousondSeparator(Math.abs(item.ptoB!))}
            </span>
          ),
      },

      {
        title: 'P/D',
        key: 'ptoD',
        render: (key: string, item: any) => (
          <>
            {item.ptoD > 0 ? (
              <span className="green">{thousondSeparator(item.ptoD!)}</span>
            ) : (
              <span className="red">
                {thousondSeparator(Math.abs(item.ptoD!))}
              </span>
            )}
          </>
        ),
      },
      {
        title: 'ROE',
        key: 'roe',
        render: (key: string, item: any) => (
          <ManageNumber
            type='number'
            value={item?.roe!}
            option={{
              suffix: '%',
            }}
          />
        ),
      },

      {
        title: 'ROA',
        key: 'roa',
        render: (key: string, item: any) => (
          <ManageNumber
            type='number'
            value={item?.roa!}
            option={{
              suffix: '%',
            }}
          />
        ),
      },
      {
        title: 'lastProfitSharingPercent',
        key: 'percentageOfLastProfit',
        render: (key: string, item: any) => (
          <ManageNumber
            type='number'
            value={item?.percentageOfLastProfit!}
            option={{
              suffix: '%'
            }}
          />
        ),
      },
      {
        title: 'profitMarginImpure',
        key: 'gpMargin',

        render: (key: string, item: any) => (
          <ManageNumber
            type='number'
            value={item?.gpMargin!}
            option={{
              suffix: '%',

            }}
          />
        ),
      },
      {
        title: 'profitMarginOperational',
        key: 'opMargin',
        render: (key: string, item: any) => (
          <ManageNumber
            type='number'
            value={item?.opMargin!}
            option={{
              suffix: '%',

            }}
          />
        ),
      },
      {
        title: 'pure',
        key: 'npMargin',

        render: (key: string, item: any) => (
          <ManageNumber
            type='number'
            value={item?.npMargin!}
            option={{
              suffix: '%',

            }}
          />
        ),
      },
    ],
    [financialData]
  );
  return (
    <div id="" className={styles.wrapper}>
      <div className={styles.header}>
        <div className={styles.tooltipWrapper}>
          <Title as="h2" children="financialRatio" />
          <Tooltip title={'test'}>
            <InfoIcon size={22} />
          </Tooltip>
        </div>

        <More
          className="only-desktop"
          href={navigateToMarketInfo({
            object: 'industry',
            category: 'effectsOnMarket',
            col: 'changePercentageRelativeToPreviousDay',
            sort: 'desc',
          })}
          target={'_self'}
        />
      </div>
      <Card
      // className={styles['coGroup_card']}>
      >
        <div
          className={mergeClass(styles.wrapper_table, 'vertical-scroll-bar')}
        >
          {financialData && (
            <Table
              columns={columns}
              data={financialData.lastRatioValues ?? []}
              anchorCell
              handleRowClick={handleRowClick}
              sortable
              initSort={{ key: 'lastPriceChangePercent', mode: 'desc' }}
              headerTextAlign="right"
              contentTextAlign="right"
            />
          )}
        </div>
      </Card>
    </div>
  );
};

export default FinancialRatio;
