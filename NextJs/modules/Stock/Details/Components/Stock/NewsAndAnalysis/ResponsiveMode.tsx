import isFeatureConfirmed, { featuresEnum } from 'config/isFeatureConfirmed';
import {
  navigateTo,
  navigateToAnalysisArchive,
  navigateToNewsArchive,
  navigateToPostDetails,
} from 'config/routes';
import { mergeClass } from 'helpers/utils/string';
import PostCard from 'modules/Shared/Components/Card/PostCard';
import EmptyList from 'modules/Shared/Components/EmptyList';
import More from 'modules/Shared/Components/More';
import SliderHorizontal from 'modules/Shared/Components/SliderHorizontal';
import Title from 'modules/Shared/Components/Title';
import { TPostByCategory } from 'modules/Shared/Models/Posts';
import styles from 'public/styles/app/stock/details/index.module.scss';
import { useTranslation } from 'react-i18next';

const ResponsiveMode = ({
  news,
  analysis,
  symbol,
}: {
  news: TPostByCategory;
  analysis: TPostByCategory;
  symbol: string;
}) => {
  const { t } = useTranslation();
  const activeNews = isFeatureConfirmed(featuresEnum.news);
  const activeAnalysis = isFeatureConfirmed(featuresEnum.analysis);
  const newsItems = news?.data?.map((item) => (
    <PostCard
      key={item.title}
      data={item}
      // bg='hover'
      showExtraDate={false}
      handelNavigate={() =>
        navigateToPostDetails({ baseUrl: navigateTo.news, id: item?.id })
      }
    />
  ));
  const analysisItems = analysis?.data?.map((item) => (
    <PostCard
      key={item.title}
      data={item}
      // bg='hover'
      showExtraDate={false}
      handelNavigate={() =>
        navigateToPostDetails({ baseUrl: navigateTo.analysis, id: item?.id })
      }
    />
  ));

  return (
    <div className={mergeClass(styles.news_and_analysis_section_mobile,"only-mobile")}>
      {activeNews && (
        <div>
          {' '}
          <div className={styles.title}>
            <Title as="h3" children="news" />
            <More
              href={navigateToNewsArchive({
                categoryId: news?.categoryId,
                subCategoryId: news?.subCategoryId,
                instrument: symbol,
              })}
            />
          </div>
          <section>
            {news?.data?.length ? (
              <SliderHorizontal list={newsItems ?? []} perView={2.5} />
            ) : (
              <div>
                {' '}
                <EmptyList />
              </div>
            )}
          </section>
        </div>
      )}
      {activeAnalysis && (
        <div>
          {' '}
          <div className={styles.title}>
            <Title as="h3" children="analysis" />
            <More
              href={navigateToAnalysisArchive({
                categoryId: analysis?.categoryId,
                subCategoryId: analysis?.subCategoryId,
                instrument: symbol,
              })}
            />
          </div>
          <section>
            {analysis?.data?.length ? (
              <SliderHorizontal list={analysisItems ?? []} perView={2.5} />
            ) : (
              <div>
                {' '}
                <EmptyList />
              </div>
            )}
          </section>
        </div>
      )}
    </div>
  );
};

export default ResponsiveMode;
