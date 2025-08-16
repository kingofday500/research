import infoDescription from 'config/api/realData/tooltipInfo.json';
import { toPersianDate } from 'helpers/utils/date';
import detectingIsMobile from 'helpers/utils/detectingIsMobile';
import { mergeClass, thousondSeparator } from 'helpers/utils/string';
import { InfoCircle } from 'iconsax-react';
import context from 'modules/Fund/MutualLeverage/Context';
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
import UserNoteReview from 'modules/Shared/Components/UserNoteReview';
import useManegeAltImage from 'modules/Shared/Hooks/useManegeAltImage';
import useScrollToElement from 'modules/Shared/Hooks/useScrollToElement';
import styles from 'public/styles/app/shared/top-info.module.scss';
import { Dispatch, SetStateAction, useContext, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Card, Col, Row, Tooltip } from 'react-kod';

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
        className={mergeClass(styles['top-info'], styles['mutual-top-info'], [
          openTopInfo,
          styles['top-info-open'],
        ])}
        id="top-info"
      >
        <Row gutter={[0, 40]}>
          <Col className="lg-18 order-lg-0 md-16 order-md-0 sm-24 order-sm-0 xs-24 order-xs-0">
            <div className={styles['name']}>
              <Row gutter={[20, 20]}>
                <Col className="xs-24">
                  <div className={styles['info']}>
                    <div className={styles['hx']}>
                      <div className={styles['logo']}>
                        <CustomImage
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
                      <Row>
                        <Col className={` xs-24 sm-24 ${styles.title_status}`}>
                          <ManageNameFund as="h1" fundData={topInfo} />
                          <UserNoteReview
                            userNote={userNote}
                            setUserNote={setUserNote}
                            id={nationalCode!}
                            title={topInfo?.name as string}
                          />
                        </Col>

                        <Col className="xs-24 sm-24">
                          <div className={styles['bottom-name-info']}>
                            {t('leverage')} {`(${t('normal')})`}
                            {/* <span>{topInfo?.fundType}</span> */}
                            <span className="p-3">|</span>
                            <span>
                              <span className="only-desktop">
                                {t('updateDate')}
                              </span>
                              {toPersianDate(topInfo?.assetDate!)}
                            </span>
                          </div>
                        </Col>
                      </Row>
                    </div>
                  </div>
                </Col>
              </Row>
            </div>
          </Col>
          <Col className="lg-6 order-lg-1 md-8 order-md-1 sm-24 order-sm-3 xs-24 order-xs-1">
            <div className={styles['action']}>
              <LinkButton
                size="large"
                variant="secondary"
                className={styles['trade-btn']}
                disabled={!topInfo?.buyUrl}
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
                title={topInfo?.name as string}
                entityType="fund"
              />
            </div>
          </Col>

          <Col
            className={mergeClass(
              styles['left-prices'],
              'lg-24 order-lg-3 md-24 order-md-3 sm-24 xs-24 order-xs-2 vertical-scroll-bar'
            )}
          >
            <ul className={mergeClass(styles['info'], styles['text-left'])}>
              <li
                className={mergeClass(styles['price'], styles['mutual-price'])}
              >
                <span className={styles['top-title']}>{t('price')}</span>
                <div className={styles['price']}>
                  <span className={styles['price-number']}>
                    {thousondSeparator(topInfo?.purchaseNavPerShare!)}
                  </span>
                </div>
              </li>
              <li className={styles.hide_filed_when_collapse}>
                <span className={styles['top-title']}>
                  <Tooltip
                    title={infoDescription.leverage.normalUnitProfitMargin}
                  >
                    <InfoCircle size={14} />
                  </Tooltip>
                  {t('normalUnitProfitMargin')}
                </span>
                <div>
                  <span className={styles['bignum']}>
                    {topInfo?.minimumProfitPercent &&
                      topInfo?.maximumProfitPercent ? (
                      <div className={styles['effectiveProfit_number']}>
                        <span className={styles.yearly_word}>
                          {t('yearly')}
                        </span>
                        <ManageNumber
                          value={topInfo?.maximumProfitPercent}
                          type='number'
                          option={{
                            suffix: '%',
                          }}
                        />
                        {t('till')}
                        <ManageNumber
                          value={topInfo?.minimumProfitPercent}
                          type='number'
                          option={{
                            suffix: '%',
                          }}
                        />
                      </div>
                    ) : (
                      '-'
                    )}
                  </span>
                </div>
              </li>
              <li className={styles.hide_filed_when_collapse}>
                <span className={styles['top-title']}>
                  <Tooltip title={t('lorem')}>
                    <InfoCircle size={14} />
                  </Tooltip>
                  {t('minimumRetentionPeriod')}
                </span>
                <div>
                  <span className={styles['bignum']}>
                    <ManageNumber
                      type='number'
                      value={topInfo?.minimumProfitPeriod}
                      option={{
                        prefix: t('day'),
                      }}
                    />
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


                      option={{ prefix: t('baseCurrency') }}
                    />
                  </span>
                </div>
              </li>
              {/* <li>
                <span className={styles["top-title"]}>{t("earlyExitPenalty")}</span>
                <div>
                  <span className={styles["profit-share"]}>
                    {topInfo?.earlyExitPenalty ? <span className={styles["midnum"]}>{t("have")}</span> : <span className={styles["midnum"]}>{t("dontHave")}</span>}
                  </span>
                </div>
              </li> */}
              <li className={mergeClass(styles['more-btn-wrapper'], "only-desktop")}>
                <More onClick={handleScroll}>{t('transactionInfo')}</More>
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
          {/* <span
            className={mergeClass(styles['btn-collapse'],
              [openTopInfo, styles['btn-rotate']],)}
            onClick={() => toggleTopInfo((prev) => !prev)}
          >
            <ChevronDownIcon />
          </span> */}
        </Row>
      </Card>
    </div>
  );
};
export default TopInfoStatic;
