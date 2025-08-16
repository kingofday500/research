import { mergeClass } from 'helpers/utils/string';
import { IIntroCompany } from 'modules/Stock/Details/Models';
import styles from 'public/styles/app/stock/details/company-intro.module.scss';
import { useTranslation } from 'react-i18next';

const CompanyIntro = ({ data }: { data: IIntroCompany | undefined }) => {
  const { t } = useTranslation();
  return (
    <div id="company-intro" className={styles['company-intro']}>
      <div className={styles['grid-container']}>
        <span className={mergeClass(styles.section, styles.one)}>
          <span>{t('activityField')}</span>:{' '}
          <span>{data?.activitySubjectName}</span>
        </span>
        <span className={mergeClass(styles.section, styles.two)}>
          <span> {t('industry')}</span>:{' '}
          <span>
            <a href="#">{data?.industryName}</a>
          </span>
        </span>
        <span className={mergeClass(styles.section, styles.three)}>
          <span>{t('webSite')}</span>:{' '}
          <span>
            <a href={`http://${data?.webSite}`} target="_blank">
              {data?.webSite}
            </a>
          </span>
        </span>
        <span className={mergeClass(styles.section, styles.four)}>
          <span>{t('email')}</span>:{' '}
          <span>
            <a href={`mailto:${data?.email}`}>{data?.email}</a>
          </span>
        </span>
        <span className={mergeClass(styles.section, styles.five)}>
          <span>{t('stockAffairsPhone')}</span>:{' '}
          <span>{data?.phoneNumber}</span>
        </span>
        <span className={mergeClass(styles.section, styles.six)}>
          <span>{t('ceo')}</span>: <span>{data?.ceo}</span>
        </span>
      </div>
      <div>
        <span className={styles.section}>
          <span>{t('stockAffairsAddress')}</span>: <div>{data?.address}</div>
        </span>
      </div>
    </div>
  );
};

export default CompanyIntro;
