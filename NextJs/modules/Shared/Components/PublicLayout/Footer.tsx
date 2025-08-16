import sharedContext from 'modules/Shared/Context';
import Image from 'next/image';
import { useContext } from 'react';
import { useTranslation } from 'react-i18next';
import { Col, Row, Tooltip } from 'react-kod';
import CustomImage from '../CustomImage';
import CustomLink from '../CustomLink';
import LocationIcon from '../Icons/LocationIcon';
import MailIcon from '../Icons/MailIcon';
import LinkButton from '../LinkButton';
import layoutData from 'config/api/realData/layoutData.json';
import Container from '../Container';

const Footer = () => {
  const { t } = useTranslation();
  const { theme } = useContext(sharedContext);
  const companyInfo = layoutData?.companyInfo;
  const getImageUrlForTheme = (url: string) => {
    if (theme === 'light') return url;
    const arr = url.split('.');
    return `${arr[0]}-dark.${arr[1]}`;
  };
  return (
    <Container as="footer">
      <section className="items">
        <div className="footer-item">
          <Image
            width={83}
            height={40}
            alt={t('agahBrokerage')}
            src={'/img/agah-logo.avif'}
          />
          <ul className="social">
            {companyInfo?.socials?.map((item, idx) => (
              <li key={idx}>
                <LinkButton
                  ariaLabel={t(item.name)}
                  variant="square"
                  href={item.url}
                >
                  <CustomImage
                    src={getImageUrlForTheme(item.icon)}
                    width={28}
                    height={28}
                    alt={item.name}
                  />
                </LinkButton>
              </li>
            ))}
          </ul>
          <div className="contact-info">
            <span>
              <MailIcon color="#448AFF" />
              <CustomLink
                href={companyInfo?.email ? `mailto:${companyInfo?.email}` : ''}
              >
                {companyInfo?.email}
              </CustomLink>
            </span>
          </div>
          <div className="address">
            <LocationIcon />
            <address>
              {companyInfo?.address}

              <CustomLink
                target="_blank"
                rel="noreferrer"
                href={companyInfo?.location ?? ''}
              >
                (مسیریابی روی نقشه)
              </CustomLink>
            </address>
          </div>
        </div>
        {layoutData?.links?.map((group, idx) => (
          <figure key={idx} className="footer-item  link-list">
            <figcaption>{group.title}</figcaption>
            <ul>
              {group.items.map((item, idx) => {
                return (
                  <li key={idx}>
                    <CustomLink
                      href={item.url}
                      rel="noreferrer"
                      target="_blank"
                    >
                      {item.title}
                    </CustomLink>
                  </li>
                );
              })}
            </ul>
          </figure>
        ))}
      </section>
      <hr />
      <div className="copyrights">
        <Row>
          <Col className="xs-24 lg-12 order-xs-1">
            <div className="text">{layoutData?.copyRigthText}</div>
          </Col>
          <Col className="xs-24 lg-12 order-xs-0">
            <div className="partners">
              {layoutData?.partners?.map((item, idx) => (
                <Tooltip key={idx} title={<span>{item.title}</span>}>
                  <CustomLink
                    target="_blank"
                    rel="noreferrer"
                    href={item.url}
                    ariaLabel={item.title}
                  >
                    <CustomImage
                      src={getImageUrlForTheme(item.icon)}
                      width={38}
                      height={23}
                      alt={item.title}
                    />
                  </CustomLink>
                </Tooltip>
              ))}
            </div>
          </Col>
        </Row>
      </div>
    </Container>
  );
};
export default Footer;
