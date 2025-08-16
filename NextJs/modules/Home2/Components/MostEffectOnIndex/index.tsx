import IndexAffectsCard from './IndexAffectsCard';
import { TIndexAffetItem } from 'modules/Home2/Models';
import Container from 'modules/Shared/Components/Container';
import VerticalSlider from 'modules/Shared/Components/VerticalSlider';
import styles from 'public/styles/app/home2/most-affect-on-index.module.scss';
import { useTranslation } from 'react-i18next';

export const MostEffectOnIndex = ({ data }: { data?: TIndexAffetItem[] }) => {
  const manageSliceData = (start: number, end: number) => {
    return (data ?? [])?.slice(start, end);
  };
  const { t } = useTranslation();
  return (
    <Container className={`${styles.mostEffectOnIndex} only-desktop`}>
      <span className={styles.title}>{t('mostEffectOnIndex')}</span>
      <VerticalSlider
        height="4.375rem"
        duration={500}
        delay={6000}
        RenderList={[
          <div className={styles.rowSlider}>
            {manageSliceData(0, 6)?.map((item) => (
              <IndexAffectsCard key={item.pageUrl} data={item} />
            ))}
          </div>,
          <div className={styles.rowSlider}>
            {manageSliceData(6, 12)?.map((item) => (
              <IndexAffectsCard key={item.pageUrl} data={item} />
            ))}
          </div>,
        ]}
      />
    </Container>
  );
};
