import { Meta, StoryObj } from '@storybook/react';
import GroupColumnChartWithDataList from '../../modules/Shared/Components/Charts/GroupColumnChartWithDataList';

const meta = {
  title: 'Charts/GroupColumnChartWithDataList',
  component: GroupColumnChartWithDataList,
  argTypes: {},
  tags: ['Chart', 'InteractiveChart', 'GroupColumnChart'],
  args: {},
} satisfies Meta<typeof GroupColumnChartWithDataList>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Sample: Story = {
  args: {
    id: 'group_column_chart',
    chartSeries: [
      {
        id: 'series1',
        name: 'Series 1',
        type: 'column',
        color: '#007BFF',
        custom: {
          checkBoxId: 'checkbox_series1',
          data: [
            { label: 'فروردین', value: 10 },
            { label: 'اردیبهشت', value: 20 },
            { label: 'خرداد', value: -10 },
          ],
        },
        data: [10, 20, -10],
      },
      {
        id: 'series2',
        name: 'Series 2',
        type: 'column',
        color: '#FFC107',
        custom: {
          checkBoxId: 'checkbox_series2',
          data: [
            { label: 'فروردین', value: -15 },
            { label: 'اردیبهشت', value: 25 },
            { label: 'خرداد', value: 5 },
          ],
        },
        data: [-15, 25, 5],
      },
    ],
    loading: false,
  },
};
