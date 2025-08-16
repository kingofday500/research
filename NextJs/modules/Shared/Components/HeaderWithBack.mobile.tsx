import { ArrowRight } from 'iconsax-react';
import { useRouter } from 'next/router';
import styles from 'public/styles/app/header-with-back.mobile.module.scss';
import { useTranslation } from 'react-i18next';
import { Button } from 'react-kod';
interface IHeaderWithBackProps {
  onBack?: () => void;
  title?: string;
  as?: keyof JSX.IntrinsicElements;
}
const HeaderWithBack = (props: IHeaderWithBackProps) => {
  const { t } = useTranslation();
  const router = useRouter();
  const handleBack = () => {
    if (props.onBack) {
      props.onBack();
    } else if (window.history.length > 1) router.back();
    else router.push('/');
  };
  const Elm = props.as || 'header';
  return (
    <Elm className={`with-back-header ${styles.header}`}>
      <Button variant="ghost" onClick={handleBack} ariaLabel={t('back')}>
        <ArrowRight />
      </Button>
      <strong>{props.title}</strong>
      <span></span>
    </Elm>
  );
};
export default HeaderWithBack;
