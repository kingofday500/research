import { shortText } from 'helpers/utils/string';
import CustomImage from 'modules/Shared/Components/CustomImage';
import CustomLink from 'modules/Shared/Components/CustomLink';
import ListItem from 'modules/Shared/Components/ListItem';
import styles from 'public/styles/app/news/_useful-websites.module.scss';
import { useTranslation } from 'react-i18next';
import { Card } from 'react-kod';
const UsefulWebsites = () => {
  const { t } = useTranslation();
  const usefulWebsites = [
    {
      title: 'سایت بانک مرکزی',
      link: 'https://www.cbi.ir/',
      image: '/img/news/bankMarkazi.png',
    },
    {
      title: 'سایت مجلس شورای اسلامی',
      link: 'https://www.parliran.ir/',
      image: '/img/news/majles.png',
    },
    {
      title: 'روزنامه دنیای اقتصاد',
      link: 'https://donya-e-eqtesad.com/',
      image: '/img/news/donyayeEghtesad.png',
    },
    {
      title: 'فردای اقتصاد (بورسان)',
      link: 'https://www.fardayeeghtesad.com/',
      image: '/img/news/boursan.png',
    },
    {
      title: 'خبر فوری',
      link: 'https://www.khabarfoori.com/',
      image: '/img/news/khabarFori.png',
    },
    {
      title: 'بتاسهم',
      link: 'https://betasahm1.ir/',
      image: '/img/news/betaSahm.png',
    },
    {
      title: 'بورس 24',
      link: 'https://www.bourse24.ir/',
      image: '/img/news/bourse24.png',
    },
    {
      title: 'دنیای بورس',
      link: 'https://donyayebourse.com/',
      image: '/img/news/donyayeBourse.png',
    },
    {
      title: 'بورس نیوز',
      link: 'https://www.boursenews.ir/',
      image: '/img/news/bourseNews.png',
    },
  ];
  return (
    <Card className={styles.useful_websites} title={t('usefulWebsites')}>
      <ListItem
        data={usefulWebsites}
        renderItem={(item, idx) => (
          <div className={styles.rowWrapper}>
            <CustomImage
              avatar
              alt={item.title}
              width={24}
              height={24}
              src={item.image}
            />
            <CustomLink href={item.link} target="_blank">
              {shortText(item.title, 32)}
            </CustomLink>
          </div>
        )}
      />
    </Card>
  );
};

export default UsefulWebsites;
