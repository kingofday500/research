import { Meta, StoryObj } from '@storybook/react';
import { thousondSeparator } from 'helpers/utils/string';
import ProgressTable, {
  ColumnProgressTable,
} from 'modules/Shared/Components/ProgressTable';
import { QuoteType } from 'modules/Shared/Models';

const data = [
  {
    percentage: 75,
    rowPlace: 1,
    price: 500,
    disable: false,
    count: 242,
    quantity: 778,
    buyQuantityMode: 3423,
  },
  {
    percentage: 50,
    rowPlace: 2,
    price: 300,
    disable: false,
    count: 242,
    quantity: 778,
    buyQuantityMode: 3423,
  },
  {
    percentage: 25,
    rowPlace: 3,
    price: 150,
    disable: true,
    count: 242,
    quantity: 778,
    buyQuantityMode: 3423,
  },
];

const buyColumns: ColumnProgressTable<QuoteType>[] = [
  {
    key: 'price',
    label: 'price',
    render: (row) => thousondSeparator(row.price),
  },
  {
    key: 'quantity',
    label: 'buyQuantity',
    render: (row) => (
      <span style={{ color: row.disable ? 'inherit' : 'var(--text)' }}>
        {thousondSeparator(row.quantity)}
      </span>
    ),
  },
  {
    key: 'count',
    label: 'count',
    render: (row) => (
      <span
        style={{
          fontWeight: 400,
          color: row.disable ? 'inherit' : 'var(--text)',
        }}
      >
        {thousondSeparator(row.count)}
      </span>
    ),
  },
];
const sellColumns: ColumnProgressTable<QuoteType>[] = [
  {
    key: 'price',
    label: 'price',
    render: (row) => thousondSeparator(row.price as number),
  },
  {
    key: 'quantity',
    label: 'sellQuantity',
    render: (row) => (
      <span style={{ color: row.disable ? 'inherit' : 'var(--text)' }}>
        {thousondSeparator(row.quantity as number)}
      </span>
    ),
  },
  {
    key: 'count',
    label: 'count',
    render: (row) => (
      <span
        style={{
          fontWeight: 400,
          color: row.disable ? 'inherit' : 'var(--text)',
        }}
      >
        {thousondSeparator(row.count as number)}
      </span>
    ),
  },
];

const meta: Meta<typeof ProgressTable> = {
  title: 'TABLE/ProgressTable',
  component: ProgressTable,
};
export default meta;

type Story = StoryObj<typeof ProgressTable>;
export const Sample: Story = {
  args: {
    dataAndColumns: [
      { column: buyColumns as any, data },
      { column: sellColumns as any, data },
    ],
  },
};
