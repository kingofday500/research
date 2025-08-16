import { toPersianDate } from 'helpers/utils/date';
import { mergeClass } from 'helpers/utils/string';
interface IDateTime {
  engDateTime?: string;
  id?: string;
  className?: string;
  [key: string]: any;
}
const DateTime = ({ engDateTime, id, className, ...rest }: IDateTime) => {
  if (!engDateTime) return <span {...rest}>-</span>;
  const date = new Date(engDateTime);
  const pDate = toPersianDate(engDateTime);
  return (
    <div className={mergeClass('text-center', className)} id={id} {...rest}>
      <span>{pDate}</span>
      <time>-{`${date.getHours()}:${date.getMinutes()}`}</time>
    </div>
  );
};
export default DateTime;
