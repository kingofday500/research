// Type
import { DetailsType } from '../models';
// Components
import styles from 'public/styles/app/release-note/index.module.scss';
import { Badge } from 'react-kod';

type Props = {
  item: DetailsType;
};
const DetailsCard = ({ item }: Props) => {
  const handelLabelType = (type: number) => {
    const sources: { [key: string]: string } = {
      1: 'ویژگی جدید',
      2: 'رفع باگ',
      3: 'بهبود',
    };
    return sources[type];
  };

  const handelColorType = (type: number) => {
    const sources: { [key: string]: string } = {
      1: 'orange',
      2: 'green',
      3: 'purple',
    };
    return sources[type];
  };

  return (
    <article className={styles.release_note_wrapper_details}>
      <div
        className={`${styles.wrapper_Badge} ${styles[handelColorType(item.type)]}`}
      >
        <Badge>{handelLabelType(item.type)}</Badge>
      </div>
      <div
        className={styles.release_note_details}
        dangerouslySetInnerHTML={{ __html: item.htmlContent }}
      />
    </article>
  );
};

export default DetailsCard;
