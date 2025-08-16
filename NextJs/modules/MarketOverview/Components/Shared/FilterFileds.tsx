import styles from 'public/styles/app/market-overview/filter-fileds.module.scss';
import { ReactNode } from 'react';
import { Button, Switch } from 'react-kod';
type Props = {
  extraFilterField?: ReactNode;
  extraButton?: ReactNode | null;
  onChange: (checked: boolean) => void;
  checked: boolean;
  id: string;
  label: string;
};

const FilterFileds = ({
  extraFilterField,
  extraButton = null,
  label,
  onChange,
  checked,
  id,
}: Props) => {
  return (
    <div className={styles.filterFields} data-testid='filter-fileds'>
      {extraFilterField}
      <div className={styles.switchWrapper}>
        <Switch
        
          onChange={onChange}
          checked={checked}
          aria-label={label}
          id={id}
        />
        <span>{label}</span>
      </div>
      {extraButton}
    </div>
  );
};

export default FilterFileds;
