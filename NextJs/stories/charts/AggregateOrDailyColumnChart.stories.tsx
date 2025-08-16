import { Meta, StoryObj } from '@storybook/react';
import AggregateOrDailyColumnChart from '../../modules/Shared/Components/Charts/AggregateOrDailyColumnChart';

const meta = {
  title: 'Charts/AggregateOrDailyColumnChart',
  component: AggregateOrDailyColumnChart,
  argTypes: {},

  tags: ['Chart', 'AssetChart'],
  args: {},
} satisfies Meta<typeof AggregateOrDailyColumnChart>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Sample: Story = {
  args: {
    data: [
      { date: Date.now(), sell: 1000, buy: 500 },
      { date: Date.now() + 1000000000, sell: 1200, buy: -300 },
      { date: Date.now() + 2000000000, sell: 1300, buy: 200 },
    ],
    loading: false,
    inputSelectPopupTargetId: 'popup-target',
    min: Date.now(),
    max: Date.now() + 2000000000,
    height: '100%',
    chartId: 'real_cashFlow_trend_chart',
  },
};
