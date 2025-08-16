import { mergeClass, thousondSeparator } from 'helpers/utils/string';
import { FurtherInfo } from 'modules/Option/Details/Models';
import LabelItem from 'modules/Shared/Components/LabelItem';
import ListMoreInfo from 'modules/Shared/Components/ListMoreInfo';
import ManageNumber from 'modules/Shared/Components/ManageNumber';
import RedGreenText from 'modules/Shared/Components/RedGreenText';
import styles from 'public/styles/app/option/details/index.module.scss';
import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { Card, Col, Row } from 'react-kod';
import FurtherInfoCharts from './FurtherInfoChart';

const OptionFurtherInfo = ({ furtherData }: { furtherData: FurtherInfo }) => {
  const { t } = useTranslation();
  const firstSection = useMemo(
    () => [
      {
        label: 'lastPriceAndPercent',
        value: (
          <div className={styles.lastPrice}>
            <RedGreenText value={furtherData?.lastPriceChangePercent}>
              (
              {thousondSeparator(furtherData?.lastPriceChangePercent, {
                suffix: '%',
              })}
              )
            </RedGreenText>
            <ManageNumber
              type='number'
              value={furtherData?.lastPrice}
            />
          </div>
        ),
      },
      {
        label: 'closePriceAndPercent',
        value: (
          <div className={styles.lastPrice}>
            <RedGreenText value={furtherData?.closingPriceTodayChangePercent}>
              (
              {thousondSeparator(furtherData?.closingPriceTodayChangePercent, {
                suffix: '%',
              })}
              )
            </RedGreenText>
            <ManageNumber
              type='number'
              value={furtherData?.closingPriceToday}

            />
          </div>
        ),
      },
      {
        label: 'tradesValue',
        value: (
          <ManageNumber
            type='bigNum'
            className={styles.lastPrice}
            value={furtherData?.tradeCapital}

          />
        ),
      },
      {
        label: 'tradesVolume',
        value: (
          <ManageNumber
            type='bigNum'
            className={styles.lastPrice}
            value={furtherData?.tradeQuantity}

          />
        ),
      },
    ],
    [furtherData]
  );

  const secondSection = useMemo(
    () => [
      {
        label: 'volumeToOneMonthAverage',
        value: (
          <ManageNumber
            type='bigNum'
            className={styles.lastPrice}
            value={furtherData?.averageQuantityMonthly}

          />
        ),
      },
      {
        label: 'ownershipChange',
        value: (
          <ManageNumber
            type='number'
            className={styles.lastPrice}
            value={furtherData?.ownershipChangePercentage}
            option={{
              suffix: '%',
            }}
          />
        ),
      },
      {
        label: 'realInFlowAndOutFlowNet',
        value: (
          <ManageNumber
            type='bigNum'
            className={styles.lastPrice}
            value={furtherData?.maximumCashFlow}
          />
        ),
      },
      {
        label: 'buyPower',
        value: (
          <ManageNumber
            type='number'
            className={styles.lastPrice}
            value={furtherData?.customerPower}

          />
        ),
      },
    ],
    [furtherData]
  );

  return (
    <Card>
      <LabelItem label={t('investmentUnitsInfo')} color={'var(--purple)'} />
      <Row gutter={[30, 30]} className="mt-2">
        <Col className={`xs-24 sm-24 xl-8`}>
          <ListMoreInfo list={firstSection} />
        </Col>
        <Col className={`xs-24 sm-24 xl-8`}>
          <ListMoreInfo list={secondSection} />
        </Col>
        <Col
          className={mergeClass(`xs-24 sm-24 xl-8`, styles.furtherInfoChart)}
        >
          <FurtherInfoCharts furtherData={furtherData} />
        </Col>
      </Row>
    </Card>
  );
};

export default OptionFurtherInfo;
