import styles from 'public/styles/app/shared/info-tooltip.module.scss';
import { Tooltip } from 'react-kod';
import InfoIcon from './Icons/InfoIcon';
interface InfoTooltipProps {
  title: string;
}
const InfoTooltip = (props: InfoTooltipProps) => {
  return (
    <Tooltip wrapperClassName={styles.info_tooltip} title={props.title}>
      <InfoIcon size={16} />
    </Tooltip>
  );
};
export default InfoTooltip;
