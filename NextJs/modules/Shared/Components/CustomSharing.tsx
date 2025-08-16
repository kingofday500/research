import copyToClipboard from 'helpers/utils/copyToClipboard';
import { Share } from 'iconsax-react';
import { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { useToast } from 'react-kod';

// Type
type Props = {
  title: string;
  description: string;
  icon?: ReactNode;
  hasHardText?: boolean;
};

const CustomSharing = ({ title, description, icon, hasHardText }: Props) => {
  const { t } = useTranslation();
  const toast = useToast();

  const isDesktop = () => {
    return window.innerWidth > 768;
  };

  const shareData = {
    title: hasHardText ? title : t(title),
    text: hasHardText ? description : t(description),
    url: typeof window !== 'undefined' ? window.location.href : '',
  };

  const throwToast = () => {
    copyToClipboard(shareData.url);
    toast.info({
      message: t('saveToClipboard'),
      duration: 3000,
    });
  };

  const shareUrl = () => {
    if (!isDesktop() && navigator.share && navigator.canShare(shareData)) {
      navigator
        .share(shareData)
        .then(() => console.log('done'))
        .catch(() => throwToast());
    } else {
      throwToast();
    }
  };

  return icon ? (
    <span onClick={shareUrl}>{icon}</span>
  ) : (
    <Share size={18} onClick={shareUrl} />
  );
};

export default CustomSharing;
