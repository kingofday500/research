import { navigateToStockScreener } from 'config/routes';
import CoGroupTable from 'modules/Shared/Components/CoGroupTable';
import ContextProvider from 'modules/Shared/Context/SymbolLiveDataContext/ContextProvider';
import { useRouter } from 'next/router';
import styles from 'public/styles/app/shared/co-group-section.module.scss';
import { CoGroupsInstrument } from '../../Models';
import OverviewTabsTitle from './OverviewTabsTitle';

const CoGroupSymbols = ({ data }: { data: CoGroupsInstrument }) => {

  const instrumentIsinList: string[] =
    data?.coGroupIsins
      ?.map((arr: any) => {
        return arr.instrumentIsin;
      })
      .filter((item) => !!item) ?? [];
  return (
    <ContextProvider isinList={instrumentIsinList}>
      <OverviewTabsTitle
        navigate={navigateToStockScreener({
          filters: data?.filter,
          groupId: data?.groupId,
          sort: data?.columnId ? { type: 'desc', id: data?.columnId } : undefined,
        })}
      />
      <div className={styles['coGroup_card']}>
        <div id={styles['co-group-symbols']} className="vertical-scroll-bar">
          <CoGroupTable data={data?.coGroupIsins} loading={!data} />
        </div>
      </div>
    </ContextProvider>
  );
};

export default CoGroupSymbols;
