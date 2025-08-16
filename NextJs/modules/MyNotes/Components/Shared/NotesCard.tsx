import { apiMaskAddresses } from 'config/api/addresses';
import DOMPurify from 'dompurify';
import { toPersianDate } from 'helpers/utils/date';
import { convertToPageUrl } from 'helpers/utils/string';
import { Edit, Monitor, More, Notification, Trash } from 'iconsax-react';
import CustomImage from 'modules/Shared/Components/CustomImage';
import CustomLink from 'modules/Shared/Components/CustomLink';
import sharedContext from 'modules/Shared/Context';
import useApi from 'modules/Shared/Hooks/useApi';
import dynamic from 'next/dynamic';
import styles from 'public/styles/app/my-notes/card-notes.module.scss';
import { Dispatch, SetStateAction, useContext, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Button, Card, SingleMenu } from 'react-kod';
import { descriptionConstant } from '../../Constant';
import { DataModal, ListNote } from '../../Model';
import NotesDataEntry from './NotesDataEntry';
const MyNoteModal = dynamic(() => import('../MyNoteModal'));

enum TypeModalContent {
  more = 'more',
  edit = 'edit',
  delete = 'delete',
}
const SAFE_WORD = 129;
const NoteCard = ({
  data,
  setItems,
}: {
  data: ListNote;
  setItems: Dispatch<SetStateAction<ListNote[]>>;
}) => {
  const [statusModal, toggleModal] = useState<
    'more' | 'edit' | 'delete' | null
  >(null);
  const [dataEntry, setDataEntry] = useState<string>('');
  const { t } = useTranslation();
  const sharedCtx = useContext(sharedContext);
  const [updateNote, loadingUpdateNote] = useApi<boolean>({
    checkAuth: true,
    isSso: true,
    onSuccess: (res) => {
      if (res) {
        toggleModal(null);
        setItems((prev) => {
          const updatedItems = prev.map((item) => {
            if (item.id === data.id) {
              return { ...item, description: dataEntry || '' };
            }
            return item;
          });
          return updatedItems;
        });
        setDataEntry('');
      }
    },
  });
  const [deleteNote, loadingDeleteNote] = useApi<boolean>({
    checkAuth: true,
    isSso: true,
    onSuccess: (res) => {
      if (res) {
        toggleModal(null);
        setItems((prev) => prev.filter((item) => item.id !== data.id));
      }
    },
  });
  const handleUpdateNote = () => {
    updateNote.put(`${apiMaskAddresses.note}/${data.id}`, {
      entityId: data.entityId,
      description: DOMPurify.sanitize(dataEntry, {
        USE_PROFILES: { html: false },
      }),
      entityType: data.entityType,
      id: data.id,
    });
  };
  const handleDeleteNote = () => {
    deleteNote.delete(`${apiMaskAddresses.note}/${data.id}`);
  };

  const handleOperation = (key: string) => {
    if (key === '2') {
      setDataEntry(data.description);
      toggleModal(TypeModalContent.edit);
    } else {
      toggleModal(TypeModalContent.delete);
    }
  };
  const dataModal: DataModal = useMemo(() => {
    return {
      more: {
        header: (
          <div className={`${styles['header-label']}`}>
            <CustomImage
              src={data.icon}
              width={24}
              height={24}
              alt={data.alt}
            />
            <h2>{data.title}</h2>
          </div>
        ),
        content: (
          <div className={`${styles.more_description_modal}`}>
            {data.description}
          </div>
        ),
        footer: '',
      },
      edit: {
        header: (
          <div className={`${styles['header-label']}`}>
            <Edit size={22} />
            <span>
              {t('edit')} {t('note')} {t('for')} {data.title}
            </span>
          </div>
        ),
        content: (
          <NotesDataEntry
            value={dataEntry}
            handleGetDataEntry={(value) => setDataEntry(value)}
          />
        ),
        footer: (
          <Button loading={loadingUpdateNote} onClick={handleUpdateNote}>
            {t('save')}
          </Button>
        ),
      },
      delete: {
        header: (
          <div className={`${styles['header-label']}`}>
            <Trash size={22} color="var(--red)" />
            <span>
              {t('delete')} {t('note')}
            </span>
          </div>
        ),
        content: descriptionConstant.confirmDelete,
        footer: (
          <div className={styles['delete-footer']}>
            <Button
              onClick={() => toggleModal(null)}
              danger
              variant="secondary"
            >
              {t('no')}
            </Button>
            <Button onClick={handleDeleteNote} loading={loadingDeleteNote}>
              {t('yes')}
            </Button>
          </div>
        ),
      },
    };
  }, [dataEntry, sharedCtx.auth]);
  const action = useMemo(
    () => [
      {
        key: '2',
        label: t('edit'),
        icon: <Edit size={18} />,
      },
      {
        key: '3',
        label: <div className="red">{t('delete')}</div>,
        icon: <Trash size={18} color={'var(--red)'} />,
      },
    ],
    [data, sharedCtx.auth]
  );
  return (
    <Card className={styles['note-card']}>
      <div className={styles['header-card']}>
        <CustomLink
          href={convertToPageUrl(data?.pageUrl)}
          target={'_self'}
          className={styles['header-label']}
        >
          <CustomImage src={data.icon} width={24} height={24} alt={data.alt} />
          <h2>{data.title}</h2>
        </CustomLink>
        <SingleMenu
          anchor={
            <Button
              className="more-icon"
              ariaLabel={t('userActions')}
              children={<More size={18} />}
              variant="ghost"
            />
          }
          onClick={handleOperation}
          items={action as any}
          className="left-menu"
        />
      </div>
      <div className={styles['body-card']}>
        <div className={styles['content-card']} />
        {data.description}
        <div className={styles['sticky_card_footer']}>
          {data.description?.length > SAFE_WORD && (
            <div
              onClick={() => toggleModal(TypeModalContent.more)}
              className={styles['more-description']}
            >{`${t('more')}...`}</div>
          )}
          <div className={styles['time-create']}>
            {toPersianDate(data.createdAt)}
          </div>
        </div>
      </div>

      <div className={styles['footer-card']}>
        {true ? (
          <div className={styles['no-reminder']}>
            <Notification size={18} />
            <div>{t('noReminder')}</div>
          </div>
        ) : (
          <div className={`${styles.reminder} ${false ? styles.expired : ''}`}>
            <Notification
              size={18}
              color={true ? 'var(--red)' : 'var(--icon)'}
            />
            <div className={styles['reminder-time']}>
              <span>{toPersianDate('2023-09-19T10:55:29')}</span>
              <span>|</span>
              <span>
                {"''"}
                {toPersianDate('2023-09-19T10:55:29', {
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </span>
            </div>
            <Monitor size={18} color={'var(--purple)'} />
            {/* <CustomIcon size={18} icon={MobileProgramming} color={"var(--purple)"} />
            <CustomIcon size={18} icon={SmsTracking} color={"var(--purple)"} /> */}
          </div>
        )}
      </div>
      {statusModal && (
        <MyNoteModal
          dataModal={dataModal}
          setDataEntry={setDataEntry}
          statusModal={statusModal}
          toggleModal={toggleModal}
        />
      )}
    </Card>
  );
};

export default NoteCard;
