import ManageNumber from 'modules/Shared/Components/ManageNumber';
import TextEllipsis from 'modules/Shared/Components/TextEllipsis';
import styles from 'public/styles/app/fund/compare/average.module.scss';
import { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';

const Average = ({
  data,
}: {
  data: {
    name: ReactNode;
    average: number;
    color: string;
  }[];
}) => {
  const { t } = useTranslation();

  return (
    <div id="avgs" className={styles.wrapper}>
      {data?.map((avr, idx) => {
        if (avr.average || avr.average !== 0) {
          return (
            <span
              key={idx}
              className={styles.avg}
              style={{
                borderRightColor: avr.color,
              }}
              data-testid="average-item"
            >
              {t('average')}{' '}
              <TextEllipsis as="span">{avr.name as string}</TextEllipsis>:
              <ManageNumber
                type='number'
                value={avr.average}
                option={{
                  suffix: '%',
                }}
              />
            </span>
          );
        }
      })}
    </div>
  );
};

export default Average;
