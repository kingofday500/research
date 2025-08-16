import { mergeClass } from 'helpers/utils/string';
import ListItem from 'modules/Shared/Components/ListItem';
import styles from 'public/styles/app/shared/list-more-info.module.scss';
import { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { Tooltip } from 'react-kod';
import InfoIcon from './Icons/InfoIcon';

type Props = {
  title?: ReactNode;
  hasheight?: boolean;
  list: {
    label: ReactNode;
    info?: string;
    value: ReactNode;
    hidden?: boolean;
    e2eId?: string;
  }[];
  twoColumn?: boolean;
};

const ListMoreInfo = ({
  title,
  list,
  twoColumn = false,
  hasheight = false,
}: Props) => {
  const { t } = useTranslation();
  return (
    <div>
      {title}
      <ListItem
        className={mergeClass(styles.listMoreInfo, [twoColumn, styles.twoColumn])}
        data={list.filter(({ hidden }) => !hidden)}
        itemClassName={() => (hasheight ? styles.liHeight : '')}
        renderItem={({ label, info, value ,e2eId}, idx) => (
          <>
            <span   className={mergeClass(styles.listTitle,)}>
              {typeof label === 'string' ? t(label) : label}
              {info && (
                <Tooltip title={t(info)}>
                  <InfoIcon size={14} />
                </Tooltip>
              )}
            </span>
            <span data-e2e-id={e2eId}>
            {value}
            </span>
              
          </>
        )}
      />
    </div>
  );
};

export default ListMoreInfo;
