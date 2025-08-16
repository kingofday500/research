import { UserNoteType } from 'modules/MyNotes/Model';
import { ITopInfo } from 'modules/Option/Details/Models';
import RepeatIcon from 'modules/Shared/Components/Icons/RepeatIcon';
import TechnologyIcon from 'modules/Shared/Components/Icons/TechnologyIcon';
import LinkButton from 'modules/Shared/Components/LinkButton';
import OperationMenu from 'modules/Shared/Components/OperationMenu';
import styles from 'public/styles/app/option/details/access.module.scss';
import { Dispatch, SetStateAction } from 'react';
import { useTranslation } from 'react-i18next';

const Access = ({
  data,
  setUserNote,
  userNote,
}: {
  data: Pick<
    ITopInfo,
    'buyUrl' | 'tsetmcURL' | 'instrumentIsin' | 'optionName'
  >;
  userNote: UserNoteType;
  setUserNote: Dispatch<SetStateAction<UserNoteType>>;
}) => {
  const { t } = useTranslation();

  return (
    <div className={styles.wrapper}>
      <LinkButton
        size="medium"
        variant="secondary"
        className={styles.tradeButton}
        target={'_blank'}
        disabled={!data?.buyUrl}
        href={data?.buyUrl ?? '#'}
        icon={<RepeatIcon color="currentColor" size={12} />}
      >
        {t('buySell')}
      </LinkButton>
      <OperationMenu
        moreMenuItem={[
          {
            key: '1',
            // color:"var(--red)",
            icon: <TechnologyIcon />,
            href: data?.tsetmcURL,
            as: 'a',
            target: '_blank',
            label: <span>TSETMC</span>,
          }
        ]}
        id={data?.instrumentIsin as string}
        title={data?.optionName as string}
        entityType="stock"
        userNote={userNote}
        setUserNote={setUserNote}
      />
    </div>
  );
};

export default Access;
