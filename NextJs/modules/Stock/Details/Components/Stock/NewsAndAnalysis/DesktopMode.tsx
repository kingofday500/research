import isFeatureConfirmed, { featuresEnum } from 'config/isFeatureConfirmed';
import {
  navigateToAnalysisArchive,
  navigateToNewsArchive,
  navigateToNewsDetails,
} from 'config/routes';
import More from 'modules/Shared/Components/More';

import { mergeClass } from 'helpers/utils/string';
import PostCard from 'modules/Shared/Components/Card/PostCard';
import EmptyList from 'modules/Shared/Components/EmptyList';
import { TPostByCategory } from 'modules/Shared/Models/Posts';
import styles from 'public/styles/app/stock/details/index.module.scss';
import { useTranslation } from 'react-i18next';
import { Card, Col, Row } from 'react-kod';

const activeNews = isFeatureConfirmed(featuresEnum.news);
const activeAnalysis = isFeatureConfirmed(featuresEnum.analysis);
const DesktopMode = ({
  news,
  analysis,
  symbol,
}: {
  news: TPostByCategory;
  analysis: TPostByCategory;
  symbol: string;
}) => {
  const { t } = useTranslation();
  return (
    <Row gutter={[20, 20]} className={mergeClass(styles.news_and_analysis_section,"only-desktop")}>
      {activeNews && (
        <Col
          className={`xs-24 sm-24 md-24 xl-12 ${news?.data?.length > 0 ? styles.cardColumn : ''}`}
        >
          <Card
            title={t('news')}
            extra={
              <More
                href={navigateToNewsArchive({
                  categoryId: news?.categoryId,
                  subCategoryId: news?.subCategoryId,
                  instrument: symbol,
                })}
              />
            }
          >
            <Row
              className={mergeClass('center', styles.cardColumn)}
              gutter={[0, 20]}
              data-testid="news_wrapper_section"
            >
              {news?.data?.length > 0 ? (
                news?.data.map((item, idx) => (
                  <Col className="xs-24 sm-24" key={idx}>
                    <PostCard
                      data={item}
                      direction="row"
                      mode="tinyAlign_secondFooter"
                      lineWrapDescription={2}
                      lineWrapTitle={1}
                      handelNavigate={() =>
                        navigateToNewsDetails({ id: item.id })
                      }
                    />
                  </Col>
                ))
              ) : (
                <EmptyList id='empty-list-post'/>
              )}
            </Row>
          </Card>
        </Col>
      )}
      {activeAnalysis && (
        <Col
          className={`xs-24 sm-24 md-24 xl-12  ${analysis?.data?.length > 0 ? styles.cardColumn : ''}`}
        >
          <Card
            title={t('analysis')}
            extra={
              <More
                href={navigateToAnalysisArchive({
                  categoryId: analysis?.categoryId,
                  subCategoryId: analysis?.subCategoryId,
                  instrument: symbol,
                })}
              />
            }
          >
            <Row
              className={mergeClass('center', styles.cardColumn)}
              data-testid="analysis_wrapper_section"
              gutter={[0, 20]}
            >
              {analysis?.data?.length > 0 ? (
                analysis?.data?.map((item, idx) => (
                  <Col className="xs-24 sm-24" key={idx}>
                    <PostCard
                      data={item}
                      direction="row"
                      lineWrapDescription={2}
                      lineWrapTitle={1}
                      mode="tinyAlign_secondFooter"
                      handelNavigate={() =>
                        navigateToNewsDetails({ id: item.id })
                      }
                    />
                  </Col>
                ))
              ) : (
                <EmptyList id='empty-list-post' />
              )}
            </Row>
          </Card>
        </Col>
      )}
    </Row>
  );
};

export default DesktopMode;
