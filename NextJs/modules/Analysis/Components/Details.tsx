import { navigateTo } from 'config/routes';
import { checkIfToday } from 'helpers/utils/date';
import ContentSideList from 'modules/Shared/Components/Contents/ContentSideList';
import CustomImage from 'modules/Shared/Components/CustomImage';
import CustomLink from 'modules/Shared/Components/CustomLink';
import CalendarIcon from 'modules/Shared/Components/Icons/CalendarIcon';
import GlobeIcon from 'modules/Shared/Components/Icons/GlobeIcon';
import PageWrapper from 'modules/Shared/Components/PageWrapper';
import Title from 'modules/Shared/Components/Title';
import styles from 'public/styles/app/shared/posts/content-details.module.scss';
import { useTranslation } from 'react-i18next';
import { Breadcrumb, Col, Row, Tag } from 'react-kod';
import RelatedPosts from '../../Shared/Components/Contents/RelatedPosts';
import { AnalysisDetailsResponse } from '../models';

const AnalysisDetails = ({ data }: { data: AnalysisDetailsResponse }) => {
  const { t } = useTranslation();
  return (
    <PageWrapper
      id={'content-details-page'}
      className={`${styles.content_details_page} page`}
    >
      <Row gutter={[20, 20]}>
        <Col className="xs-24 sm-24">
          <Breadcrumb
            rtl
            items={[
              {
                key: 'home',
                label: (
                  <CustomLink href={navigateTo.home}>{t('home')}</CustomLink>
                ),
              },
              {
                key: 'analysis',
                label: (
                  <CustomLink href={navigateTo.analysis}>
                    {t('analysis')}
                  </CustomLink>
                ),
              },
              {
                key: data.content.title,
                label: data.content.title,
              },
            ]}
          />
        </Col>
        <Col className="xs-24 sm-24 lg-18">
          <article itemScope itemType="http://schema.org/NewsArticle">
            <Title as="h2" children={data.content.title} size={'extra-large'} />
            <p className={styles.main_description} itemProp="description">
              {data.content.lead}
            </p>
            <div className={styles.bottom}>
              <div className={styles.tags}>
                {data.content.tags?.map((tagItem, idx) => (
                  <CustomLink href={tagItem.pageUrl}>
                    <Tag key={idx}>{tagItem.label}</Tag>
                  </CustomLink>
                ))}
              </div>
              <div className={styles['meta-data']}>
                <CalendarIcon size={18} />
                {/* <time
                  itemProp="datePublished"
                  // dateTime={getItemDate(data.content.publishDateTime!)}
                > */}
                {checkIfToday(data.content.publishDateTime, {
                  showExtraDate: true,
                })}
                {/* </time> */}
                {/* | <span>{`${getItemDate(nullValueChecker(data.content.date)).getHours()}:${getItemDate(nullValueChecker(data.content.date)).getMinutes()}′`}</span> */}
              </div>
            </div>
            <div className={styles.image}>
              <CustomImage
                unoptimized
                itemProp="image"
                width={600}
                height={400}
                src={data.content.image}
                alt={data.content.title}
                loading="eager"
                priority
              />
            </div>
            <div
              className={styles.textHtml_description}
              dangerouslySetInnerHTML={{
                __html: data.content.body!,
              }}
            />
            <footer className={styles.footer}>
              {/* <span className={styles.link}> */}
              {/* <a
                  itemProp="url"
                  href={data.content.sourceUrl!}
                  target="_blank"
                >
                  <Link size={18} />
                  {t('newsLink')}
                </a> */}
              {/* </span> */}
              <a
                className={styles.link}
                href={`https://${data.content.sourceUrl}`}
                target="_blank"
              >
                <GlobeIcon size={18} />
                {data.content.source}
              </a>
            </footer>
          </article>
        </Col>
        <Col className="xs-24 sm-24 lg-6">
          <ContentSideList
            title={t('coGroupSymbols')}
            data={data.coGroups ?? []}
          />
        </Col>
      </Row>
      <RelatedPosts data={data.related} title={t('relatedBulletins')} />
    </PageWrapper>
  );
};

export default AnalysisDetails;
