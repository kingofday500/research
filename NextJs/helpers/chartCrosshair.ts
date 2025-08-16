import highstock from 'highcharts/highstock';
import { Theme } from 'modules/Shared/Models';
const chartCrosshair = (
  theme: Theme
): highstock.AxisCrosshairOptions | undefined => ({
  dashStyle: 'Dash',
  color: 'var(--border)',
  width: 1,
  zIndex: 999,
});
export default chartCrosshair;
