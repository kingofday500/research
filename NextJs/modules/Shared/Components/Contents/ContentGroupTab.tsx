import { TCategories } from 'modules/Shared/Models/Posts';
import styles from 'public/styles/app/shared/posts/contents.module.scss';
import { Tab, Tabs } from 'react-kod';
import More from '../More';
import Title from '../Title';
import ContentGroup from './ContentGroup';

const ContentGroupTab = ({
  data,
  handleNavigate,
  afterChange,
  navigateBaseUrlDetails = '#',
  apiCallUrl,
}: {
  data: TCategories;
  handleNavigate: (id: number) => void;
  afterChange: (key: string) => void;
  navigateBaseUrlDetails: string;
  apiCallUrl: string;
}) => {
  return (
    <div className={styles['content-group-tab']}>
      <div className={styles['title-with-link']}>
        <Title as="h2" size={'x-extra-large'}>
          {data.name}
        </Title>
        <More onClick={() => handleNavigate(data.id)} />
      </div>
      <Tabs
        afterChange={(key) => afterChange(key)}
        variant="pill"
        defaultActiveTab={
          data.subCategories?.length ? data.subCategories[0].id.toString() : '1'
        }
      >
        {data.subCategories?.map((item, idx) => (
          <Tab key={item.id.toString()} tabKey={item.id.toString()} title={item.name}>
            <ContentGroup
              data={item.posts}
              isPreLoadedData={idx === 0 && Array.isArray(item.posts)}
              subCategoryId={item.id}
              apiCallUrl={apiCallUrl}
              navigateBaseUrlDetails={navigateBaseUrlDetails}
            />
          </Tab>
        ))}
      </Tabs>
    </div>
  );
};

export default ContentGroupTab;
