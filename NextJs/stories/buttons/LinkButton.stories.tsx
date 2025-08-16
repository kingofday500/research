import type { Meta, StoryObj } from '@storybook/react';
import LinkButton from 'modules/Shared/Components/LinkButton';
import { ButttonVariant } from 'react-kod';
const variants = [
  'solid',
  'secondary',
  'tab',
  'link',
  'square',
  'circle',
  'secondary-square',
  'secondary-circle',
  'gray',
  'ghost',
  'link-gray',
];
// More on how to set up stories at: https://storybook.js.org/docs/writing-stories#default-export
const meta = {
  title: 'Buttons/LinkButton',
  component: LinkButton,
  parameters: {
    // Optional parameter to center the component in the Canvas. More info: https://storybook.js.org/docs/configure/story-layout
    layout: 'centered',
  },
  // This component will have an automatically generated Autodocs entry: https://storybook.js.org/docs/writing-docs/autodocs
  tags: ['Link', 'Button'],
  argTypes: {
    variant: {
      options: variants,
    },
  },
  args: {},
} satisfies Meta<typeof LinkButton>;

export default meta;
type Story = StoryObj<typeof meta>;

// More on writing stories with args: https://storybook.js.org/docs/writing-stories/args
export const Simple: Story = {
  args: {
    href: 'www.google.com',
    children: 'Link Text',
  },
};
export const WithIcon: Story = {
  args: {
    href: 'www.google.com',
    children: 'Link Text',
    icon: '$',
  },
};
export const WithVariant: Story = {
  args: {
    href: 'www.google.com',
    children: 'Link Text',
    icon: '$',
    variant: 'gray',
  },
};
