import { mergeClass } from 'helpers/utils/string';
import styles from 'public/styles/app/shared/label-item.module.scss';

type Props = {
  label: string | JSX.Element;
  color: string;
  className?:string;
};

const LabelItem = ({ label, color ,className}: Props) => {
  return (
    <div className={className ?  mergeClass(styles.labelItem, className) : styles.labelItem}>
      <span
        className={styles.indicator}
        style={{ backgroundColor: color }}
      ></span>
      {label}
    </div>
  );
};

export default LabelItem;
