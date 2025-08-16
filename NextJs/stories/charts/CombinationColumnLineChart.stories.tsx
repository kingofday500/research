import { Meta, StoryObj } from '@storybook/react';
import CombinationColumnLineChart from '../../modules/Shared/Components/Charts/CombinationColumnLineChart';

const meta = {
  title: 'Charts/CombinationColumnLineChart',
  component: CombinationColumnLineChart,
  argTypes: {},
  tags: ['Chart', 'AssetChart'],
  args: {},
} satisfies Meta<typeof CombinationColumnLineChart>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Sample: Story = {
  args: {
    loading: false,
    min: new Date('2023-01-01').getTime(),
    max: new Date('2023-01-03').getTime(),
    height: 400,
    chartId: 'combination-column-line-chart',
    data: [
      {
        date: new Date('2023-01-01').getTime(),
        totalValue: 1000,
        totalCount: 200,
      },
      {
        date: new Date('2023-01-02').getTime(),
        totalValue: 1500,
        totalCount: 250,
      },
      {
        date: new Date('2023-01-03').getTime(),
        totalValue: 800,
        totalCount: 150,
      },
    ],
  },
};
