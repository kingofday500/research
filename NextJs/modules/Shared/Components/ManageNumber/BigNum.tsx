import { IFormatNumberOption, formatNumber, mergeClass } from 'helpers/utils/string';
import styles from 'public/styles/app/shared/manage-number.module.scss';
import { Tooltip } from 'react-kod';
import { IBaseProps } from '.';
import PresentationNumber from './PresentationNumber';
import { getNumberColorClass } from './utils';

type Props = {
  option?: IFormatNumberOption;
  className?: string;
  tooltipPrefix?: string;
  directionTooltip?: 'top' | 'bottom';
}&IBaseProps;

const BigNumComponent = ({
  value,
  option,
  directionTooltip = 'top',
  tooltipPrefix,
  className,
  redGreenColor,
  ...rest
}: Props) => {
  const colorClass = getNumberColorClass(value, redGreenColor);
  const finalClassName = mergeClass(className, styles['manage-number'], [colorClass.length > 0, colorClass]);

  return (
    <div
      className={finalClassName}
      data-value={value}
      data-testid="manage-number"
      {...rest}
    >
      <Tooltip
        direction={directionTooltip}
        title={formatNumber(value, {
          ...option,
          lang: 'fa',
          prefix: tooltipPrefix ?? option?.prefix ?? "",
        })?.toString()}
      >
        <PresentationNumber options={option ?? {}} value={formatNumber(value, { ...option, prefix: '' })} />
      </Tooltip>

    </div>
  );
};

export default BigNumComponent;