import isNan from 'helpers/utils/isNan';
import { mergeClass, thousondSeparator } from 'helpers/utils/string';
import styles from 'public/styles/app/shared/data-list-with-checkbox.module.scss';
import { useTranslation } from 'react-i18next';
import { Checkbox } from 'react-kod';
interface IReturnData {
  label: string;
  value: number | null;
  e2eId?: string | null;
}
interface IReturnDataListProps {
  id: string;
  label: string;
  data: IReturnData[];
  checkboxState: any;
  toggleCheckbox: (id: string) => void;
  valueClass: string;
  color: string;
}

const DataListWithCheckbox: React.FC<IReturnDataListProps> = ({
  id,
  label,
  data,
  checkboxState,
  toggleCheckbox,
  valueClass,
  color,
}) => {
  const { t } = useTranslation();
  return (
    <ul className={styles.wrapper} data-e2e-id={label}>
      <Checkbox
        id={`${id}-chb`}
        onChange={() => toggleCheckbox(id)}
        checked={checkboxState}
      />
      <span
        style={
          {
            color: color,
          } as React.CSSProperties
        }
        className={mergeClass(styles['values-label'], styles[valueClass])}
      >
        {t(label)}
      </span>
      {data?.map(({ label: itemLabel, value, e2eId }, idx) => (
        <li key={idx} data-testid={`cell-${idx}`}>
          {!isNan(value as number) ? (
            <span
              style={
                {
                  color: color,
                } as React.CSSProperties
              }
              aria-label={itemLabel}
              className={styles[valueClass]}
              data-e2e-id={e2eId} 
            >{`${value && value > 0 ? '+' : ''}${thousondSeparator(
              value ?? 0
            )}%`}</span>
          ) : (
            '-'
          )}
        </li>
      ))}
    </ul>
  );
};

export default DataListWithCheckbox;
