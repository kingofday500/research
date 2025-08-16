import { Refresh } from 'iconsax-react';
import styles from 'public/styles/app/shared/infinite-status.module.scss';
import { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { Button, Spinner } from 'react-kod';
import Empty from '../Empty';
type Props = {
  isError: boolean;
  isLoading: boolean;
  isLastPage: boolean;
  notCase: boolean;
  handleFetchNewPage: () => void;
  pageNumber: number;
  EmptyComponent?: ReactNode;
};

const InfiniteStatus = ({
  isError,
  isLoading,
  isLastPage,
  notCase,
  EmptyComponent,
  handleFetchNewPage,
  pageNumber,
}: Props) => {
  const { t } = useTranslation();
  const isFirstPage = +pageNumber === 1;
  return (
    <div className="center">
      {isLoading ? (
        <Spinner size={'large'} type="circle" />
      ) : notCase ? (
        (EmptyComponent ?? <Empty />)
      ) : (
        <div className={isFirstPage ? '' : styles.infinite_status}>
          {!isLoading && isLastPage && !isFirstPage ? (
            <span className={styles.infinite_status_allReceived}>
              {t('allItemsReceived')}
            </span>
          ) : (
            <>
              {isError && (
                <Button
                  onClick={handleFetchNewPage}
                  size="small"
                  icon={<Refresh size="14" color="#fff" />}
                >
                  {t('reload')}
                </Button>
              )}
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default InfiniteStatus;
