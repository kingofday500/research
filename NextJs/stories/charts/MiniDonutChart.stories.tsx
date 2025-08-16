import { Meta, StoryObj } from '@storybook/react';
import MiniDonutChart from '../../modules/Shared/Components/Charts/MiniDonutChart';

const meta = {
  title: 'Charts/MiniDonutChart',
  component: MiniDonutChart,
  argTypes: {},
  parameters: {
    layout: 'centered',
  },
  tags: ['Chart', 'AssetChart'],
  args: {},
} satisfies Meta<typeof MiniDonutChart>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Sample: Story = {
  args: {
    id: 'asset-mini-chart',
    data: [10, 20, 30, 40, 50],
    width: 200,
    height: 200,
    labelXPosition: 0,
    labelYPosition: 0,
    isRealData: true,
  },
};
