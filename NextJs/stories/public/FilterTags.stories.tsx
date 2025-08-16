import type { Meta, StoryObj } from '@storybook/react';
import FilterTags from 'modules/Shared/Components/FilterTags';
// More on how to set up stories at: https://storybook.js.org/docs/writing-stories#default-export
const meta = {
  title: 'Public/FilterTags',
  component: FilterTags,
  parameters: {
    // Optional parameter to center the component in the Canvas. More info: https://storybook.js.org/docs/configure/story-layout
    layout: 'centered',
  },
  // This component will have an automatically generated Autodocs entry: https://storybook.js.org/docs/writing-docs/autodocs
  tags: ['Filter', 'Tag', 'Filter Tag'],
  argTypes: {},
  args: {},
} satisfies Meta<typeof FilterTags>;

export default meta;
type Story = StoryObj<typeof meta>;

// More on writing stories with args: https://storybook.js.org/docs/writing-stories/args
export const Sample: Story = {
  args: {
    data: [
      {
        id: 1,
        title: 'filter 1 shows on hover',
        text: 'filter 1',
      },
      {
        id: 2,
        title: 'filter 2 shows on hover',
        text: 'filter 2',
      },
    ],
    wrapper: "div",
    handleFilterClick: (id:number) => {
      console.log('cliecked id for tag is:' + id);
    },
    removeFilter: (id:number) => {
      console.log('remove tag with id' + id);
    },
  },
};