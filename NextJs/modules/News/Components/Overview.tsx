import { apiMaskAddresses } from 'config/api/addresses';
import { navigateTo, navigateToNewsArchive } from 'config/routes';
import NewsResponse from 'modules/News/models';
import ContentGroupTab from 'modules/Shared/Components/Contents/ContentGroupTab';
import CustomLink from 'modules/Shared/Components/CustomLink';
import PageWrapper from 'modules/Shared/Components/PageWrapper';
import Title from 'modules/Shared/Components/Title';
import { useRouter } from 'next/router';
import styles from 'public/styles/app/news/index.module.scss';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Breadcrumb, Col, Row } from 'react-kod';
import HotNews from './HotNews';
import UsefulWebsites from './UsefulWebsites';
import { mergeClass } from 'helpers/utils/string';

type TKeySection = {
  categoryId: number;
  subCategoryId: number;
};
const NewsOverview = ({ data }: { data: NewsResponse }) => {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState<TKeySection[]>([]);
  const router = useRouter();

  const handleManageActiveSection = ({
    categoryId,
    subCategoryId,
  }: TKeySection) => {
    setActiveTab((prev) => [
      ...prev.filter((item) => item.categoryId != categoryId),
      { categoryId, subCategoryId },
    ]);
  };
  const handleNavigateToNewsArchive = (categoryId: number) => {
    const findItem = activeTab.find((item) => item.categoryId == categoryId);

    router.push(
      navigateToNewsArchive({
        categoryId: findItem?.categoryId as number,
        subCategoryId: findItem?.subCategoryId as number,
      })
    );
  };
  return (
    <PageWrapper id={styles['news-page']} className="page">
      <Row gutter={[20, 20]}>
        <Col
          className={mergeClass(styles[`breadcrumb-wrapper`], 'xs-24 sm-24')}
        >
          <Breadcrumb
            items={[
              {
                key: 'home',
                label: (
                  <CustomLink href={navigateTo.home}>{t('home')}</CustomLink>
                ),
              },
              {
                key: 'news',
                label: t('news'),
              },
            ]}
          />
        </Col>
        <Col className="xs-24  sm-24 xl-18">
          <div className="right">
            <Row gutter={[20, 64]}>
              <Col className="xs-24 sm-24">
                <Row gutter={[0 , 20]}>
                  <Col>
                    <Title as="h2" size={'x-extra-large'}>
                      {'hotNews'}
                    </Title>
                  </Col>
                  <Col className={styles['hot-news-container']}>
                    <HotNews data={data.hotNews} />
                  </Col>
                </Row>
              </Col>
              {data.categories.map((category, idx) => (
                <Col key={category.id} className="xs-24 sm-24">
                  <ContentGroupTab
                    navigateBaseUrlDetails={apiMaskAddresses.news}
                    apiCallUrl={apiMaskAddresses.newsPostsByFilters}
                    key={idx}
                    afterChange={(key) =>
                      handleManageActiveSection({
                        categoryId: category.id,
                        subCategoryId: Number(key),
                      })
                    }
                    data={category}
                    handleNavigate={handleNavigateToNewsArchive}
                  />
                </Col>
              ))}
            </Row>
          </div>
        </Col>
        <Col className="xs-24 sm-24 xl-6">
          <div className={styles.sideBar}>
            <Row gutter={[20, 64]}>
              {/* <Col className="xs-24 sm-24">
                <ContentSideList title={t('rumors')} data={data.rumors} />
              </Col> */}
              <Col className="xs-24 sm-24">
                <UsefulWebsites />
              </Col>
            </Row>
          </div>
        </Col>
      </Row>
    </PageWrapper>
  );
};

export default NewsOverview;
