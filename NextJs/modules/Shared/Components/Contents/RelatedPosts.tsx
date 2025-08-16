import { navigateTo, navigateToPostDetails } from 'config/routes';
import PostCard from 'modules/Shared/Components/Card/PostCard';
import SliderHorizontal from 'modules/Shared/Components/SliderHorizontal';
import { TPost } from 'modules/Shared/Models/Posts';
import styles from 'public/styles/app/shared/posts/content-details.module.scss';
const RelatedPosts = ({ data, title }: { data: TPost[]; title: string }) => {

  const sliderItems = data?.map((item) => (
    <PostCard
      key={item.title}
      data={item}
      bg={'hover'}
      handelNavigate={() =>
        navigateToPostDetails({ baseUrl: navigateTo.analysis, id: item?.id })
      }
    />
  ));
  return data.length === 0 ? (
    <></>
  ) : (
    <div className={styles.wrapper_related_bulletins}>
      <h2>{title}</h2>
      <SliderHorizontal
        list={sliderItems ?? []}
        perView={1.5}
      // customBreakpoints={breakPoint}
      />
    </div>
  );
};

export default RelatedPosts;
