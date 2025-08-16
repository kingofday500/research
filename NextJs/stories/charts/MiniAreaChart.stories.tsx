import { Meta, StoryObj } from '@storybook/react';
import MiniAreaChart from '../../modules/Shared/Components/Charts/MiniAreaChart';

const meta = {
  title: 'Charts/MiniAreaChart',
  component: MiniAreaChart,
  parameters: {
    layout: 'centered',
  },
  argTypes: {},
} satisfies Meta<typeof MiniAreaChart>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Sample: Story = {
  args: {
    id: 'default',
    data: ['12:00|100', '12:30|105', '13:00|110', '13:30|95', '14:00|120'],
    comparisonCriteriaValue: 100,
  },
};
