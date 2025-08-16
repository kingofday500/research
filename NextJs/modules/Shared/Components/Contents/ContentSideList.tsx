import { Card } from 'react-kod';
import CustomImage from '../CustomImage';
import More from '../More';
import TextEllipsis from '../TextEllipsis';
import styles from 'public/styles/app/shared/posts/content-side-list.module.scss';

interface IContetnSideList {
  title: string;
  image: string;
  [key: string]: any;
}
const ContentSideList = ({
  data,
  title,
}: {
  data: IContetnSideList[];
  title: string;
}) => {
  return (
    <div id={styles['content-side-list']}>
      <Card title={title} extra={<More href="#" />}>
        <ul className={styles['side-news']}>
          {data?.map((item, idx) => (
            <li key={idx}>
              <span>{idx + 1}</span>
              <CustomImage
                alt={item.title}
                width={24}
                height={24}
                src={item.image}
              />
              <span>
                <TextEllipsis children={item.title} />
              </span>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
};

export default ContentSideList;
