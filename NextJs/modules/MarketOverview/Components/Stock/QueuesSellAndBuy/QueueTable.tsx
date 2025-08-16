import { navigateToStockDetails } from 'config/routes';
import { getInstrumentColor } from 'helpers/utils/color';
import { IItemList } from 'modules/MarketOverview/models';
import CustomImage from 'modules/Shared/Components/CustomImage';
import CustomLink from 'modules/Shared/Components/CustomLink';
import LiveDataValue from 'modules/Shared/Components/LiveDataValue';
import ManageNumber from 'modules/Shared/Components/ManageNumber';
import Table from 'modules/Shared/Components/Table';
import useManegeAltImage from 'modules/Shared/Hooks/useManegeAltImage';
import { WebSocketEvents } from 'modules/Shared/Models/WebSocket';
import styles from 'public/styles/app/market-overview/index.module.scss';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

const QueueTable = ({ data }: { data: IItemList[] | undefined }) => {
  const mangeAlt = useManegeAltImage('stock');
  const { t } = useTranslation();
  // const sortedDataByvolume: IItemList[] | undefined = [];
  const [sortedDataByvalue, setData] = useState<IItemList[] | undefined>(data);

  const handleRowClick = (params: any) => {
    const target = '_self';
    window.open(
      navigateToStockDetails({
        isin: params.instrumentIsin,
        instrumentName: params.symbol,
      }),
      target
    );
  };

  const sortByvalue = () => {
    if (!data) return;
    const sorted = [...data].sort((a, b) => b.value - a.value);
    setData(sorted);
  };

  useEffect(() => {
    sortByvalue();
  }, [data]);

  const columns = [
    {
      title: 'symbol',
      key: 'symbol',
      render: (key: string, item: any) => (
        <div className="have-icon">
          <CustomLink
            href={navigateToStockDetails({
              isin: item.instrumentIsin,
              instrumentName: item.symbol,
            })}
          >
            <span
              style={{ color: getInstrumentColor(item.marketPositionColor) }}
            >
              {item.symbol}
            </span>
            <CustomImage
              avatar
              next
              src={item.icon}
              width={24}
              height={24}
              //   alt={`${t('symbolImage')} ${item.symbol ?? t('symbolImage')}`}
              alt={mangeAlt(item.symbol)}
              avatarCharacter={item.symbol}
            />
          </CustomLink>
        </div>
      ),
    },
    {
      title: 'queueVolume',
      key: 'volume',
      render: (key: string, item: any) => (
        <ManageNumber
          type="bigNum"
          tooltipPrefix={t('stock')}
          value={item.volume}
        />
      ),
    },
    {
      title: 'queueQuantity',
      key: 'value',
      render: (key: string, item: any) => (
        <ManageNumber
          type="bigNum"
          tooltipPrefix={t('baseCurrency')}
          value={item.value}
        />
      ),
    },
    {
      title: 'tradesValue',
      key: 'tradeCapital',
      render: (key: string, item: any) => (
        <ManageNumber
          type="bigNum"
          tooltipPrefix={t('baseCurrency')}
          value={item.tradeCapital}
        />
      ),
      // <SecondaryPush value={item.lastPrice} />
      // nullValueChecker(item.lastPrice, thousondSeparator)
    },
    {
      title: 'lastPrice',
      key: 'lastPrice',
      render: (key: string, item: any) => (
        <LiveDataValue
          event={WebSocketEvents.stockLastPrice}
          id={item.instrumentIsin}
          prop="lastPrice"
          type="simple"
          value={item[key]}
        />
      ),
      // <SecondaryPush value={item.lastPrice} />
      // nullValueChecker(item.lastPrice, thousondSeparator)
    },
    {
      title: `%  ${t('lastPrice')}`,
      key: 'lastPriceChangePercent',
      render: (key: string, item: any) => (
        <LiveDataValue
          type="percent"
          event={WebSocketEvents.stockLastPrice}
          id={item.instrumentIsin}
          prop="lastPriceChangePercent"
          value={item[key]}
        />
      ),
    },
    {
      title: `%  ${t('finalPrice')}`,
      key: 'closingPriceTodayChangePercent',
      render: (key: string, item: any) => (
        <LiveDataValue
          type="percent"
          event={WebSocketEvents.stockClosePrice}
          id={item.instrumentIsin}
          prop="closePriceChangePercent"
          value={item[key]}
        />
      ),
    },
  ];

  return (
    <Table
      className={styles.queueTableWrapper}
      handleRowClick={handleRowClick}
      columns={columns}
      data={sortedDataByvalue ?? []}
    />
  );
};

export default QueueTable;
