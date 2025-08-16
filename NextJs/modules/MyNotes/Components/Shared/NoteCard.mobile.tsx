import { getTimeFromDateTime, toPersianDate } from 'helpers/utils/date';
import { ListNote } from 'modules/MyNotes/Model';
import CustomImage from 'modules/Shared/Components/CustomImage';
import ChevronLeftIcon from 'modules/Shared/Components/Icons/ChevronLeftIcon';
import styles from 'public/styles/app/my-notes/card-notes.adaptive.module.scss';
import { CSSProperties } from 'react';
interface INoteItem {
  style?: CSSProperties;
  data: ListNote;
  onSelect: () => void;
}
const NoteItemMobile = ({ data, style, onSelect }: INoteItem) => {
  return (
    <div
      className={styles.wrapper}
      style={style}
      onClick={onSelect}
      aria-label={data.title}
    >
      <div className={styles.main}>
        <CustomImage
          className={styles.icon}
          alt={data.alt}
          src={data.icon}
          width={32}
          height={32}
        />
        <div className={styles.texts}>
          <div className={styles.mainText}>
            <strong>{data.title}</strong>
            <time>
              {getTimeFromDateTime(data.createdAt)} |{' '}
              {toPersianDate(data.createdAt)}
            </time>
          </div>
          <p>{data.description}</p>
        </div>
      </div>
      <ChevronLeftIcon />
    </div>
  );
};
export default NoteItemMobile;
