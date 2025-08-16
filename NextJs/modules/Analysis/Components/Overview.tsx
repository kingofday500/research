import { apiMaskAddresses } from 'config/api/addresses';
import { navigateTo, navigateToAnalysisArchive } from 'config/routes';
import ContentGroupTab from 'modules/Shared/Components/Contents/ContentGroupTab';
import ContentSideList from 'modules/Shared/Components/Contents/ContentSideList';
import CustomLink from 'modules/Shared/Components/CustomLink';
import PageWrapper from 'modules/Shared/Components/PageWrapper';
import { useRouter } from 'next/router';
import styles from 'public/styles/app/analysis/index.module.scss';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Breadcrumb, Col, Row } from 'react-kod';
import TAnalysisResponse from '../models';
import { mergeClass } from 'helpers/utils/string';
// import TAnalysisResponse from '../models';
type TKeySection = {
  categoryId: number;
  subCategoryId: number;
};
const AnalysisOverview = ({ data }: { data: TAnalysisResponse }) => {
  const { t } = useTranslation();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<TKeySection[]>([]);
  const handleManageActiveSection = ({
    categoryId,
    subCategoryId,
  }: TKeySection) => {
    setActiveTab((prev) => [
      ...prev.filter((item) => item.categoryId != categoryId),
      { categoryId, subCategoryId },
    ]);
  };
  const handleNavigateToAnalysisArchive = (categoryId: number) => {
    const findItem = activeTab.find((item) => item.categoryId == categoryId);

    router.push(
      navigateToAnalysisArchive({
        categoryId: findItem?.categoryId as number,
        subCategoryId: findItem?.subCategoryId as number,
      })
    );
  };

  return (
    <PageWrapper id="analysis-page" className="page">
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
                key: 'analyticalBulletins',
                label: t('analyticalBulletins'),
              },
            ]}
          />
        </Col>
        <Col className="xs-24 lg-24 xl-18">
          <Row gutter={[20, 64]}>
            {data.categories.map((category, idx) => (
              <Col key={category.id} className="xs-24 sm-24">
                <ContentGroupTab
                  navigateBaseUrlDetails={apiMaskAddresses.analysis}
                  apiCallUrl={apiMaskAddresses.analysisPostsByFilters}
                  key={idx}
                  afterChange={(key) =>
                    handleManageActiveSection({
                      categoryId: category.id,
                      subCategoryId: Number(key),
                    })
                  }
                  data={category}
                  handleNavigate={handleNavigateToAnalysisArchive}
                />
              </Col>
            ))}
          </Row>
        </Col>
        <Col className="xs-24 lg-24 xl-6">
          <ContentSideList
            title={t('mostViewedBulletins')}
            data={data.popularPosts}
          />
        </Col>
      </Row>
    </PageWrapper>
  );
};

export default AnalysisOverview;
