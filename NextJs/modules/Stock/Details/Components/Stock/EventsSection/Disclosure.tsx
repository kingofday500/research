import { checkIfToday, toPersianDate } from 'helpers/utils/date';
import { Link21 } from 'iconsax-react';
import ColorTag from 'modules/Shared/Components/ColorTag';
import Table, { TableColumns } from 'modules/Shared/Components/Table';
import { IDisclosures } from 'modules/Stock/Details/Models';
import styles from 'public/styles/app/stock/details/disclosure.module.scss';
import { useTranslation } from 'react-i18next';
enum disclosureType {
  a = 'الف',
  b = 'ب',
}
const Disclosure = ({ data }: { data: IDisclosures[] | undefined }) => {
  const { t } = useTranslation();
  const tableData = data?.map((item) => ({
    ...item,
    clock: item.publishTime,
  }));
  const columns: TableColumns<any>[] = [
    {
      key: 'disclosureType',
      title: t('disclosureType'),
      headClassName: 'disclosure-cell nowrap',
      cellClassName: 'text-center',
      render: (key, item) =>
        item.disclosureType === disclosureType.a ? (
          <ColorTag color="purple">{item.disclosureType}</ColorTag>
        ) : (
          item.disclosureType
        ),
    },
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
      key: 'clock',
      title: t('clock'),
      headClassName: 'hour-head',
      cellClassName: 'nowrap hour-cell',
      render: (key, item) => (
        <span>
          {toPersianDate(item.publishTime, {
            hour: '2-digit',
            minute: '2-digit',
          })}{' '}
          ”
        </span>
      ),
    },
    {
      key: 'title',
      title: t('title'),
      cellClassName: 'nowrap',
      headClassName: 'head_title',
      render: (key, item) => (
        <div className="title-text text_ellipsis" title="">
          {item.title}
        </div>
      ),
    },
    {
      key: 'link',
      title: 'codal',
      cellClassName: 'nowrap',
      render: (key, item) => (
        <a
          className="link"
          href={item.codalUrl}
          target={'_self'}
        >
          {t('goToCodalWebsite')}
          <Link21 size={12} />
        </a>
      ),
    },
  ];
  return (
    <div id="disclosure" className={styles.wrapper}>
      <Table
        columns={columns}
        data={tableData ?? []}
        headerTextAlign="right"
        contentTextAlign="right"
        anchorCell
      />
    </div>
  );
};

export default Disclosure;
