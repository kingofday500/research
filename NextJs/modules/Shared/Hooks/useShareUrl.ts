import copyToClipboard from 'helpers/utils/copyToClipboard';
import { useTranslation } from 'react-i18next';
import { useToast } from 'react-kod';

const useShareUrl = () => {
  const toast = useToast();
  const { t } = useTranslation();

  const isDesktop = () => {
    return window.innerWidth > 768;
  };

  const share = (title?: string, text?: string, url?: string) => {
    const throwToast = () => {
      copyToClipboard(window.location.href);
      toast.info({
        message: t('saveToClipboard'),
        duration: 3000,
      });
    };

    const sharedData = {
      title: title,
      text: `${t('appName')}|${text ?? title}`,
      url: url ?? (typeof window !== 'undefined' ? window.location.href : ''),
    };

    if (!isDesktop() && navigator.share && navigator.canShare(sharedData)) {
      navigator
        .share(sharedData)
        .then(() => console.log('done'))
        .catch(() => throwToast());
    } else {
      throwToast();
    }
  };

  return share;
};

export default useShareUrl;
