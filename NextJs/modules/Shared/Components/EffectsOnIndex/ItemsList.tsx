import { navigateToStockDetails } from 'config/routes';
import { getInstrumentColor } from 'helpers/utils/color';
import ManageNumber from 'modules/Shared/Components/ManageNumber';
import Table from 'modules/Shared/Components/Table';
import useManegeAltImage from 'modules/Shared/Hooks/useManegeAltImage';
import { WebSocketEvents } from 'modules/Shared/Models/WebSocket';
import { memo } from 'react';
import { useTranslation } from 'react-i18next';
import { EffectOnIndex } from '../../Models';
import CustomImage from '../CustomImage';
import CustomLink from '../CustomLink';
import LiveDataValue from '../LiveDataValue';


const ItemsList = ({
  data,
  tableClassName,
}: {
  data: EffectOnIndex[];
  tableClassName?: string;
}) => {
  const { t } = useTranslation();
  const mangeAlt = useManegeAltImage('stock');

  const effectOnIndexColumns = [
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
            target={'_self'}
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
              target={'_self'}
            />
          </CustomLink>
        </div>
      ),
    },
    {
      title: 'effect',
      key: 'affect',
      //   <>
      //   {item.affect > 0 ? (
      //     <span className="green">{thousondSeparator(item.affect)}</span>
      //   ) : (
      //     <span className="red">
      //       ({thousondSeparator(Math.abs(item.affect))})
      //     </span>
      //   )}
      // </>
      render: (key: string, item: any) => (
        <ManageNumber
          type='number'
          value={item.affect}
          redGreenColor
          option={{ dot: '.' }}
        />
      ),
    },
    {
      title: 'lastPrice',
      key: 'lastPrice',
      render: (key: string, item: any) => (
        <LiveDataValue
          event={WebSocketEvents.stockLastPrice}
          id={item.instrumentIsin}
          prop="lastPrice"
          value={item[key]}
          type="simple"
        />
      ),
      // <SecondaryPush value={item.lastPrice} />
      // nullValueChecker(item.lastPrice, thousondSeparator)
    },
    {
      title: (
        <>
          <span className="only-mobile">{t('percent')}</span>
          <span className="only-desktop">{`%  ${t('lastPrice')}`}</span>
        </>
      ),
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
      // <SecondaryPush value={item.lastPriceChangePercent} options={{ suffix: "%", coverSuffix: true }} />
      //  (
      //     <RedGreenText value={item.lastPriceChangePercent}>
      //         {thousondSeparator(item.lastPriceChangePercent, { suffix: "%" })}
      //     </RedGreenText>
      // )
    },
  ];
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
  return (
    <div className="items vertical-scroll-bar">
      <Table
        className={tableClassName}
        handleRowClick={handleRowClick}
        columns={effectOnIndexColumns}
        data={data}
      />
    </div>
  );
};
export default memo(ItemsList);
