import { navigateToFundScreener } from 'config/routes';
import { mergeClass } from 'helpers/utils/string';
import Context from 'modules/Home2/Context';
import BoxFloating from 'modules/Shared/Components/BoxFloating';
import CustomImage from 'modules/Shared/Components/CustomImage';
import CustomLink from 'modules/Shared/Components/CustomLink';
import styles from 'public/styles/app/home2/strategy.module.scss';
import { useContext, useState } from 'react';
const landingStatic = {
  subTitle: 'معرفی صندوق‌های سرمایه‌گذاری با استفاده از',
  title: 'استراتژی‌های پرکاربرد',
};

interface StrategyConfig {
  className: string;
  position: {
    top?: number;
    bottom?: number;
    right?: number;
    left?: number;
    duration: number;
  };
  imageSize: { width: number; height: number };
}

type StrategyId = 14 | 16 | 15 | 35 | 13 | 17;

const strategyConfig: Record<StrategyId, StrategyConfig> = {
  14: {
    className: 'strategy-profit',
    position: { top: 180, left: 0, duration: 15 },
    imageSize: { width: 46, height: 48 },
  },
  16: {
    className: 'strategy-index',
    position: { top: 50, right: 40, duration: 18 },
    imageSize: { width: 43, height: 40 },
  },
  15: {
    className: 'strategy-dollar',
    position: { top: 20, left: 130, duration: 12 },
    imageSize: { width: 39, height: 57 },
  },
  35: {
    className: 'strategy-industry',
    position: { top: 170, left: 200, duration: 20 },
    imageSize: { width: 30, height: 37 },
  },
  13: {
    className: 'strategy-monthly',
    position: { bottom: 0, left: 130, duration: 14 },
    imageSize: { width: 37, height: 56 },
  },
  17: {
    className: 'strategy-charity',
    position: { bottom: 40, right: 30, duration: 16 },
    imageSize: { width: 35, height: 51 },
  },
};

const Strategies = () => {
  const ctx = useContext(Context);
  const [hoveredStr, setHoveredStr] = useState('');
  return (
    <section
      id="strategy"
      className={`${styles.strategies} only-desktop center column`}
    >
      <h4 className={styles.subTitle}>{landingStatic.subTitle}</h4>
      <h3 className={styles.title}>{landingStatic.title}</h3>
      <div className={styles.strategiesContainer}>
        {ctx?.strategies?.map((item) => {
          const config = strategyConfig[item.id as StrategyId];

          return (
            <BoxFloating
              key={item.id}
              className={mergeClass(styles.floatingStrategy,[!!hoveredStr && hoveredStr!==config.className,styles.faded])}
              zIndex={2}
              isTransparent
              top={config.position.top}
              bottom={config.position.bottom}
              right={config.position.right}
              left={config.position.left}
              duration={config.position.duration}
              onMouseEnter={() => setHoveredStr(config.className)}
              onMouseLeave={() => setHoveredStr('')}
            >
              <CustomLink
                className={styles.strategyCircle}
                href={navigateToFundScreener({
                  strategyId: item.id,
                  filters: item.preDefinedValues.map((x) => ({
                    id: x.columnId.toString(),
                    value: x.value,
                  })),
                })}
                target={'_self'}
              >
                <div
                  className={`${styles.circleCard} ${styles[config.className]}`}
                >
                  <CustomImage
                    src={item.imageUrl}
                    width={config.imageSize.width}
                    height={config.imageSize.height}
                    alt={item.title}
                  />
                </div>
              </CustomLink>
              <h5>{item.title}</h5>
            </BoxFloating>
          );
        })}
      </div>
    </section>
  );
};

export default Strategies;
