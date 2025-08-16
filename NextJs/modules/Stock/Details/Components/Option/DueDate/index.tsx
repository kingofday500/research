import { useOptionDueDate } from '../../../Hooks/useOptionDueDate';
import { useDueDateColumns } from '../../../Hooks/useColumnDueDate';
import StockBaseInfoResponse from 'modules/Stock/Details/Models';
import { useTranslation } from 'react-i18next';
import { Card, Col, Row, TabButtons } from 'react-kod';
import styles from 'public/styles/app/stock/details/option-due-date.module.scss';
import Table from 'modules/Shared/Components/Table';
import Calendar2Icon from 'modules/Shared/Components/Icons/Calendar2Icon';
import DueDateItemsMobile from 'modules/Stock/Details/Components/Option/DueDate/DueDateItems.mobile';

const OptionDueDate = ({ data }: { data: StockBaseInfoResponse }) => {
  const { t } = useTranslation();

  const { loading, optionData, tabList, activeTabKey, handleChangeTab } =
    useOptionDueDate(data);

  const tableColumns = useDueDateColumns();

  const handleRowClick = (params: any) => {
    const target = '_self';
    window.open(params.pageUrl, target);
  };

  return (
    <Card>
      <Col>
        <Row className={styles.dateWrpper}>
          <div className={styles.dueDateTitle}>
            <Calendar2Icon size={20} />
            {t('dueDate')}:
          </div>
          <TabButtons
            className={styles.chartTabs}
            activeKey={activeTabKey}
            onChange={(key, tab) => handleChangeTab(tab)}
            tabs={tabList}
          />
        </Row>
        <div className={`${styles.dueDateContainer} vertical-scroll-bar`}>
          <div className="only-desktop">
            <Table
              className={styles.dueDateTable}
              columns={tableColumns}
              headerTextAlign="right"
              contentTextAlign="right"
              data={optionData ?? []}
              handleRowClick={handleRowClick}
              loading={loading}
              sortable
            />
          </div>
          <div className="only-mobile">
            <DueDateItemsMobile loading={loading} optionData={optionData!} />
          </div>
        </div>
      </Col>
    </Card>
  );
};

export default OptionDueDate;
