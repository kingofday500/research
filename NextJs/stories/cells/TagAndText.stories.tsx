import type { Meta, StoryObj } from '@storybook/react';
import TagAndTextCell from 'modules/Shared/Components/Cells/TagAndTextCell';
// More on how to set up stories at: https://storybook.js.org/docs/writing-stories#default-export
const meta = {
  title: 'Cells/TagAndText',
  component: TagAndTextCell,
  parameters: {
    // Optional parameter to center the component in the Canvas. More info: https://storybook.js.org/docs/configure/story-layout
    layout: 'centered',
  },
  // This component will have an automatically generated Autodocs entry: https://storybook.js.org/docs/writing-docs/autodocs
  tags: ['Cell', 'Tag', 'Text'],
  argTypes: {},
  args: {},
} satisfies Meta<typeof TagAndTextCell>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Sample: Story = {
  args: {
    hexColor: '#FF9800',
    tagText: 'ُسهامی',
    secondaryText: 'نیکو کاری',
  },
  render: (args) => {
    return <TagAndTextCell {...args} />;
  },
};
