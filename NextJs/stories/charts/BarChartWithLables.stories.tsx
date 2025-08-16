import { Meta, StoryObj } from '@storybook/react';
import BarChartWithLables from '../../modules/Shared/Components/Charts/BarChartWithLables';

const meta = {
  title: 'Charts/BarChartWithLables',
  component: BarChartWithLables,
  argTypes: {},

  tags: ['Chart', 'AssetChart'],
  args: {},
} satisfies Meta<typeof BarChartWithLables>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Sample: Story = {
  args: {
    isin: '123456',
    seriesData: [
      { title: 'صنعت', value: 75, color: 'red' },
      { title: 'بورس', value: 50, color: 'green' },
      { title: 'فرابورس', value: 25, color: 'blue' },
    ],
  },
};
