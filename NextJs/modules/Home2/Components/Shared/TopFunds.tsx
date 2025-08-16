import Table, { TableColumns } from 'modules/Shared/Components/Table';
import styles from 'public/styles/app/home2/shared/top-funds.module.scss';
import { Spinner, Tab, Tabs } from 'react-kod';
interface ITopFundsProps {
  loading: boolean;
  columns: TableColumns<unknown>[];
  activeTab?: string;
  setActiveTab: (tabKey: string) => void;
  handleRowClick: (item: unknown) => void;
  tabs: {
    key: string;
    title: string;
    data: any[];
  }[];
}
export const TopFunds = (props: ITopFundsProps) => {
  return (
    <div className={styles.topFunds}>
      {props.loading ? (
        <Spinner />
      ) : props.tabs.length ? (
        <Tabs
          variant="pill"
          activeTab={props.activeTab ? props.activeTab : undefined}
          onChange={props.setActiveTab}
        >
          {props.tabs.map((t) => (
            <Tab key={t.key} title={t.title} tabKey={t.key}>
              <div className={`${styles.tableContainer} vertical-scroll-bar horizontal-scroll-bar`}>
                <Table
                  anchorCell
                  headerTextAlign="right"
                  contentTextAlign="right"
                  handleRowClick={props.handleRowClick}
                  columns={props.columns}
                  data={t.data}
                />
              </div>
            </Tab>
          ))}
        </Tabs>
      ) : null}
    </div>
  );
};
