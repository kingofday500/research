import { navigateToTechnicalAnalysis } from 'config/routes';
import { mergeClass } from 'helpers/utils/string';
import { TrendUp } from 'iconsax-react';
import CustomLink from 'modules/Shared/Components/CustomLink';
import styles from 'public/styles/app/shared/box-references.module.scss';
import { useContext } from 'react';
import { useTranslation } from 'react-i18next';
import { IndustryDetailsContext } from '../../Context';

const TechnicalToolButton = () => {
  const { name, isin } = useContext(IndustryDetailsContext) ?? {};
  const { t } = useTranslation();

  return (
    <div
      className={mergeClass(
        styles['boxRefrences'],
      )}
    >
      <div className={styles.boxRow}>
        <CustomLink href={navigateToTechnicalAnalysis(isin!)}>
          <TrendUp size={16} />
          <span>{t('technicalTools')}</span>
        </CustomLink>
      </div>
    </div>
  );
};

export default TechnicalToolButton;
