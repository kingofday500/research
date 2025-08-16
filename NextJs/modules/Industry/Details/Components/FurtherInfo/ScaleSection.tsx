import nullValueChecker from 'helpers/utils/nullValueChecker';
import { Building4, ChartCircle } from 'iconsax-react';
import BoxItem from 'modules/Shared/Components/BoxItem';
import ManageNumber from 'modules/Shared/Components/ManageNumber';
import { useContext } from 'react';
import { useTranslation } from 'react-i18next';
import { Card, Col, Row } from 'react-kod';
import { IndustryDetailsContext } from '../../Context';

const ScaleSection = () => {
  const { t } = useTranslation();
  const { scale } = useContext(IndustryDetailsContext) ?? {};

  return (
    <>
      <Col className="lg-24 w-100 only-mobile" >

        <Row className="further-info-summary" gutter={[10, 10]}>
          <Col className="xs-12 ">
            <BoxItem
              value={nullValueChecker(scale?.scaleTitle)}
              title={t('scale')}
              icon={<Building4 size={30} />}
            // tooltip={scale?ToolTip!}
            />
          </Col>
          <Col className="xs-12 ">
            <BoxItem
              value={
                <ManageNumber
                  type='number'
                  value={scale?.instrumentOfIndustryPercentage}
                  option={{
                    suffix: '%',
                  }}
                />
              }
              title={t('industryShareOfMarket')}
              icon={<ChartCircle size={30} />}
            />
          </Col>
        </Row>{' '}
        <Row className="further-info-summary" gutter={[10, 10]}>
          <Col className="xs-12 ">
            <BoxItem
              value={
                <ManageNumber
                  type='number'
                  value={scale?.floatingStocksPercent}
                  option={{
                    suffix: '%',
                  }}
                />
              }
              title={t('lastProfitSharingPercent')}
              icon={
                <svg
                  width="30"
                  height="30"
                  viewBox="0 0 30 30"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M15 27.5C21.9036 27.5 27.5 21.9036 27.5 15C27.5 8.09644 21.9036 2.5 15 2.5C8.09644 2.5 2.5 8.09644 2.5 15C2.5 21.9036 8.09644 27.5 15 27.5Z"
                    stroke="#2962FF"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M11.25 18.75L18.75 11.25"
                    stroke="#2962FF"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M18.1181 18.125H18.1294"
                    stroke="#2962FF"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M11.8681 11.875H11.8794"
                    stroke="#2962FF"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              }
            />
          </Col>
          <Col className="xs-12 ">
            <BoxItem
              value={
                <ManageNumber
                  type='number'
                  value={scale?.percentageOfLastProfit}
                  option={{
                    suffix: '%',
                  }}
                />
              }
              title={t('floatingPercent')}
              icon={
                <svg
                  width="30"
                  height="30"
                  viewBox="0 0 30 30"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M22.9 15C26.15 15 27.5 13.75 26.3 9.64998C25.4875 6.88748 23.1125 4.51248 20.35 3.69998C16.25 2.49998 15 3.84998 15 7.09998V10.7C15 13.75 16.25 15 18.75 15H22.9Z"
                    stroke="#2962FF"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M25 18.3752C23.8375 24.1627 18.2875 28.3627 11.975 27.3377C7.23753 26.5752 3.42503 22.7627 2.65003 18.0252C1.63753 11.7377 5.81253 6.1877 11.575 5.0127"
                    stroke="#2962FF"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              }
            />
          </Col>
        </Row>
      </Col>

      <Col className="lg-24 w-100">

        <Card >
          <Row className="further-info-summary" gutter={[10, 10]}>
            <Col className="xs-24 sm-24 lg-6 ">
              <BoxItem
                value={nullValueChecker(scale?.scaleTitle)}
                title={t('scale')}
                icon={<Building4 size={30} />}
              // tooltip={scale?ToolTip!}
              />
            </Col>

            <Col className="xs-24 sm-24 lg-6">
              <BoxItem
                value={
                  <ManageNumber
                    type='number'
                    value={scale?.instrumentOfIndustryPercentage}
                    option={{
                      suffix: '%',
                    }}
                  />
                }
                title={t('industryShareOfMarket')}
                icon={<ChartCircle size={30} />}
              />
            </Col>
            <Col className="xs-24 sm-24 lg-6">
              <BoxItem
                value={
                  <ManageNumber
                    type='number'
                    value={scale?.floatingStocksPercent}
                    option={{
                      suffix: '%',
                    }}
                  />
                }
                title={t('lastProfitSharingPercent')}
                icon={
                  <svg
                    width="30"
                    height="30"
                    viewBox="0 0 30 30"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M15 27.5C21.9036 27.5 27.5 21.9036 27.5 15C27.5 8.09644 21.9036 2.5 15 2.5C8.09644 2.5 2.5 8.09644 2.5 15C2.5 21.9036 8.09644 27.5 15 27.5Z"
                      stroke="#2962FF"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M11.25 18.75L18.75 11.25"
                      stroke="#2962FF"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M18.1181 18.125H18.1294"
                      stroke="#2962FF"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M11.8681 11.875H11.8794"
                      stroke="#2962FF"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                }
              />
            </Col>
            <Col className="xs-24 sm-24 lg-6">
              <BoxItem
                value={
                  <ManageNumber
                    type='number'
                    value={scale?.percentageOfLastProfit}
                    option={{
                      suffix: '%',
                    }}
                  />
                }
                title={t('floatingPercent')}
                icon={
                  <svg
                    width="30"
                    height="30"
                    viewBox="0 0 30 30"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M22.9 15C26.15 15 27.5 13.75 26.3 9.64998C25.4875 6.88748 23.1125 4.51248 20.35 3.69998C16.25 2.49998 15 3.84998 15 7.09998V10.7C15 13.75 16.25 15 18.75 15H22.9Z"
                      stroke="#2962FF"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M25 18.3752C23.8375 24.1627 18.2875 28.3627 11.975 27.3377C7.23753 26.5752 3.42503 22.7627 2.65003 18.0252C1.63753 11.7377 5.81253 6.1877 11.575 5.0127"
                      stroke="#2962FF"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                }
              />
            </Col>
          </Row>
        </Card>
      </Col>
    </>
  );
};

export default ScaleSection;
