import { useTranslation } from 'react-i18next';
// Data
import { landingStatic } from '../landingStatic';
// Component
import { ArchiveBox, NotificationStatus, Trade } from 'iconsax-react';
import styles from 'public/styles/app/fund/landing/information-banner.module.scss';
import { Col, Row } from 'react-kod';

const InformationBanner = () => {
  const data = landingStatic.informationBanner;
  const { t } = useTranslation();

  const manageIcon = (value: string) => {
    return {
      archive: <ArchiveBox size="32" color="var(--purple)" variant="Outline" />,
      notification: (
        <NotificationStatus size="32" color="var(--purple)" variant="Outline" />
      ),
      trade: <Trade size="32" color="var(--purple)" variant="Outline" />,
    }[value];
  };

  return (
    <section id="information-banner" className={styles.information_banner}>
      <Row className={styles.wrapperData} gutter={[0, 40]}>
        {data.map((item, index) => (
          <Col key={index} className={`sm-24 md-7 ${styles.wrapper_item}`}>
            {manageIcon(item.icon)}
            <div className={styles.banner_info}>
              <h4>
                {item.title}{' '}
                {/* {data.length === index + 1 ? (
                  <span className="red">(*{t('comingSoon')}*)</span>
                ) : null} */}
              </h4>
              <p>{item.subTitle}</p>
            </div>
          </Col>
        ))}
      </Row>
    </section>
  );
};

export default InformationBanner;
