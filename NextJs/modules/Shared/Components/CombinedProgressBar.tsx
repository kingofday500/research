import { mergeClass } from 'helpers/utils/string';
import classes from 'public/styles/app/shared/combined-progress-bars.module.scss';
import { Tooltip } from 'react-kod';
import { IProgressItem } from '../Models/Progress';
interface IProgressBarsOnlyProps {
  className?: string;
  height: number;
  items: IProgressItem[];
}

const CombinedProgressBars = ({
  className,
  height,
  items,
}: IProgressBarsOnlyProps) => {
  return (
    <div
      className={mergeClass(classes.combinedProgress, className)}
      style={{ height }}
    >
      {items.map((item, idx) =>
        item.disableTooltip ? (
          <div
            key={idx}
            style={{ width: `${item.percent}%`, backgroundColor: item.color }}
            title={item.title}
            className={mergeClass(classes.item, item.className)}
          ></div>
        ) : (
          <div
            key={idx}
            style={{
              width: `${item.percent}%`,
              backgroundColor: item.color,
              height,
            }}
            title={item.title}
            className={mergeClass(classes.item, item.className)}
          >
            <Tooltip
              className={classes.tooltip}
              title={item.customTooltip ?? item.percent}
            >
              <span> </span>
            </Tooltip>
          </div>
        )
      )}
    </div>
  );
};

export default CombinedProgressBars;
