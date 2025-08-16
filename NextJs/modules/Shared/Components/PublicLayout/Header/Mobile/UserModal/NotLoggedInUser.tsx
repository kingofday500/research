import realData from 'config/api/realData/notLoggedInUser.json';
import { navigateToSignIn } from 'config/routes';
import { ArrowRight, Candle, MagicStar, Subtitle } from 'iconsax-react';
import CustomImage from 'modules/Shared/Components/CustomImage';
import styles from 'public/styles/app/public-layout/header/user-modal/not-loggedIn-user.module.scss';
import { useTranslation } from 'react-i18next';
import { Button } from 'react-kod';
const NotLoggedInUser = ({ onCloseModal }: { onCloseModal: () => void }) => {
  const { t } = useTranslation();
  const handleLogin = () => {
    navigateToSignIn();
  };
  const listItem = [
    {
      icon: <MagicStar size="20" color="var(--blue)" />,
      title: `${t('watch')} ${t('stocks')} ${t('and')} ${t('funds')}`,
      subTitle: realData.screenerSubTitle,
    },
    {
      icon: <Subtitle size="20" color="var(--blue)" />,
      title: `${t('note')} ${t('personal')}`,
      subTitle: realData.myNoteSubTitle,
    },
    {
      icon: <Candle size="20" color="var(--blue)" />,
      title: `${t('technicalAnalysisTool')}`,
      subTitle: realData.technicalSubTitle,
    },
  ];
  return (
    <div className={styles.container}>
      <div className={styles.header_card}>
        <Button variant="ghost" onClick={onCloseModal}>
          <ArrowRight size={24} />
        </Button>
        {/* <CustomLink className="agah-logo" href={navigateTo.home}> */}
        <CustomImage
          width={83}
          height={40}
          src={'/img/agah-logo.avif'}
          responsive
          alt={t('agahBrokerage')}
          // unoptimized
        />
        {/* </CustomLink> */}
        <span /> {/* just for center item */}
      </div>

      <div className={styles.banner}>
        <div className={styles.banner_wrapper_img}>
          <CustomImage
            width={258}
            height={258}
            src={'/img/report-with-coins-checkmark.webp'}
            alt="report-with-coins-checkmark"
          />
        </div>
        <div className={styles.content}>
          <div className={styles.title}>
            {t('agah')}
            {` `}
            {t('research')}
          </div>
          <div className={styles.sub_title}>{realData.subTitle}</div>
        </div>
      </div>
      <div className={styles.details_card}>
        <div className={styles.wrapper_item}>
          {listItem.map((item, idx) => (
            <div key={idx} className={styles.item_list}>
              {item.icon}
              <div className={styles.item_content}>
                <span className={styles.item_title}>{item.title}</span>
                <span className={styles.item_sub_title}>{item.subTitle}</span>
                {/* <span></span> */}
              </div>
            </div>
          ))}
        </div>
        <Button size="large" onClick={handleLogin}>
          {t('signin')} / {t('register')}
        </Button>
      </div>
    </div>
  );
};

export default NotLoggedInUser;
