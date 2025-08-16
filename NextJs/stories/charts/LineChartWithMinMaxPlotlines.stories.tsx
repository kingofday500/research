import { Meta, StoryObj } from '@storybook/react';
import LineChartWithMinMaxPlotlines from '../../modules/Shared/Components/Charts/LineChartWithMinMaxPlotlines';

const meta = {
  title: 'Charts/LineChartWithMinMaxPlotlines',
  component: LineChartWithMinMaxPlotlines,
  argTypes: {},
} satisfies Meta<typeof LineChartWithMinMaxPlotlines>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Sample: Story = {
  args: {
    seriesData: [
      { date: Date.now() - 3600000, value: 100 },
      { date: Date.now() - 2700000, value: 200 },
      { date: Date.now() - 1800000, value: 300 },
      { date: Date.now() - 900000, value: 400 },
      { date: Date.now(), value: 500 },
    ],
    isin: '1234567890',
    label: 'Label Example',
  },
};
