import type { Meta, StoryObj } from '@storybook/react';
import RangeButtons from 'modules/Shared/Components/RangeButtons';
import { ChartRangeType } from 'modules/Shared/Models';
// More on how to set up stories at: https://storybook.js.org/docs/writing-stories#default-export
const meta = {
  title: 'Buttons/RangeButtons',
  component: RangeButtons,
  parameters: {
    // Optional parameter to center the component in the Canvas. More info: https://storybook.js.org/docs/configure/story-layout
    layout: 'centered',
  },
  // This component will have an automatically generated Autodocs entry: https://storybook.js.org/docs/writing-docs/autodocs
  tags: ['Button', 'Filter', 'RangeButtons'],
  argTypes: {},
  args: {},
} satisfies Meta<typeof RangeButtons>;

export default meta;
type Story = StoryObj<typeof meta>;

// More on writing stories with args: https://storybook.js.org/docs/writing-stories/args
export const Simple: Story = {
  args: {
    ranges: [
      {
        key: ChartRangeType.OneMonth,
      },
      {
        key: ChartRangeType.SixMonths,
      },
      {
        key: ChartRangeType.OneYear,
      },
    ],
    range: ChartRangeType.OneMonth,
    onClick(r) {
      console.log(r);
    },
  },
};
