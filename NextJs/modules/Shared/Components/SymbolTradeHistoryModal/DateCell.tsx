import { toPersianDate } from 'helpers/utils/date';
import { ArrowDown2, ArrowUp2 } from 'iconsax-react';

interface DateCelll {
  value: string;
  isSelected: boolean;
}
const DateCell = (props: DateCelll) => {
  return (
    <span className="date-cell">
      <span className='only-desktop'>
        {(props.isSelected ? <ArrowUp2 size={12} /> : <ArrowDown2 size={12} />)}
      </span>
      {toPersianDate(props.value)}
    </span>
  );
};
export default DateCell;
