import type { Meta, StoryObj } from '@storybook/react';
import CustomNumberInput from 'modules/Shared/Components/CustomNumberInput';
// More on how to set up stories at: https://storybook.js.org/docs/writing-stories#default-export
const meta = {
  title: 'Inputs/CustomNumberInput',
  component: CustomNumberInput,
  parameters: {
    // Optional parameter to center the component in the Canvas. More info: https://storybook.js.org/docs/configure/story-layout
    layout: 'centered',
  },
  // This component will have an automatically generated Autodocs entry: https://storybook.js.org/docs/writing-docs/autodocs
  tags: ['Input', 'Number'],
  argTypes: {},
  args: {},
} satisfies Meta<typeof CustomNumberInput>;

export default meta;
type Story = StoryObj<typeof meta>;

// More on writing stories with args: https://storybook.js.org/docs/writing-stories/args
export const Sample: Story = {
  args: {
    value: '1000',
    onChange(v) {},
  },
};
