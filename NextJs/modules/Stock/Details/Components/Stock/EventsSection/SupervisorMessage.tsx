import { checkIfToday, toPersianDate } from 'helpers/utils/date';
import { mergeClass } from 'helpers/utils/string';
import ColorTag from 'modules/Shared/Components/ColorTag';
import Table, { TableColumns } from 'modules/Shared/Components/Table';
import { StockMessages } from 'modules/Stock/Details/Models';
import dynamic from 'next/dynamic';
import styles from 'public/styles/app/stock/details/supervisor_message.module.scss';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

const MessageModal = dynamic(() => import('./MessageModal'));

const SupervisorMessage = ({ data }: { data: StockMessages[] | undefined }) => {
  const { t } = useTranslation();
  const [modalState, setModalState] = useState<{
    isOpen: boolean;
    data: StockMessages | null;
  }>({
    isOpen: false,
    data: null,
  });
  const handleModal = (item: StockMessages) => {
    setModalState({
      isOpen: true,
      data: item,
    });
  };
  const columns: TableColumns<any>[] = [
    {
      key: 'publishTime',
      title: t('date'),
      headClassName: 'time-head',
      cellClassName: 'time-cell',
      render: (key, item) =>
        checkIfToday(item.publishTime, {
          showExtraDate: false,
          returnByBoolean: true,
        }) ? (
          <ColorTag color="green">{t('today')}</ColorTag>
        ) : (
          toPersianDate(item.publishTime)
        ),
    },
    {
      key: 'publishTimeHour',
      title: t('clock'),
      headClassName: 'hour-head',
      cellClassName: 'nowrap hour-cell',
      render: (key, item) =>
        `${toPersianDate(item.publishTime, { hour: '2-digit', minute: '2-digit' })}”`,
    },
    {
      key: 'title',
      title: t('title'),
      cellClassName: 'nowrap cursor',
      render: (key, item) => (
        <div
          className={mergeClass('title-text', styles.cursorPointer)}
          onClick={() => handleModal(item)}
        >
          {item.title}
        </div>
      ),
    },
    // {
    //     key: "link",
    //     title: "",
    //     cellClassName: "left",
    //     render: (key, item) => (
    //         <a className="link" href={item.url} target="_blank">
    //             {t("goToTSETMCWebsite")}
    //             <Link21 size={12} />
    //         </a>
    //     )
    // }
  ];
  return (
    <div id="supervisor-message" className={styles.wrapper}>
      <Table<StockMessages>
        columns={columns}
        data={data ?? []}
        headerTextAlign="right"
        contentTextAlign="right"
        anchorCell
      />
      {modalState.isOpen ? (
        <MessageModal modalState={modalState} setModalState={setModalState} />
      ) : null}
    </div>
  );
};

export default SupervisorMessage;
