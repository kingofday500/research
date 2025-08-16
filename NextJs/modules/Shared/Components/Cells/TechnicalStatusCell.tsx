import { useMemo } from 'react';

interface ITechnicalStatusProps {
  detectColorBy: any;
  text: string;
}
const TechnicalStatusCell = (props: ITechnicalStatusProps) => {
  const color = useMemo(() => {
    if (typeof props.detectColorBy === 'number') {
      if (props.detectColorBy > 0) return 'var(--green)';
      else if (props.detectColorBy < 0) return 'var(--red)';
      else return 'var(--text)';
    } else {
      switch (props.text) {
        case 'خرید قدرتمند':
        case 'خرید':
          return 'var(--green)';
        case 'فروش قدرتمند':
        case 'فروش':
          return 'var(--red)';
        default:
          return 'var(--text)';
      }
    }
  }, [props.detectColorBy]);
  return <span style={{ color: color }}>{props.text}</span>;
};
export default TechnicalStatusCell;
