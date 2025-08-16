import type { Meta, StoryObj } from '@storybook/react';
import LivePercentPriceProgressbar from 'modules/Shared/Components/Cells/LivePercentPriceProgressbar';
// More on how to set up stories at: https://storybook.js.org/docs/writing-stories#default-export
const meta = {
  title: 'Cells/LivePercentPriceProgressbar',
  component: LivePercentPriceProgressbar,
  parameters: {
    // Optional parameter to center the component in the Canvas. More info: https://storybook.js.org/docs/configure/story-layout
    layout: 'centered',
  },
  // This component will have an automatically generated Autodocs entry: https://storybook.js.org/docs/writing-docs/autodocs
  tags: ['Cell', 'Tag', 'Text'],
  argTypes: {},
  args: {},
} satisfies Meta<typeof LivePercentPriceProgressbar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Simple: Story = {
  args: {
    higherRange: 5,
    lowerRange: -2,
    percent: -1,
    value: 4600,
  },
  render: (args) => {
    return <LivePercentPriceProgressbar {...args} />;
  },
};
export const WithPush: Story = {
  args: {
    higherRange: 5,
    lowerRange: -2,
    percent: -1,
    value: 4600,
    valuePushInfo: {
      id: 'IRT3SAGF0001',
      event: 'StockClosePrice',
      prop: 'lastPrice',
    },
    percentPushInfo: {
      id: 'IRT3SAGF0001',
      event: 'StockClosePrice',
      prop: 'lastPriceChangePercent',
    },
  },
  render: (args) => {
    return <LivePercentPriceProgressbar {...args} />;
  },
};
