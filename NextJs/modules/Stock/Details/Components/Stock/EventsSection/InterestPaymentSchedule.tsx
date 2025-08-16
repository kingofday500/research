import { toPersianDate } from 'helpers/utils/date';
import { Calendar2, Clock, MessageText } from 'iconsax-react';
import EmptyList from 'modules/Shared/Components/EmptyList';
import { IDividendPayoutSchedules } from 'modules/Stock/Details/Models';
import styles from 'public/styles/app/stock/details/interest-payment-schedule.module.scss';
import ClockVector from './ClockVector';

const InterestPaymentSchedule = ({
  data,
}: {
  data: IDividendPayoutSchedules | undefined;
}) => {
  return (
    <div
      id="interest-payment-schedule"
      className={styles.interest_payment_schedule}
    >
      {data?.dateTime || data?.title ? (
        <div className="container">
          <ClockVector />
          <div className="content">
            <div className="date-time">
              <span>
                <Calendar2 color="var(--text)" />
                {toPersianDate(data?.dateTime ?? '')}
              </span>
              <span className="divider">|</span>
              <span>
                <Clock color="var(--text)" />
                {toPersianDate(data?.dateTime ?? '', {
                  hour: 'numeric',
                  minute: 'numeric',
                })}
              </span>
            </div>
            <div className="description">
              <MessageText color="var(--text)" />
              <span>{data?.title}</span>
            </div>
          </div>
        </div>
      ) : (
        <EmptyList />
      )}
    </div>
  );
};

export default InterestPaymentSchedule;
