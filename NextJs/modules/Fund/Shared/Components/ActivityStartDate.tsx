import { convertToDateTime, toPersianDate } from 'helpers/utils/date';
import { Cake } from 'iconsax-react';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import BoxItem from '../../../Shared/Components/BoxItem';

interface StateProps {
  lifeTime: number | null;
  instrumentStartDate: string;
}
const ActivityStartDate = ({
  startDate,
  instrumentIsIn,
}: {
  startDate: string;
  instrumentIsIn?: string;
}) => {
  const { t } = useTranslation();

  const [state, setState] = useState<StateProps>({
    instrumentStartDate: startDate as string,
    lifeTime: null,
  });
  useEffect(() => {
    setState((s) => ({
      ...s,
      lifeTime: startDate
        ? Math.floor(
            (new Date().getTime() - convertToDateTime(startDate)!.getTime()) /
              (30 * 24 * 3600 * 1000)
          )
        : null,
    }));
  }, [instrumentIsIn]);
  return (
    <BoxItem
      value={toPersianDate(convertToDateTime(state?.instrumentStartDate))}
      extraData={
        state?.lifeTime === null
          ? '-'
          : state.lifeTime! > 11
            ? `(${Math.floor(state.lifeTime! / 12)} ${t('year')})`
            : `(${state.lifeTime} ${t('month')})`
      }
      title={t('activityStartDate')}
      icon={<Cake size={30} />}
    />
  );
};

export default ActivityStartDate;
