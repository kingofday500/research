import { Meta, StoryObj } from '@storybook/react';
import SimpleHighChart from 'modules/Shared/Components/Charts/SimpleHighChart';

const meta = {
  title: 'Charts/SimpleHighChart',
  component: SimpleHighChart,
  parameters: {
    layout: 'centered',
  },
  argTypes: {},
} satisfies Meta<typeof SimpleHighChart>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Sample: Story = {
  args: {
    id: 'simple',
    height: 450,
    loading: false,
    series: [
      {
        type: 'area',
        lineWidth: 2,
        data: [
          [1731130260000, -12438357696],
          [1731130320000, -24103799824],
          [1731130380000, -58432882215],
          [1731130440000, -50474154295],
          [1731130500000, 1343815270],
          [1731130560000, 135775832094],
          [1731130620000, 19926619132],
          [1731130680000, -103882311735],
          [1731130740000, -112722426910],
          [1731130800000, -70870385143],
        ],
      },
    ],
  },
};
