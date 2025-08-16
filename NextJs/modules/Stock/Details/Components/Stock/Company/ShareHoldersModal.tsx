import addresses from 'config/api/addresses';
import detectingIsMobile from 'helpers/utils/detectingIsMobile';
import { sortDesc } from 'helpers/utils/sort';
import { mergeClass } from 'helpers/utils/string';
import ManageNumber from 'modules/Shared/Components/ManageNumber';
import Table from 'modules/Shared/Components/Table';
import useApi from 'modules/Shared/Hooks/useApi';
import context from 'modules/Stock/Details/Context';
import { TShareHolderCode } from 'modules/Stock/Details/Models';
import styles from 'public/styles/app/stock/details/share-holders-modal.module.scss';
import { Dispatch, SetStateAction, useContext } from 'react';
import { useTranslation } from 'react-i18next';
import { Modal } from 'react-kod';
import ShareHoldersHistoryChart from './ShareHoldersHistoryChart';

const ShareHoldersModal = ({
  toggleModal,
  setToggleModal,
}: {
  toggleModal: string | null;
  setToggleModal: Dispatch<SetStateAction<string | null>>;
}) => {
  const { t } = useTranslation();
  // const [data, setData] = useState<TShareHolderCode | null>(null);
  const { instrumentIsin } = useContext(context) ?? {};

  const [_, loading, data] = useApi<TShareHolderCode>({
    autoGetUrl: `${addresses.stockDetailsOtherSharesByShareHolderCode}?code=${toggleModal}&isin=${instrumentIsin}`,

    // onSuccess: (res) => {
    //   if (res) setData(res);
    // },
  });
  const handleCloseModal = () => {
    setToggleModal(null);
  };
  const handleRowClick = (params: any) => {
    const target = '_self';
    window.open(params.pageUrl, target);
  };
  const othersColumns = [
    {
      title: 'symbol',
      key: 'symbol',
      render: (key: string, item: any) => (
        <div className="have-icon">
          <span>{item.symbol}</span>
        </div>
      ),
    },
    {
      title: 'stock',
      key: 'count',
      render: (key: string, item: any) => (
        <ManageNumber
          type='bigNum'
          value={item.count}

        />
      ),
    },
    {
      title: 'percent',
      key: 'percent',
      render: (key: string, item: any) => (
        <ManageNumber
          type='number'
          value={item.percent}
        />
      ),
    },
  ];
  return (
    <Modal
      fullscreen={detectingIsMobile()}
      onClose={handleCloseModal}
      className={`${styles.shareholders_modal}`}
      id="shareholders-modal"
      title={
        <div
          className={mergeClass(
            'header-modal edit-header',
            styles.shareholdersTitle
          )}
        >
          <span>
            <h4 className="hx">{data?.name}</h4>
          </span>
        </div>
      }
      open={Boolean(toggleModal)}
    >
      <div className={`${styles.wrapper}`}>
        <div className={`${styles.shareholder_chart}`}>
          <h3
          //   className={styles.title}
          >
            {t('historyofShareCounts')}
          </h3>
          <ShareHoldersHistoryChart data={data?.history} />
        </div>
        <div className={`${styles.shareholder_table}`}>
          {' '}
          <h3
          //   className={styles.title}
          >
            {t('otherShareholdersShares')}
          </h3>
          <div
            className={mergeClass(
              styles['table-container'],
              'vertical-scroll-bar'
            )}
          >
            <Table
              handleRowClick={handleRowClick}
              className={styles['others-table']}
              columns={othersColumns}
              data={data?.others?.sort(sortDesc('count')) ?? []}
            />
          </div>
        </div>
      </div>
    </Modal>
  );
};

export default ShareHoldersModal;
