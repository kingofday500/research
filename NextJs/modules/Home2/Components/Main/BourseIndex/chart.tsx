import { useBourseIndex } from 'modules/Home2/Hooks/Main/useBourseIndex';
import ColoredLineChart from 'modules/Shared/Components/Charts/ColoredAreaSplineChart';

export const Chart = () => {
  const { data, loading, isMobile } = useBourseIndex();
  return (
    <ColoredLineChart
      data={data?.data ?? []}
      marketTrend={data?.marketTrend}
      visibleXAxis={isMobile ? false : true}
      visibleYAxis={isMobile ? false : true}
      id="bourse-index"
      height={isMobile?35:130}
      mobileHeight={35}
      noData={!data?.data.length}
      loading={loading}
      hasLiveData={true}
      showYAxisWithFactor
    />
  );
};
