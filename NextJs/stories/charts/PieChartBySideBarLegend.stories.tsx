import { Meta, StoryObj } from '@storybook/react';
import PieChartBySideBarLegend from '../../modules/Shared/Components/Charts/PieChartBySideBarLegend';
const meta = {
  title: 'Charts/PieChartBySideBarLegend',
  component: PieChartBySideBarLegend,
  argTypes: {},

  tags: ['Chart', 'AssetChart'],
  args: {},
} satisfies Meta<typeof PieChartBySideBarLegend>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Sample: Story = {
  args: {
    id: 'test1',
    title: 'topOnePercentShareholders',
    data: [
      {
        key: 'اول',
        value: 12.05,
        extraValue: 93994768825,
      },
      {
        key: 'دوم',
        value: 7.88,
        extraValue: 61502186963,
      },

      {
        key: 'سوم',
        value: 3.05,
        extraValue: 23867471847,
      },
    ],
  },
};
