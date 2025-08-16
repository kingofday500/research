import { Flash } from 'iconsax-react';
import CustomImage from 'modules/Shared/Components/CustomImage';
import { ScreenerContext } from 'modules/Shared/Context/Screener2';
import { StrategyTypeEnum, TStrategy } from 'modules/Shared/Models/Screener2';
import { useRouter } from 'next/router';
import styles from 'public/styles/app/shared/screener/strategies-modal.module.scss';
import { useContext } from 'react';
import { useTranslation } from 'react-i18next';
import { Modal } from 'react-kod';

const StrategyTypes = (props: { back: () => void }) => {
  const { t } = useTranslation();
  const router = useRouter();
  const { strategies, selectedStrategy, executeStrategyFilters } =
    useContext(ScreenerContext);
  const handleSelect = (s: TStrategy) => {
    delete router.query.id;
    delete router.query.value;
    if (selectedStrategy?.id === s.id) {
      executeStrategyFilters(null);
    } else {
      executeStrategyFilters(s);
    }
    props.back();
  };
  return (
    <Modal
      titleIcon={<Flash size={20} />}
      title={t('strategyTypes')}
      className={styles.strategiesModal}
      open={true}
      onClose={props.back}
    >
      <div className={styles.strategyTypes}>
        {strategies
          .filter((x) => x.type === StrategyTypeEnum.main)
          .map((item) => (
            <div className={styles.strType} key={item.id}>
              <figure
                className={
                  selectedStrategy?.id === item.id ? styles.active : ''
                }
                onClick={() => handleSelect(item)}
                data-testid={`strategy-type-${item.title}`}
              >
                <CustomImage
                  src={item.imageUrl}
                  width={100}
                  height={100}
                  alt={item.title}
                />
                <figcaption>{item.title}</figcaption>
              </figure>
            </div>
          ))}
      </div>
    </Modal>
  );
};
export default StrategyTypes;
