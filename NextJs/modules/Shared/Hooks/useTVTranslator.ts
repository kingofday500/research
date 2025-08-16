import { useTranslation } from 'react-i18next';

const useTVTranslator = () => {
  const { t } = useTranslation();
  return (key: any, options: any) => {
    //console.log(key)
    switch (key.trim()) {
      case 'm':
        return t('minute');
      case 'h':
        return t('hour');
      case 'D':
        return t('day');
      case 'W':
        return t('week');
      case 'M':
      case 'm':
      case 'Months':
        return t('month');
      case 'HOURS':
      case 'Hours':
        return t('hour');
      case 'DAYS':
      case 'Days':
      case 'days':
      case 'day':
        return t('day');
      case 'weeks':
        return t('week');
      case 'minutes':
      case 'Minutes':
        return t('minute');
      case 'Years':
        return t('year');
      case 'Same % scale':
        return t('scaleInPercent');
      case 'New pane':
        return t('newPane');
      case 'New price scale':
        return t('newPriceScale');
      case 'Recent symbols':
        return `6 ${t('recentSymbols')}`;
      case 'Compare symbol':
        return t('compare');
      case 'Symbol Search':
        return t('search');
      case 'Custom range':
        return t('customRange');
      case 'Baseline':
        return t('baseLine');
      case 'High-low':
      case 'High and low':
        return t('highLow');
      case 'Data modification':
        return 'دستکاری داده';
      case 'Last':
        return 'آخرین';
      case 'Price lines':
        return 'خطوط قیمت';
      case 'Title':
        return 'عنوان';
      case 'Titles':
        return 'عناوین';
      case 'Open market status':
        return 'وضعیت بازار آزاد';
      case 'Values':
        return 'مقادیر';
      case 'Arguments':
        return 'آرگومانها';
      case 'OHLC values':
        return 'مقادیر OHLC';
      case 'Symbol name':
        return 'نام نماد';
      case 'Price and percentage value':
        return 'مقدار قیمت و درصد';
      case 'Value according to scale':
        return 'مقدار مطابق با مقیاس';
      case 'No overlapping':
        return 'بدون همپوشانی';
      case 'Auto':
        return 'خودکار';
      case 'Symbol name':
        return 'نام نماد';
      case 'Stack on the left':
        return 'پشته در سمت چپ';
      case 'Stack on the right':
        return 'پشته در سمت راست';
      case 'Time hours format':
        return 'فرمت ساعت';
      case 'Chart basic styles':
        return 'استایل های پایه نمودار';
      case 'Time hours format':
        return 'فرمت ساعت';
      case 'Buttons':
        return 'دکمه ها';
      case 'Navigation':
        return 'مسیردهی';
      case 'Top':
        return 'بالا';
      case 'Right':
        return 'راست';
      case 'bars':
        return 'میله ها';
      case 'Margins':
        return 'حاشیه ها';
      case 'Scales placement':
        return 'جاگذاری مقیاس';
      case 'Symbol last price':
        return 'آخرین قیمت نماد';
      case 'Values':
        return 'مقادیر';
      case 'High and low price':
        return 'بالاترین و پایین ترین قیمت';
      case 'Bar Change Values':
        return 'مقادیر تغییر میله';
      case 'Indicators name':
        return 'نام شاخص ها';
      case 'Indicators value':
        return 'مقدار شاخص ها';
      case 'Price scale':
        return 'مقیاس قیمت';
      case 'Heikin Ashi':
        return 'هیکین اشی';
      case 'Reset price scale':
        return 'مقیاس پیشفرض';
      case 'Logarithmic':
        return 'لگاریتمی';
      case 'Auto (Fits Data To Screen)':
        return 'خودکار(منطبق شدن داده با غربالگر)';
      case 'Lock Price To Bar Ration':
        return 'قفل قیمت نسبت به میله';
      case 'Scale price chart only':
        return 'فقط نمودار مقیاس قیمت';
      case 'Invert scale':
        return 'مقیاس معکوس';
      case 'Regular':
        return 'مقیاس معکوس';
      case 'Percent':
        return t('percent');
      case 'Lines':
        return t('lines');
      case 'Indexed to 100':
        return 'شاخص نسبت به 100';
      case 'Countdown to bar close':
        return 'شمارش معکوس برای بستن نوار';
      case 'Move scale to left':
        return 'انتقال مقیاس به چپ';
      case 'change countdown to bar close visibility':
        return 'تغییر شمارش معکوس را به نوار دید نزدیک';
      case 'log':
        return 'لگاریتم';
      case 'Timezone':
        return 'منطقه زمانی';
      case 'Toggle Auto Scale':
        return 'آشکار|پنهان کردن منطقه زمانی';
      case 'Toggle Log Scale':
        return 'آشکار|پنهان کردن مقیاس لگاریتمی';
      case 'Toggle Percentage':
        return 'آشکار|پنهان کردن درصد';
      case 'Current interval and above':
        return 'فاصله کنونی و بیشتر';
      case 'Current interval and below':
        return 'فاصله کنونی و کمتر';
      case 'Current interval only':
        return 'فقط فاصله کنونی';
      case 'No Scale (Fullscreen)':
        return 'بدون مقیاس(تمام صفحه)';
      case 'Show Object Tree':
        return 'نمایش درخت شی';
      case 'All intervals':
        return 'تمامی فواصل';
      case 'Move to':
        return 'انتقال به';
      case 'New pane above':
        return 'پنجره جدید در بالا';
      case 'New pane below':
        return 'پنجره جدید در پایین';
      case 'Pin to scale (now no scale)':
        return 'سنجاق به مقیاس (اکنون بدون مقیاس)';
      case 'Pin to new right scale':
        return 'سنچاق به مقیاس جدید راست';
      case 'Pin to new left scale':
        return 'سنچاق به مقیاس جدید چپ';
      case 'Pin to right scale':
        return 'سنچاق به مقیاس راست';
      case 'Chart settings':
        return 'تنظیمات نمودار';
      case 'Visibility':
        return 'نمایش';
      case 'Main chart symbol':
        return 'نماد نمودار اصلی';
      case 'َAnother symbol':
        return 'نماد دیگر';
      case 'Smoothing Line':
        return 'خط صاف کننده';
      case 'Smoothing Length':
        return 'طول صاف کردن';
      case 'Volume':
      case 'volume':
        return 'حجم';
      case 'Reset settings':
        return 'بازنشانی تنظیمات';

      case 'Falling':
        return 'افتادن';
      case 'Growing':
        return 'رشد';
      case 'Volume MA':
        return 'حجم MA';
      case 'Smoothed MA':
        return 'صاف MA';
      case 'Status line':
        return 'خط وضعیت';
      case 'Outputs':
        return 'خروجی ها';
      case 'Labels on price scale':
        return 'برچسب ها روی مقیاس قیمت';
      case 'Values in status line':
        return 'مقادیر روی خط وضعیت';
      case 'MA Length':
        return 'طول MA';
      case 'Color based on previous close':
        return 'قیمت بر اساس بستن قبلی';
      case 'Appearance':
        return 'ظاهر';
      case 'Body':
        return 'بدنه';
      case 'Sa':
        return 'ش';
      case 'Su':
        return 'ی';
      case 'Mo':
        return 'د';
      case 'Tu':
        return 'س';
      case 'We':
        return 'چ';
      case 'Th':
        return 'پ';
      case 'Fr':
        return 'ج';
      case 'January':
        return 'ژانویه';
      case 'February':
        return 'فوریه';
      case 'March':
        return 'مارس';
      case 'May':
        return 'می';
      case 'June':
        return 'ژوئن';
      case 'July':
        return 'جولای';
      case 'August':
        return 'آگوست';
      case 'September':
        return 'سپتامبر';
      case 'October':
        return 'اکتبر';
      case 'November':
        return 'نوامبر';
      case 'December':
        return 'دسامبر';
      default:
        return null;
    }
  };
};
export default useTVTranslator;
