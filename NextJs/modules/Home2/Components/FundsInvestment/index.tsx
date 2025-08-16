import { navigateTo } from 'config/routes';
import { mergeClass } from 'helpers/utils/string';
import { ArchiveBox } from 'iconsax-react';
import { FundsInvestmentContext } from 'modules/Home2/Context/FundsInvestment';
import { useFundsInvestment } from 'modules/Home2/Hooks/FundsInvestment/useData';
import CustomLink from 'modules/Shared/Components/CustomLink';
import ShortArrowLeft from 'modules/Shared/Components/Icons/ShortArrowLeft';
import classes from 'public/styles/app/home2/funds-investment.module.scss';
import { useTranslation } from 'react-i18next';
import { Button } from 'react-kod';
import Boxes from './Boxes';
import Container from 'modules/Shared/Components/Container';
const FundsInvestment = () => {
  const { t } = useTranslation();
  const { ref, loading, data, hovered, setHover } = useFundsInvestment();
  return (
    <FundsInvestmentContext.Provider
      value={{
        data,
        loading,
      }}
    >
      <Container
        className={mergeClass(classes.fundsInvestment, 'only-desktop', [
          hovered,
          classes.hovered,
        ])}
        id="funds-investment-desktop"
        ref={ref}
      >
        <div className={classes.labelContainer}>
          <ArchiveBox size="48" color="var(--blue)" variant="Bold" />
          <p className={classes.title}>{t('InvestmentFunds')}</p>
          <CustomLink href={navigateTo.fundScreenerLanding}>
            <Button
              size="large"
              onMouseEnter={() => setHover(true)}
              onMouseLeave={() => setHover(false)}
              icon={<ShortArrowLeft />}
            >
              {t('fundView')}
            </Button>
          </CustomLink>
        </div>
        <Boxes hovered={hovered} />
      </Container>
    </FundsInvestmentContext.Provider>
  );
};

export default FundsInvestment;
