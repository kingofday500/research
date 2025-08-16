import { navigateToFundScreener } from 'config/routes';
import CustomLink from 'modules/Shared/Components/CustomLink';
import ChevronLeftIcon from 'modules/Shared/Components/Icons/ChevronLeftIcon';
import Table from 'modules/Shared/Components/Table';
import styles from 'public/styles/app/fund/best.module.scss';
import { useTranslation } from 'react-i18next';
import { Button } from 'react-kod';
import {
  Columns,
  FixedIncomeItem,
  FundBestResponse,
  GoldItem,
} from '../models';
import { useContext } from 'react';
import SharedContext from 'modules/Shared/Context';
import detectingIsMobile from 'helpers/utils/detectingIsMobile';

const Comparison = <T extends GoldItem | FixedIncomeItem>({
  data,
  columns,
  title,
  initSort,
}: {
  data: FundBestResponse<T>;
  columns: Columns<T>;
  title: string;
  initSort?: { key: string; mode: 'asc' | 'desc' };
}) => {
  const { t } = useTranslation();

  return (
    <section
      className={`${styles['fund-best-comparison']} ${styles['fund-best-spacing']}`}
    >
      <h2>{title}</h2>
      <div className="vertical-scroll-bar">
        <Table
          id="comparison"
          sortable
          columns={detectingIsMobile() ? columns.responsive : columns.desktop}
          data={data.list}
          hasPagination
          rowsPerPage={10}
          initSort={initSort}
          contentTextAlign="right"
          headerTextAlign="right"
          fixedLayout={!detectingIsMobile()}
          anchorCell
          rowKey={(item) => item.nationalCode}
        />
      </div>
      {data.list.length >= 10 ? (
        <CustomLink
          className={styles['comparison-screener-btn-link']}
          href={navigateToFundScreener({
            filters: data.filters.map((x) => ({
              id: x.columnId.toString(),
              value: x.value,
            })),
            valueIsJson: false,
          })}
          target={'_self'}
        >
          <Button
            size="large"
            className={styles['comparison-screener-btn']}
            variant="gray"
            icon={<ChevronLeftIcon color={'var(--blue)'} />}
          >
            {t('showOtherFunds')}
          </Button>
        </CustomLink>
      ) : null}
    </section>
  );
};

export default Comparison;
