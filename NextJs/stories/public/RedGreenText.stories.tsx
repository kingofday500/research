import type { Meta, StoryObj } from '@storybook/react';
import RedGreenText from 'modules/Shared/Components/RedGreenText';
// More on how to set up stories at: https://storybook.js.org/docs/writing-stories#default-export
const meta = {
  title: 'Public/RedGreenText',
  component: RedGreenText,
  parameters: {
    // Optional parameter to center the component in the Canvas. More info: https://storybook.js.org/docs/configure/story-layout
    layout: 'centered',
  },
  // This component will have an automatically generated Autodocs entry: https://storybook.js.org/docs/writing-docs/autodocs
  tags: ['Text', 'Colored',"Red","Green"],
  argTypes: {
  },
  args: {
  },
} satisfies Meta<typeof RedGreenText>;

export default meta;
type Story = StoryObj<typeof meta>;

// More on writing stories with args: https://storybook.js.org/docs/writing-stories/args
export const Green: Story = {
  args: {
    children: 'Some Text',
    value: 200,
    title: 'Some title',
  },
};
export const Red: Story = {
  args: {
    children: 'Some Text',
    value: -250,
    title: 'Some title',
  },
};
