import { checkIfToday } from 'helpers/utils/date';
import { mergeClass } from 'helpers/utils/string';
import CustomImage from 'modules/Shared/Components/CustomImage';
import CustomLink from 'modules/Shared/Components/CustomLink';
import LockedStatus from 'modules/Shared/Components/StatusLock';
import TextEllipsis from 'modules/Shared/Components/TextEllipsis';
import useManegeAltImage from 'modules/Shared/Hooks/useManegeAltImage';
import styles from '/public/styles/app/market-overview/upcoming-event/upcoming-event-card.module.scss';

type Tprops = {
  data: {
    name: string;
    icon: string;
    content: string;
    date: string;
    isOpen: boolean;
  };
  headerLink?: string;
  contentLink?: string;
  disableStartTimeLine?: boolean;
  disableEndTimeLine?: boolean;
};

const UpComingEventCard = ({
  data,
  headerLink = '#',
  contentLink = '#',
  disableStartTimeLine,
  disableEndTimeLine,
}: Tprops) => {
  const manageAlt = useManegeAltImage('stock');

  return (
    <div className={styles.wrapper}>
      <div className={styles.main_card}>
        <div className={styles.main_card_header}>
          <CustomLink href={headerLink} target={'_self'}>
            <CustomImage
              avatar
              src={data?.icon}
              width={24}
              height={24}
              alt={manageAlt(data?.name)}
            />
            <span className={styles.label}>{data?.name}</span>
            <LockedStatus
              isLock={typeof data?.isOpen === 'boolean' && !data?.isOpen}
            />
          </CustomLink>
        </div>
        <div className={styles.main_card_content}>
          <CustomLink href={contentLink} target="_blank">
            <TextEllipsis lineClamp={4}>{data?.content}</TextEllipsis>
          </CustomLink>
        </div>
      </div>
      <div className={styles.main_card_timeline}>
        <div className={styles.timeline_shapes}>
          <span
            className={mergeClass(styles.timeline_shapes_line, [
              !!disableStartTimeLine,
              styles.hide_start,
            ])}
          />
          <span className={styles.timeline_shapes_circle} />
          <span
            className={mergeClass(styles.timeline_shapes_line, [
              !!disableEndTimeLine,
              styles.hide_end,
            ])}
          />
        </div>
        <div className={styles.timeline_date}>{checkIfToday(data?.date)}</div>
      </div>
    </div>
  );
};

export default UpComingEventCard;
