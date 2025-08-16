import infoDescription from 'config/api/realData/tooltipInfo.json';
import { navigateToStockDetails } from 'config/routes';
import { getInstrumentColor } from 'helpers/utils/color';
import CustomImage from 'modules/Shared/Components/CustomImage';
import CustomLink from 'modules/Shared/Components/CustomLink';
import ManageNumber from 'modules/Shared/Components/ManageNumber';
import VirtualizedTable, {
    calcResponsiveWidth,
    IMinimalVirtualizedTableColumn,
} from 'modules/Shared/Components/VirtualizedTable';
import useManegeAltImage from 'modules/Shared/Hooks/useManegeAltImage';
import { WebSocketEvents } from 'modules/Shared/Models/WebSocket';
import styles from 'public/styles/app/shared/co-group-table.module.scss';
import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { Col, Row, Tooltip } from 'react-kod';
import { TableCellProps } from 'react-virtualized';
import LivePercentPriceProgressbar from './Cells/LivePercentPriceProgressbar';
import MiniAreaChart from './Charts/MiniAreaChart';
import InfoIcon from './Icons/InfoIcon';
import LiveDataValue from './LiveDataValue';
import LockedStatus from './StatusLock';

const totalMinWidth = 820;
const totalColumns = 7;
const CoGroupTable = ({ data, loading }: { data: any; loading: any }) => {
  const { t } = useTranslation();
  const manageAltStock = useManegeAltImage('stock');

  const columns: IMinimalVirtualizedTableColumn[] = useMemo(
    () => [
      {
        field: 'symbol',
        label: t('symbol'),
        minWidth: 100,
        sortable: true,
        // width: (parentWidth: number) => parentWidth * 0.15,
        width: (parentWidth) =>
          calcResponsiveWidth(
            parentWidth,
            100,
            0.1,
            totalMinWidth,
            totalColumns
          ),
        cellRenderer: ({ dataKey, rowData }: TableCellProps) => (
          <span className="have-icon">
            <CustomLink
              href={navigateToStockDetails({
                isin: rowData.instrumentIsin,
                instrumentName: rowData.symbol,
              })}
              target={'_self'}
              className="coGroup-profile_column"
            >
              <LockedStatus
                isLock={
                  typeof rowData?.isOpen === 'boolean' && !rowData?.isOpen
                }
              />
              <span
                style={{
                  color: getInstrumentColor(rowData.marketPositionColor),
                }}
              >
                {rowData.symbol}
              </span>
              <CustomImage
                avatar
                alt={manageAltStock(rowData.symbol)}
                width={24}
                avatarCharacter={rowData.symbol}
                height={24}
                src={rowData.icon}
              />
            </CustomLink>
          </span>
        ),
      },
      {
        field: 'lastPriceChangePercent',
        label: `${t('lastPrice')} ${t('and')} ${t('percent')}`,
        sortable: true,
        minWidth: 230,
        width: (parentWidth) =>
          calcResponsiveWidth(
            parentWidth,
            120,
            0.11,
            totalMinWidth,
            totalColumns
          ),
        cellRenderer: ({ dataKey, rowData }: TableCellProps) => (
          <div style={{ width: '90%' }}>
            <LivePercentPriceProgressbar
              value={rowData.lastPrice}
              percent={rowData.lastPriceChangePercent}
              higherRange={rowData.highThresholdPercent ?? 100}
              lowerRange={rowData.lowThresholdPercent}
              valuePushInfo={{
                id: rowData.instrumentIsin,
                event: WebSocketEvents.stockLastPrice,
                prop: 'lastPrice',
              }}
              percentPushInfo={{
                event: WebSocketEvents.stockLastPrice,
                id: rowData.instrumentIsin,
                prop: 'lastPriceChangePercent',
              }}
              data-col-name={dataKey}
            />
          </div>
        ),
      },
      {
        field: 'closingPriceTodayChangePercent',
        label: `${t('finalPrice')} ${t('and')} ${t('percent')}`,
        sortable: true,
        minWidth: 230,
        width: (parentWidth) =>
          calcResponsiveWidth(
            parentWidth,
            100,
            0.11,
            totalMinWidth,
            totalColumns
          ),
        cellRenderer: ({ dataKey, rowData }: TableCellProps) => (
          <div>
            <LiveDataValue
            type='simple'
              event={WebSocketEvents.stockClosePrice}
              id={rowData.instrumentIsin}
              prop="closePrice"
              value={rowData.closingPriceToday}
            />
            <LiveDataValue
              type="percent"
              event={WebSocketEvents.stockClosePrice}
              id={rowData.instrumentIsin}
              prop="closePriceChangePercent"
              value={rowData.closingPriceTodayChangePercent}
              options={{ prefix: '(', suffix: '%)' }}
            />
          </div>
        ),
      },
      {
        field: 'tradeQuantity',
        label: t('tradesVolume'),
        sortable: true,
        minWidth: 100,
        width: (parentWidth) =>
          calcResponsiveWidth(
            parentWidth,
            100,
            0.13,
            totalMinWidth,
            totalColumns
          ),
        cellRenderer: ({ dataKey, rowData }: TableCellProps) => (
          <Row gutter={10}>
            <Col>
              <LiveDataValue
                key={rowData.instrumentIsin}
                type="bigNum"
                event={WebSocketEvents.stockClosePrice}
                id={rowData.instrumentIsin}
                prop="tradesQuantity"
                value={rowData[dataKey]}
                options={{
                  hasShadowOnChange: false,

                }}
              />
            </Col>
            <Col>
              {rowData?.isSuspiciousValue ? (
                <span className="red">{t('suspicious')}</span>
              ) : null}
            </Col>
          </Row>
        ),
      },
      {
        field: 'tradeCapital',
        label: t('tradesValue'),
        sortable: true,
        minWidth: 100,
        width: (parentWidth) =>
          calcResponsiveWidth(
            parentWidth,
            100,
            0.13,
            totalMinWidth,
            totalColumns
          ),
        cellRenderer: ({ dataKey, rowData }: TableCellProps) => (
          <LiveDataValue
            key={rowData.instrumentIsin}
            type="bigNum"
            event={WebSocketEvents.stockClosePrice}
            id={rowData.instrumentIsin}
            prop="totalTradeValue"
            value={rowData[dataKey]}
            options={{
              hasShadowOnChange: false,
            }}
          />
        ),
      },
      {
        field: 'maximumCashFlow',
        label: (
          <div>
            {t('realInFlowAndOutFlowNet')}
            <Tooltip title={infoDescription.largestInflowAndOutflowCash}>
              <InfoIcon size={14} />
            </Tooltip>
          </div>
        ),
        sortable: true,
        minWidth: 150,
        width: (parentWidth) =>
          calcResponsiveWidth(
            parentWidth,
            150,
            0.22,
            totalMinWidth,
            totalColumns
          ),
        cellRenderer: ({ dataKey, rowData }: TableCellProps) => (
          <ManageNumber
            type='bigNum'
            tooltipPrefix={t("baseCurrency")}
            value={rowData.maximumCashFlow}
          />
        ),
      },
      {
        field: 'todayLastPrice',
        label: t('dailyStockChart'),
        sortable: true,
        minWidth: 100,
        // className: 'center nowrap',
        width: (parentWidth) =>
          calcResponsiveWidth(
            parentWidth,
            100,
            0.1,
            totalMinWidth,
            totalColumns
          ),
        cellRenderer: ({ dataKey, rowData }: TableCellProps) => (
          <MiniAreaChart
            key={rowData.instrumentIsin}
            id={rowData.instrumentIsin}
            data={rowData.todayLastPrice}
            comparisonCriteriaValue={rowData.closingPriceYesterday}
          />
        ),
      },
    ],
    [data]
  );

  return (
    <VirtualizedTable
      className={styles.coGroupTable}
      initSort={{ key: 'lastPriceChangePercent', mode: 'desc' }}
      data={data ?? []}
      columns={columns}
      rowHeight={48}
      headerHeight={26}
    />
  );
};

export default CoGroupTable;
