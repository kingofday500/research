import { navigateTo } from 'config/routes';
import storageKeys from 'config/storageKeys';
import detectingIsMobile from 'helpers/utils/detectingIsMobile';
import { getData, storeData } from 'helpers/utils/localStorage';
import { waitForElement } from 'helpers/utils/waitForElement';
import { Step, Steps } from 'intro.js-react';
import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
interface IUserIntroduction {
  tooltipClassName: string;
  highlightClassNAme: string;
}
const useIntroduction = (props: IUserIntroduction) => {
  const [steps, setSteps] = useState<null | Step[]>(null);
  const stepsRef = useRef<Steps>(null);
  const { t } = useTranslation();
  const onBeforeChange = async (next: number) => {
    switch (next) {
      // case 2:
      //   const container =
      //     document.querySelector<HTMLElement>('#screener-actions');
      //   const targetElement = document.querySelector<HTMLElement>(
      //     '#btn-settings-toggle'
      //   );
      //   if (!container || !targetElement) return;
      //   const containerRect = container.getBoundingClientRect();
      //   const elementRect = targetElement.getBoundingClientRect();
      //   const offset = elementRect.left - containerRect.left;
      //   container.scrollLeft = offset;
      //   break;
      case 2:
        const btn = document.getElementById('btn-settings-toggle');
        btn?.click();
        await waitForElement('#switch-etf-toggle');
        return new Promise<void>((resolve) => {
          setInterval(() => {
            stepsRef.current?.updateStepElement(2);
            resolve();
          }, 1100);
        });
      default:
        break;
    }
  };
  const onExist = () => {
    setSteps([]);
    storeData(storageKeys.mutualScreenerVisited, 1);
  };
  useEffect(() => {
    const isVisited = getData(storageKeys.mutualScreenerVisited);
    if (isVisited) return;
    setSteps(detectingIsMobile() ? [
      {
        element: '#screener-switcher',
        title: 'جدا شدن دیده‌بان صندوق‌های صدور و ابطال از قابل معامله (ETF)',
        intro: 'نمایش اطلاعات غیرمعاملاتی و معاملاتی صندوق‌ها',
        position: 'right',
        tooltipClass: props.tooltipClassName,
        highlightClass: props.highlightClassNAme,
      },
      // {
      //   element: '#btn-filters-toggle',
      //   title: 'باز نمودن مدال فیلترهای پیشرفته',
      //   intro:
      //     'در صورت تمایل بواسطه این دکمه، مدالی را جهت تنظیم فیلترهای مورد نظر بر روی غربالگر خواهید دید',
      //   position: 'right',
      //   tooltipClass: props.tooltipClassName,
      //   highlightClass: props.highlightClassNAme,
      // },
      {
        element: '#btn-settings-toggle',
        intro:
          'بر روی دکمه تنظیمات کلیک کنید، سپس می‌توانید تنظیمات نمایش جدول را تغییر دهید.',
        title: 'تنظیمات',
        position: 'right',
        tooltipClass: props.tooltipClassName,
        highlightClass: props.highlightClassNAme,
      },
      {
        element: '#switch-etf-toggle',
        title: 'نمایش صندوق‌های ETF در دیده‌بان صدور و ابطال',
        intro: <span dangerouslySetInnerHTML={{
          __html: t('forUsingEtfGotToEtfScreenerIntro', {
            url: navigateTo.fundScreenerEtf,
          }),
        }} />,
        position: 'right',
        tooltipClass: props.tooltipClassName,
        highlightClass: props.highlightClassNAme,
      },
    ] : [
      {
        element: '#switch-etf-toggle',
        title: 'نمایش صندوق‌های ETF در دیده‌بان صدور و ابطال',
        intro: <span dangerouslySetInnerHTML={{
          __html: t('forUsingEtfGotToEtfScreenerIntro', {
            url: navigateTo.fundScreenerEtf,
          }),
        }} />,
        position: 'left',
        tooltipClass: props.tooltipClassName,
        highlightClass: props.highlightClassNAme,
      },
    ] as Step[]);
  }, []);
  return {
    steps,
    stepsRef,
    onBeforeChange,
    onExist,
  };
};
export default useIntroduction;
