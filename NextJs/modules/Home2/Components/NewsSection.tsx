import {
  navigateTo,
  navigateToNewsArchive,
  navigateToPostDetails,
} from 'config/routes';
import { DocumentText } from 'iconsax-react';
import PostCard from 'modules/Shared/Components/Card/PostCard';
import More from 'modules/Shared/Components/More';
import styles from 'public/styles/app/home2/news.module.scss';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Spinner, Tab, Tabs } from 'react-kod';
import SliderHorizontal from '../../Shared/Components/SliderHorizontal';
import useNewsSection from '../Hooks/useNews';
import EmptyList from 'modules/Shared/Components/EmptyList';
import Container from 'modules/Shared/Components/Container';

const NewsSection = () => {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState<undefined | string>();
  const { ref, data, loading } = useNewsSection(setActiveTab)
  const activeTaData = data?.find(
    (item) => item.categoryName === data?.[0]?.categoryName
  );
  return (
    <Container ref={ref} className={styles.news}>
      <div
        className={styles.container}
      >
        <div className={styles.header}>
          <div className={styles.texts}>
            <DocumentText color="var(--blue)" variant="Bold" size={48} />
            <p className={styles.title}>
              {t('news')} {t('chosen')}
            </p>
          </div>
          <More
            href={navigateToNewsArchive({
              categoryId: Number(activeTaData?.categoryId),
              subCategoryId: Number(activeTaData?.subCategoryId),
            })}
          />
        </div>
        {data && !loading ?
          <Tabs
            variant="pill"
            onChange={(value) => setActiveTab(value)}
            activeTab={activeTab ?? ''}
          >
            {data
              ?.filter((item) => item.categoryName)
              ?.map((tabNews) => {
                const sliderItems = tabNews?.data?.map((item) => (
                  <PostCard
                    key={item.title}
                    data={item}
                    imageSize={[326, 200]}
                    handelNavigate={() =>
                      navigateToPostDetails({
                        baseUrl: navigateTo.news,
                        id: item?.id,
                      })
                    }
                  />
                ));
                return (
                  <Tab
                    key={tabNews?.categoryName ?? ''}
                    title={tabNews?.categoryName}
                    tabKey={tabNews?.categoryName ?? ''}
                  >
                    {sliderItems.length > 0 ? <SliderHorizontal list={sliderItems} /> : <EmptyList />}
                  </Tab>
                );
              })}
          </Tabs>
          :
          <div className='w-100 center'>
            <Spinner />
          </div>
        }
      </div>
    </Container>
  );
};

export default NewsSection;
