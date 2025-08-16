import { useContext } from 'react';
import context from 'modules/Shared/Context';
import { useTranslation } from 'react-i18next';
import useScrollToElement from 'modules/Shared/Hooks/useScrollToElement';
import mainImageSource from 'public/img/home/main.webp';
export const useMain = () => {
  const { t } = useTranslation();
  const { toggleSearchModal } = useContext(context);
  const scrollToElement = useScrollToElement();

  const scrollToMarketOverview = () => {
    scrollToElement({
      element: 'marketOverViewSection',
      offset: 110,
    });
  };
  const showSearchModal = () => toggleSearchModal(true);
  const textsForTyping = [
    'تصمیم‌یار سرمایه‌گذاری شما',
    'مرجع کامل داده‌های صندوق‌ها',
    'انواع داده‌های کاربردی سهام',
    'ارائه اخبار و تحلیل‌های بازار سرمایه',
  ];
  const mainImage = {
    src: mainImageSource,
    alt: 'مرد جوان در حال کار با لپ تاپ',
  };
  return {
    textsForTyping,
    mainImage,
    t,
    scrollToMarketOverview,
    showSearchModal,
  };
};
