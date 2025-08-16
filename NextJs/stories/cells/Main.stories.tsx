import type { Meta, StoryObj } from '@storybook/react';
import MainCell from 'modules/Shared/Components/Cells/MainCell';
// More on how to set up stories at: https://storybook.js.org/docs/writing-stories#default-export
const meta = {
  title: 'Cells/MainCell',
  component: MainCell,
  parameters: {
    // Optional parameter to center the component in the Canvas. More info: https://storybook.js.org/docs/configure/story-layout
    layout: 'centered',
  },
  // This component will have an automatically generated Autodocs entry: https://storybook.js.org/docs/writing-docs/autodocs
  tags: ['Cell', 'Table', 'Main'],
  argTypes: {},
  args: {},
} satisfies Meta<typeof MainCell>;

export default meta;
type Story = StoryObj<typeof meta>;

// More on writing stories with args: https://storybook.js.org/docs/writing-stories/args
export const Simple: Story = {
  args: {
    mainText: 'همای آگاه',
    textInParentheses: 'همای',
    secondText: 'سبدگردان آگاه',
    href: '/fund/etf/14009565707',
    iconAlt: 'آلت',
    tooltip: 'تولتیپ همای آگاه',
    recordId: 'rec-0',
    iconSrc:
      'https://research.agah.com/_next/image?url=%2Fpublic%2Ffunds%2F14010078924.png&w=96&q=100',
    star: {
      isStarred: true,
      notStarredTooltip: 'حذف',
      starredTooltip: 'افزودن',
      toggle: (state) => {
        console.log('bookmark state', state);
      },
    },
    toggleSelect: (state) => {
      console.log('select state', state);
    },
  },
  render: (args) => {
    return <MainCell {...args} />;
  },
};
export const WithSearchText: Story = {
  args: {
    mainText: 'همای آگاه',
    textInParentheses: 'همای',
    secondText: 'سبدگردان آگاه',
    href: '/fund/etf/14009565707',
    iconAlt: 'آلت',
    selected: true,
    iconSrc:
      'https://research.agah.com/_next/image?url=%2Fpublic%2Ffunds%2F14010078924.png&w=96&q=100',
    defaultSearchedText: 'هما',
    recordId: 'rec-1',
    toggleSelect: (state) => {
      console.log('select state', state);
    },
    star: {
      isStarred: false,
      notStarredTooltip: 'حذف',
      starredTooltip: 'افزودن',
      toggle: (state) => {
        console.log('bookmark state', state);
      },
    },
  },
  render: (args) => {
    return <MainCell {...args} />;
  },
};
