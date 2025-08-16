import ChevronDownIcon from 'modules/Shared/Components/Icons/ChevronDownIcon';
import ChevronUpIcon from 'modules/Shared/Components/Icons/ChevronUpIcon';
import { OptionStatusType } from 'modules/Stock/Details/Models/OptionDueDate';
import styles from 'public/styles/app/stock/details/option-due-date.module.scss';

const OptionStatus = ({ type }: { type: OptionStatusType }) => {
  switch (type) {
    case 0:
      return (
        <div className={styles.optionStatusITM}>
          <ChevronUpIcon className='only-desktop' size={25} color="var(--green)" strokeWidth={2.5} />
          <div>ITM</div>
        </div>
      );
    case 1:
      return (
        <div className={styles.optionStatusATM}>
          <div className={styles.rowIcon}></div>
          <div>ATM</div>
        </div>
      );
    case 2:
      return (
        <div className={styles.optionStatusOTM}>
          <ChevronDownIcon className='only-desktop' size={25} color="var(--red)" strokeWidth={2.5} />
          <div>OTM</div>
        </div>
      );
    default:
      return <div>cff</div>;
  }
};

export default OptionStatus;
