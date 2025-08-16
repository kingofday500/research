// src/components/PresentationNumber.tsx
import styles from 'public/styles/app/shared/manage-number.module.scss';
import { OptionsManageNumber } from '../../Models/index';

interface Props {
  value: string | null;
  options: OptionsManageNumber;
}

const PresentationNumber = ({ value, options }: Props) => {
  return (
    <div
      className={styles['manage-number-separation']}
      data-testid="PresentationNumber-number"
    >
      {options.suffix ? (
        <span
          className={styles['manage-number-separation_prefix']}
          data-testid="PresentationNumber-suffix"
        >
          {options.suffix}
        </span>
      ) : null}
      <span
        className={styles['manage-number-separation_number']}
        data-testid="PresentationNumber-value"
      >
        {value}
      </span>
      {options.prefix ? (
        <span
          className={styles['manage-number-separation_currency']}
          data-testid="PresentationNumber-prefix"
        >
          {options.prefix}
        </span>
      ) : null}
    </div>
  );
};

export default PresentationNumber;