import { navigateToPostDetails } from 'config/routes';
import useApi from 'modules/Shared/Hooks/useApi';
import { TPost } from 'modules/Shared/Models/Posts';
import styles from 'public/styles/app/shared/posts/contents.module.scss';
import { Col, Row, Spinner } from 'react-kod';
import PostCard from '../Card/PostCard';
import EmptyList from '../EmptyList';

const ContentGroup = ({
  data,
  subCategoryId,
  navigateBaseUrlDetails,
  apiCallUrl,
  isPreLoadedData,
}: {
  data: TPost[];
  subCategoryId?: number;
  navigateBaseUrlDetails: string;
  apiCallUrl: string;
  isPreLoadedData: boolean;
}) => {
  const [_, isLoading, res] = useApi<TPost[]>({
    autoGetUrl: isPreLoadedData
      ? undefined
      : `${apiCallUrl}?subCategoryId=${subCategoryId}`,
  });

  return (
    <div id="content-group">
      {Number(data?.length) !== 0 || Number(res?.length) > 0 ? (
        isLoading ? (
          <div className="center" style={{ minHeight: '650px' }}>
            <Spinner />
          </div>
        ) : (
          <>
            <Row gutter={[20, 20]}>
              {(data?.length > 0 ? data : res)?.slice(0, 3).map((item, idx) => (
                <Col key={idx} className="xs-24 sm-24 xl-8">
                  <PostCard
                    data={item}
                    direction="column"
                    handelNavigate={() =>
                      navigateToPostDetails({
                        baseUrl: navigateBaseUrlDetails,
                        id: item.id,
                      })
                    }
                  />
                </Col>
              ))}
            </Row>
            <div className={styles.wrapper_tiny_items}>
              {(data?.length > 0 ? data : res)?.slice(4, 7).map((item, idx) => (
                <PostCard
                  key={idx}
                  className={styles.card_tiny_contentGroup}
                  data={item}
                  mode="tiny"
                  handelNavigate={() =>
                    navigateToPostDetails({
                      baseUrl: navigateBaseUrlDetails,
                      id: item.id,
                    })
                  }
                />
              ))}
            </div>
          </>
        )
      ) : (
        <EmptyList />
      )}
    </div>
  );
};
export default ContentGroup;
