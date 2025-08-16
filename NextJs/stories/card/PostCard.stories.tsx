import type { Meta, StoryObj } from '@storybook/react';
import PostCard from 'modules/Shared/Components/Card/PostCard';
const meta = {
  title: 'Card/PostCard',
  component: PostCard,
  parameters: {
    layout: 'centered',
  },
  args: {
    data: {
      publishDateTime: '2023-06-17T09:59:00',
      source: 'آوای آگاه',
      sourceUrl: 'ava.agah.com',
      lead: 'طی یک ماه اخیر تنها دو شرکت تولیدکننده خودرو موفق به عرضه محصول خود در بورس کالا شدند. دهم خردادماه، بهمن موتور کاپرا 2 سفید را با نرخ 849 میلیون تومان مورد عرضه قرار داد که این عرضه تقریبا بدون رقابت انجام شد و میانگین قیمت پایانی محصول با رشد بسیار جزئی نسبت به قیمت پایه با نرخ 849.8 میلیون تومان فروخته شد. این محصول برای نخستین بار در بورس کالا عرضه شد.',
      title: 'افت قابل توجه نرخ خودرو در بورس کالا نسبت به عرضه‌های قبلی',
      image:
        'https://ava.agah.com/api/Public/File/Download?uniqueId=72beb1e7-2839-4c4d-8f86-236aa5f0ef44',
      id: '151807',
      instruments: ['آوا', 'reaserch'],
    },
  },
  tags: ['autodocs'],
} satisfies Meta<typeof PostCard>;

export default meta;
type Story = StoryObj<typeof PostCard>;

export const Primary: Story = {
  args: {
    data: {
      publishDateTime: '2023-06-17T09:59:00',
      source: 'آوای آگاه',
      sourceUrl: 'ava.agah.com',
      lead: 'طی یک ماه اخیر تنها دو شرکت تولیدکننده خودرو موفق به عرضه محصول خود در بورس کالا شدند. دهم خردادماه، بهمن موتور کاپرا 2 سفید را با نرخ 849 میلیون تومان مورد عرضه قرار داد که این عرضه تقریبا بدون رقابت انجام شد و میانگین قیمت پایانی محصول با رشد بسیار جزئی نسبت به قیمت پایه با نرخ 849.8 میلیون تومان فروخته شد. این محصول برای نخستین بار در بورس کالا عرضه شد.',
      title: 'افت قابل توجه نرخ خودرو در بورس کالا نسبت به عرضه‌های قبلی',
      image:
        'https://ava.agah.com/api/Public/File/Download?uniqueId=72beb1e7-2839-4c4d-8f86-236aa5f0ef44',
      id: '151807',
      instruments: ['آوا', 'reaserch'],
    },
  },
};
