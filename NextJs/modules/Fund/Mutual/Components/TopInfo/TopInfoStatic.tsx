import { toPersianDate } from 'helpers/utils/date';
import detectingIsMobile from 'helpers/utils/detectingIsMobile';
import { mergeClass, thousondSeparator } from 'helpers/utils/string';
import context from 'modules/Fund/Shared/Context/MutualDetailsContext';
import { UserNoteType } from 'modules/MyNotes/Model';
import CustomImage from 'modules/Shared/Components/CustomImage';
import ChevronDownWithBgIcon from 'modules/Shared/Components/Icons/ChevronDownWithBgIcon';
import ChevronUpWithBgIcon from 'modules/Shared/Components/Icons/ChevronUpWithBgIcon';
import RepeatIcon from 'modules/Shared/Components/Icons/RepeatIcon';
import LinkButton from 'modules/Shared/Components/LinkButton';
import ManageNameFund from 'modules/Shared/Components/ManageNameFund';
import ManageNumber from 'modules/Shared/Components/ManageNumber';
import More from 'modules/Shared/Components/More';
import OperationMenu from 'modules/Shared/Components/OperationMenu';
import RedGreenText from 'modules/Shared/Components/RedGreenText';
import UserNoteReview from 'modules/Shared/Components/UserNoteReview';
import useManegeAltImage from 'modules/Shared/Hooks/useManegeAltImage';
import useScrollToElement from 'modules/Shared/Hooks/useScrollToElement';
import styles from 'public/styles/app/shared/top-info.module.scss';
import { Dispatch, SetStateAction, useContext, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Card, Col, Row } from 'react-kod';

interface Props {
  innerRef: Dispatch<SetStateAction<Element | null>>;
}

const TopInfoStatic = ({ innerRef }: Props) => {
  const { t } = useTranslation();
  const { topInfo, nationalCode } = useContext(context) ?? {};
  const [openTopInfo, toggleTopInfo] = useState(false);
  const [userNote, setUserNote] = useState<UserNoteType>(null);
  const scrollToElement = useScrollToElement();

  const handleScroll = (e: any) => {
    e.preventDefault();
    // const target = document.getElementById("further-info");
    // const elementPosition = target?.getBoundingClientRect().top ?? 0;
    // const offsetPosition = xlDown ? elementPosition - 180 : elementPosition - 120;
    // window.scrollTo({
    //   top: offsetPosition,
    //   behavior: "smooth",
    // });
    scrollToElement({
      element: 'further-info',
      offset: detectingIsMobile() ? 180 : 120,
    });
  };
  const manageAlt = useManegeAltImage('fund');

  return (
    <div ref={innerRef}>
      <Card
        id="top-info"
        className={mergeClass(
          styles['top-info'],
          styles['mutual-top-info'],
          [openTopInfo, styles['top-info-open']]
        )}
      >
        <Row gutter={[10, 20]}>
          <Col className="lg-18 order-lg-0 md-16 order-md-0 sm-24 order-sm-0 xs-24 order-xs-0">
            <div className={styles['name']}>
              <Row gutter={[20, 20]}>
                <Col>
                  <div className={styles['logo']}>
                    <CustomImage
                      avatarCharacter={topInfo?.name ?? ''}
                      avatar
                      size="medium"
                      src={topInfo?.icon ?? null}
                      width={38}
                      height={38}
                      alt={manageAlt(
                        topInfo?.nickName ?? '',
                        topInfo?.name ?? ''
                      )}
                      loading="eager"
                      priority
                    />
                  </div>
                </Col>
                <Col>
                  <div
                    className={mergeClass(styles['info'], styles['name-info'])}
                  >
                    {/* <h1 className={styles['hx']} title={topInfo?.name}>
                      {topInfo?.nickName ?? topInfo?.name}
                    </h1> */}
                    <ManageNameFund as="h1" fundData={topInfo} />

                    <UserNoteReview
                      userNote={userNote}
                      setUserNote={setUserNote}
                      id={nationalCode!}
                      title={topInfo?.name as string}
                    />
                  </div>
                  <div className={styles['bottom-name-info']}>
                    <span>{topInfo?.fundType}</span>
                    <span className="p-3">|</span>
                    <span>
                      <span className={styles.updateDate}>
                        {t('updateDate')}
                      </span>{' '}
                      {toPersianDate(topInfo?.assetDate!)}
                    </span>
                  </div>
                </Col>
              </Row>
            </div>
          </Col>
          <Col className="lg-6 order-lg-1 md-8 order-md-1 sm-24 order-sm-3 xs-24 order-xs-1">
            <div className={styles['action']}>
              <LinkButton
                size="medium"
                variant="secondary"
                disabled={!topInfo?.buyUrl}
                className={styles['trade-btn']}
                href={topInfo?.buyUrl ?? '#'}
                target={'_blank'}
              >
                <div className={styles['btn-container']}>
                  <span className={styles['text']}>
                    <span>
                      <RepeatIcon size={12} color="var(--blue)" />
                    </span>
                    {t('buySell')}
                  </span>
                </div>
              </LinkButton>
              <OperationMenu
                userNote={userNote}
                setUserNote={setUserNote}
                id={nationalCode!}
                title={topInfo?.name!}
                entityType="fund"
              />
            </div>
          </Col>

          <Col
            className={`${styles['left-prices']} lg-24 order-lg-3 md-24 order-md-3 sm-24 xs-24 order-xs-2 vertical-scroll-bar`}
          >
            <ul className={mergeClass(styles['info'], styles['text-left'])}>
              <li
                className={mergeClass(styles['price'], styles['mutual-price'])}
              >
                <span className={styles['top-title']}>{t('issuedPrcie')}</span>
                <div className={styles['price']}>
                  <span className={styles['price-number']}>
                    {thousondSeparator(topInfo?.purchaseNavPerShare!)}
                  </span>
                </div>
              </li>
              <li className={styles.hide_filed_when_collapse}>
                <span className={styles['top-title']}>
                  {t('profitSharingPeriod')}
                </span>
                <div>
                  <span className={styles['profit-share']}>
                    {topInfo?.dividendIntervalPeriod ? (
                      <div dir="rtl">
                        <span className={styles['bignum']}>
                          {topInfo?.dividendIntervalPeriod}
                        </span>
                        <span>{t('months')}</span>
                      </div>
                    ) : (
                      <span className={styles['midnum']}>{t('dontHave')}</span>
                    )}
                  </span>
                </div>
              </li>
              <li className={styles.hide_filed_when_collapse}>
                <span className={styles['top-title']}>
                  {t('netAssetValue')}
                </span>
                <div>
                  <span className={styles['bignum']}>
                    <ManageNumber
                      type='bigNum'
                      tooltipPosition="bottom"
                      value={topInfo?.nav}
                      option={{
                        prefix: t('baseCurrency'),

                      }}
                    />
                  </span>
                  {/* {t("millionBaseCurrency")} */}
                </div>
              </li>
              <li className={styles.hide_filed_when_collapse}>
                <span className={styles['top-title']}>
                  {t('sellNAVStatisticalNavDifferencePercentage')}
                </span>
                <div className="ltr">
                  <span className={styles['bignum']}>
                    <RedGreenText
                      value={topInfo?.sellStatisticalNavDifferencePercent!}
                    >
                      {thousondSeparator(
                        topInfo?.sellStatisticalNavDifferencePercent,
                        { suffix: '%' }
                      )}
                    </RedGreenText>
                  </span>
                </div>
              </li>

              <li className={mergeClass(styles['more-btn-wrapper'])}>
                <More onClick={handleScroll} />
              </li>

            </ul>
          </Col>
          {openTopInfo ? (
            <span
              className={mergeClass(styles['btn-collapse'], [
                openTopInfo,
                'btn-rotate',
              ])}
              onClick={() => toggleTopInfo((prev) => !prev)}
            >
              <ChevronUpWithBgIcon />
            </span>
          ) : (
            <span
              className={mergeClass(styles['btn-collapse'], [
                openTopInfo,
                'btn-rotate',
              ])}
              onClick={() => toggleTopInfo((prev) => !prev)}
            >
              <ChevronDownWithBgIcon />
            </span>
          )}
        </Row>
      </Card>
    </div>
  );
};
export default TopInfoStatic;
