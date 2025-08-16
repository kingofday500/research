import styles from 'public/styles/app/shared/range-buttons.module.scss';
import { useTranslation } from 'react-i18next';
import { Button } from 'react-kod';
import { ChartRangeType } from '../Models';
import { mergeClass } from 'helpers/utils/string';
interface RangeButtonsProps {
  range: ChartRangeType | null;
  ranges?: { key: ChartRangeType; disabled?: boolean }[];
  onClick: (r: ChartRangeType) => void;
}
const RangeButtons = ({ range, onClick, ranges }: RangeButtonsProps) => {
  const { t } = useTranslation();
  return (
    <div className={mergeClass('ranges', styles.rangeButtons)}>
      {ranges?.map((x, idx) => (
        <Button
          variant={range === x.key ? 'solid' : 'link'}
          className={`btn-range ${range === x.key ? 'active' : ''}`}
          key={idx}
          onClick={() => onClick(x.key)}
          disabled={x.disabled}
        >
          {t(x.key)}
        </Button>
      ))}
    </div>
  );
};
export default RangeButtons;
