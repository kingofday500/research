import type { Meta, StoryObj } from '@storybook/react';
import DateOffsetCell from 'modules/Shared/Components/Cells/DateOffsetCell';
// More on how to set up stories at: https://storybook.js.org/docs/writing-stories#default-export
const meta = {
  title: 'Cells/DateAndOffset',
  component: DateOffsetCell,
  parameters: {
    // Optional parameter to center the component in the Canvas. More info: https://storybook.js.org/docs/configure/story-layout
    layout: 'centered',
  },
  // This component will have an automatically generated Autodocs entry: https://storybook.js.org/docs/writing-docs/autodocs
  tags: ['Cell', 'Date', 'Offset'],
  argTypes: {},
  args: {},
} satisfies Meta<typeof DateOffsetCell>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Sample: Story = {
  args: {
    date: '2011-08-14',
  },
  render: (args) => {
    return <DateOffsetCell {...args} />;
  },
};
