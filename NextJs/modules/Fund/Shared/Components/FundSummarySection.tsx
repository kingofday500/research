import { thousondSeparator } from 'helpers/utils/string';
import { Building4, Coin, Moneys } from 'iconsax-react';
import ManageNumber from 'modules/Shared/Components/ManageNumber';
import { useTranslation } from 'react-i18next';
import { Card, Col, Row } from 'react-kod';
import BoxItem from '../../../Shared/Components/BoxItem';
import { Summary } from '../Models';
import ActivityStartDate from './ActivityStartDate';

const FundSummarySection = ({ data }: { data: Summary }) => {
  const { t } = useTranslation();

  return (
    <>
      {' '}
      <Col className="lg-24 w-100 only-mobile">
        {' '}
        <Row className="further-info-summary" gutter={[10, 10]}>
          <Col className="xs-12 ">
            <BoxItem
              value={data?.manager}
              title={t('fundManager')}
              icon={<Building4 size={30} />}
            />
          </Col>
          <Col className="xs-12 ">
            <BoxItem
              value={
                data?.dividendIntervalPeriod ? (
                  <div className="rtl">
                    <span>{data?.dividendIntervalPeriod}</span>
                    <span>{t('months')}</span>
                  </div>
                ) : (
                  t('dontHave')
                )
              }
              title={t('profitSharingPeriod')}
              icon={<Coin size={30} />}
            />
          </Col>
        </Row>{' '}
        <Row className="further-info-summary" gutter={[10, 10]}>
          {data?.activityStartDate && (
            <Col className="xs-12 ">
              <ActivityStartDate
                instrumentIsIn={data?.instrumentIsin}
                startDate={data.activityStartDate}
              />
            </Col>
          )}
          <Col className="xs-12 ">
            <BoxItem
              value={thousondSeparator(data?.nav)}
              title={`${t('netAssetValue')} (${t('baseCurrency')})`}
              icon={<Moneys size={30} />}
            />
          </Col>
        </Row>
      </Col>
      <Col className="lg-24 w-100 only-desktop">
        <Card>
          <Row className="further-info-summary" gutter={[10, 10]}>
            <Col className="xs-24 sm-24 lg-6 ">
              <BoxItem
                value={data?.manager}
                title={t('fundManager')}
                icon={<Building4 size={30} />}
              />
            </Col>
            <Col className="xs-24 sm-24 lg-6">
              <BoxItem
                value={
                  data?.dividendIntervalPeriod ? (
                    <div className="rtl">
                      <span>{data?.dividendIntervalPeriod}</span>
                      <span>{t('months')}</span>
                    </div>
                  ) : (
                    t('dontHave')
                  )
                }
                title={t('profitSharingPeriod')}
                icon={<Coin size={30} />}
              />
            </Col>
            {data?.activityStartDate && (
              <Col className="xs-24 sm-24 lg-6">
                <ActivityStartDate
                  instrumentIsIn={data?.instrumentIsin}
                  startDate={data.activityStartDate}
                />
              </Col>
            )}
            <Col className="xs-24 sm-24 lg-6">
              <BoxItem
                value={<ManageNumber type="bigNum" value={data?.nav} />}
                title={`${t('netAssetValue')} (${t('baseCurrency')})`}
                icon={<Moneys size={30} />}
              />
            </Col>
          </Row>
        </Card>
      </Col>
    </>
  );
};

export default FundSummarySection;
