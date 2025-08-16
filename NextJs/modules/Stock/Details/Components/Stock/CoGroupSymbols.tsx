import { apiMaskAddresses } from 'config/api/addresses';
import { navigateToStockScreener } from 'config/routes';
import { Filter } from 'iconsax-react';
import CoGroupTable from 'modules/Shared/Components/CoGroupTable';
import CustomLink from 'modules/Shared/Components/CustomLink';
import ContextProvider from 'modules/Shared/Context/SymbolLiveDataContext/ContextProvider';
import useApi from 'modules/Shared/Hooks/useApi';
import useIntersectionObserver from 'modules/Shared/Hooks/useIntersectionObserver';
import context from 'modules/Stock/Details/Context';
import styles from 'public/styles/app/shared/co-group-section.module.scss';
import { useContext } from 'react';
import { useTranslation } from 'react-i18next';
import { Card } from 'react-kod';
import { CoGroupsInstrument } from '../../Models';

const CoGroupSymbols = () => {
  const { t } = useTranslation();
  const { instrumentIsin } = useContext(context) ?? {};

  const [getCoGroup, loading, res] = useApi<CoGroupsInstrument>({
    initLoading: false,
  });
  const { ref } = useIntersectionObserver({
    options: {
      visibilityPercentage: 0,
      offset: '400px',
    },
    callback(entry, _, prev) {
      if (entry.isIntersecting && !res && !prev) {
        if (loading) {
          null;
        } else {
          getCoGroup.get(
            `${apiMaskAddresses.stockDetailsCoGroups}?isin=${instrumentIsin}`
          );
        }
      }
    },
  });

  const instrumentIsinList: string[] =
    res?.coGroups
      .map((arr: any) => {
        return arr.instrumentIsin;
      })
      .filter((item) => !!item) ?? [];

  return (
    <ContextProvider isinList={instrumentIsinList}>
      <Card
        className={styles['coGroup_card']}
        title={
          <div className={styles['cogroup_header']}>
            <h2 className={styles['co-group-title']}>
              <span>
                {t('coGroupSymbols')}{' '}
                {res?.sectorName ? `(${res.sectorName})` : null}{' '}
              </span>
            </h2>

            <CustomLink
              href={navigateToStockScreener({ filters: res?.filters })}
              className={styles['navigate_screener']}
            >
              <span>{t('watch')}</span>
              <Filter size={12} color="var(--blue)" />
            </CustomLink>
          </div>
        }
      >
        <div
          ref={ref}
          id={styles['co-group-symbols']}
          className="vertical-scroll-bar"
        >
          <CoGroupTable data={res?.coGroups} loading={loading} />
        </div>
      </Card>
    </ContextProvider>
  );
};

export default CoGroupSymbols;
