import { navigateToMarketOverview } from 'config/routes';
import { mergeClass } from 'helpers/utils/string';
import { Chart } from 'iconsax-react';
import { useStockMarketView } from 'modules/Home2/Hooks/StockMarketView/useData';
import CustomImage from 'modules/Shared/Components/CustomImage';
import CustomLink from 'modules/Shared/Components/CustomLink';
import ShortArrowLeft from 'modules/Shared/Components/Icons/ShortArrowLeft';
import classes from 'public/styles/app/home2/stockMarketView/index.module.scss';
import { useTranslation } from 'react-i18next';
import { Button } from 'react-kod';
import BgGradientShadow from '../Shared/BgGradientShadow';
import { MostNetInOutCashFlow } from './MostNetInOutCashFlow';
import { MostSuspiciousValue } from './MostSuspiciousValue';
import NetInOutCashFlow from './NetInOutCashFlow';
import { NumberOfBuySellQueue } from './NumberOfBuySellQueue';
import Container from 'modules/Shared/Components/Container';
//import labelShadowImage from "public/img/home/bg-ballon.png"
export const StcokMarketView = () => {
  const { t } = useTranslation();
  const { ref, data, loading, hovered, setHover } = useStockMarketView();
  return (
    <Container className={classes.stockMarketView} id="stock-market-view" ref={ref}>
      <div
        className={mergeClass(classes.boxesWrapper, [hovered, classes.hovered])}
      >
        <div
          className={mergeClass(classes.hoverImage, [hovered, classes.hovered])}
        >
          <CustomImage
            src="/img/home/bourseSymbol.png"
            width={160}
            height={160}
            alt={t('bullsAndBearMarketView')}
          />
        </div>
        <div className={classes.bgGradientWrapper}>
          <BgGradientShadow />
        </div>
        <NetInOutCashFlow
          hovered={hovered}
          loading={loading}
          data={data?.netInOutCashFlow ?? []}
        />
        <MostNetInOutCashFlow
          hovered={hovered}
          loading={loading}
          data={data?.mostNetInOutCashFlow?.map(item => ({
            label: item.symbol,
            pageUrl: item.pageUrl,
            id: item.instrumentIsin,
            y: item.value,
          })) ?? []}
        />
        <NumberOfBuySellQueue
          hovered={hovered}
          loading={loading}
          lastBuy={data?.numberOfBuySellQueue?.lastBuy}
          lastSell={data?.numberOfBuySellQueue?.lastSell}
          data={data?.numberOfBuySellQueue?.data ?? []}
        />
        <MostSuspiciousValue
          hovered={hovered}
          loading={loading}
          data={data?.suspicious?.map(item => ({
            label: item.symbol as string,
            pageUrl: item.pageUrl as string,
            tradeQuantity: item.tradeQuantity,
            id: item.instrumentIsin,
            y: item.value,
          })) ?? []}
        />
      </div>
      <div className={mergeClass(classes.labelContainer, 'only-desktop')}>
        <Chart size="48" color="var(--blue)" variant="Bold" />
        <p className={classes.title}>
          {t('marketOverView')}
          {'\n'}
          {t('stock')}
        </p>
        <CustomLink href={navigateToMarketOverview({ marketTab: 'stocks' })}>
          <Button
            size="large"
            onMouseEnter={() => setHover(true)}
            onMouseLeave={() => setHover(false)}
            icon={<ShortArrowLeft />}
          >
            {t('marketOverView')}
          </Button>
        </CustomLink>
      </div>
      {/* <div className={classes.labelShadow}>
        <CustomImage width={461} height={529} src={labelShadowImage} alt={t("shadow")}/>
      </div> */}
    </Container>
  );
};
