import type { Meta, StoryObj } from '@storybook/react';
import ColumnChartPositiveAndNegativeValue from 'modules/Shared/Components/Charts/ColumnChartPositiveAndNegativeValue';
// More on how to set up stories at: https://storybook.js.org/docs/writing-stories#default-export
const meta = {
  title: 'Charts/ColumnChartPositiveAndNegativeValue',
  component: ColumnChartPositiveAndNegativeValue,
  parameters: {
    // Optional parameter to center the component in the Canvas. More info: https://storybook.js.org/docs/configure/story-layout
    layout: 'centered',
  },
  // This component will have an automatically generated Autodocs entry: https://storybook.js.org/docs/writing-docs/autodocs
  tags: ['Chart', 'AssetChart'],
  argTypes: {},
  args: {},
} satisfies Meta<typeof ColumnChartPositiveAndNegativeValue>;

export default meta;
type Story = StoryObj<typeof meta>;

// More on writing stories with args: https://storybook.js.org/docs/writing-stories/args
export const Sample: Story = {
  args: {
    id: 'test1',
    height: 300,
    pointWidth: 10,
    data: [
      {
        label: 'دسته 1',
        y: 80,
        id: 'IS123',
        pageUrl: '',
      },
      {
        label: 'دسته 2',
        y: 50,
        id: 'IS123',
        pageUrl: '',
      },
      {
        label: 'دسته 3',
        y: -20,
        id: 'IS123',
        pageUrl: '',
      },
    ],
  },
};
