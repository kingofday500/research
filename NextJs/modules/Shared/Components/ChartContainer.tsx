import detectingIsMobile from 'helpers/utils/detectingIsMobile';
import React, {
  MouseEventHandler,
  ReactNode,
  useLayoutEffect,
  useMemo,
  useState
} from 'react';
import { useTranslation } from 'react-i18next';
import { Spinner } from 'react-kod';
import EmptyBarChart from './EmptyBarChart';
import EmptyPieChart from './EmptyPieChart';

enum EmptyCompType {
  Pie = 1,
  Bar = 2,
}
type EmptyProps = {
  type: EmptyCompType;
  size?: 'small' | 'default' | number;
  noText?: boolean;
};
export interface ChartContainerProps {
  id: string;
  loading: boolean;
  width?: number | string;
  text?: ReactNode;
  height?: number | string;
  mobileHeight?: number | string;
  noData?: boolean;
  noDataText?: string;
  className?: string;
  empty?: EmptyProps | ReactNode;
  onMouseEnter?: MouseEventHandler<HTMLDivElement>;
  onMouseLeave?: MouseEventHandler<HTMLDivElement>;
}
const ChartContainer = ({
  id,
  loading,
  text,
  empty,
  className,
  noData = false,
  height = 300,
  mobileHeight,
  width = '100%',
  onMouseEnter,
  onMouseLeave,
}: ChartContainerProps) => {
  const { t } = useTranslation();
  const [detectedMobile, setDetectedMobile] = useState(true);


  const EmptyComp = useMemo(() => {
    if (!empty)
      return (
        <EmptyBarChart
          size={detectedMobile ? 36 : 'default'}
          text={t('noDataToShow')}
          textColor={'var(--gray)'}
        />
      );
    if (React.isValidElement(empty)) return empty as ReactNode;
    let emptyInfo = empty as EmptyProps;
    switch (emptyInfo.type) {
      case EmptyCompType.Pie:
        return <EmptyPieChart size={160} />;
      default:
        return (
          <EmptyBarChart
            size={emptyInfo.size ? emptyInfo.size : detectedMobile ? 36 : 'default'}
            text={emptyInfo.noText ? '' : t('noDataToShow')}
            textColor={'var(--gray)'}
          />
        );
    }
  }, [empty]);

  useLayoutEffect(() => {
    setDetectedMobile(detectingIsMobile());
  }, []);

  return (
    <>
      <div id={id}
        data-testid={id}
        className={className}
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
        style={{
          display: loading || noData ? 'none' : 'flex',
          height: height,
          width,
          maxWidth: '100%',
          ...(detectedMobile && mobileHeight
            ? {
              height: mobileHeight,
            }
            : {}),
        }} />
      <div
        className="chart-loader"
        style={{
          height: height,
          width: width,
          justifyContent: 'center',
          alignItems: 'center',
          display: loading ? 'flex' : 'none',
          ...(detectedMobile && mobileHeight
            ? {
              height: mobileHeight,
            }
            : {}),
        }}
      >
        <Spinner />
        {text}
      </div>
      <div
        className={`chart-loader empty-${id}`}
        style={{
          width,
          height: height ?? '100%',
          justifyContent: 'center',
          alignItems: 'center',
          display: noData && !loading ? 'flex' : 'none',
        }}
      >
        {noData && !loading && EmptyComp}
      </div>
    </>
  );
};
export default ChartContainer;
