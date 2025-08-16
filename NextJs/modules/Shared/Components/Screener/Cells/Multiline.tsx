import { mergeClass } from 'helpers/utils/string';
import styles from 'public/styles/app/shared/screener/cells/multiline.module.scss';
const Multiline = ({ value }: { value: any }) => {
  return (
    <div className={mergeClass(styles.multiline)}>
      {typeof value !== 'undefined' && value !== null
        ? (Array.isArray(value) ? value : value.split(',')).map(
            (v: string, idx: number) => <p key={idx}>{v}</p>
          )
        : '-'}
    </div>
  );
};
export default Multiline;
