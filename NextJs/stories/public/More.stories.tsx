import type { Meta, StoryObj } from '@storybook/react';
import More from 'modules/Shared/Components/More';
// More on how to set up stories at: https://storybook.js.org/docs/writing-stories#default-export
const meta = {
  title: 'Public/More',
  component: More,
  parameters: {
    // Optional parameter to center the component in the Canvas. More info: https://storybook.js.org/docs/configure/story-layout
    layout: 'centered',
  },
  // This component will have an automatically generated Autodocs entry: https://storybook.js.org/docs/writing-docs/autodocs
  tags: ['More', 'Link', 'Button'],
  argTypes: {},
  args: {},
} satisfies Meta<typeof More>;

export default meta;
type Story = StoryObj<typeof meta>;

// More on writing stories with args: https://storybook.js.org/docs/writing-stories/args
export const Simple: Story = {
  args: {
    href: 'www.google.com',
    onClick: () => {
      console.log('clicked');
    }
  },
};
export const WithChildren: Story = {
  args: {
    href: 'www.google.com',
    onClick: () => {
      console.log('clicked');
    },
    children: 'Custom Text',
  },
};