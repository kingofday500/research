import type { Meta, StoryObj } from '@storybook/react';
import NegativePositiveProgress from 'modules/Shared/Components/Cells/NegativePositiveProgressCell';
// More on how to set up stories at: https://storybook.js.org/docs/writing-stories#default-export
const meta = {
  title: 'Cells/NegativePositiveProgress',
  component: NegativePositiveProgress,
  parameters: {
    // Optional parameter to center the component in the Canvas. More info: https://storybook.js.org/docs/configure/story-layout
    layout: 'centered',
  },
  // This component will have an automatically generated Autodocs entry: https://storybook.js.org/docs/writing-docs/autodocs
  tags: ['Cell', 'Progress', 'Negative', 'Positive'],
  argTypes: {},
  args: {},
} satisfies Meta<typeof NegativePositiveProgress>;

export default meta;
type Story = StoryObj<typeof meta>;

// More on writing stories with args: https://storybook.js.org/docs/writing-stories/args
export const Sample: Story = {
  args: {
    negative: {
      max: 10,
      value: 8,
    },
    positive: {
      max: 12,
      value: 10,
    },
  },
  render: (args) => {
    return (
      <div style={{ width: 200 }}>
        <NegativePositiveProgress {...args} />
      </div>
    );
  },
};
