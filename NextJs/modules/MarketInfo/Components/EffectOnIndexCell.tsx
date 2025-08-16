import { CustomCellRendererProps } from 'ag-grid-react';
import ManageNumber from 'modules/Shared/Components/ManageNumber';
import styles from 'public/styles/app/market-info/market-info.module.scss';

const EffectOnIndex = (params: CustomCellRendererProps) => {
  return (
    <div className={styles.effectOnIndex}>
      <ManageNumber type='number' value={params.data.affect} redGreenColor />
      {params.data.marketName}
    </div>

  );
};
export default EffectOnIndex;
