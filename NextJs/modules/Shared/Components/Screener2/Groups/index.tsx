import { getQueryStrings, replaceUrl } from 'helpers/utils/queryString';
import { AddSquare } from 'iconsax-react';
import SharedContext from 'modules/Shared/Context';
import { ScreenerContext } from 'modules/Shared/Context/Screener2';
import { ScreenerTypeEnum, TGroup } from 'modules/Shared/Models/Screener2';
import dynamic from 'next/dynamic';
import { useRouter } from 'next/router';
import styles from 'public/styles/app/shared/screener/groups.module.scss';
import {
  Dispatch,
  MouseEvent as RMouseEvent,
  SetStateAction,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { createPortal } from 'react-dom';
import { useTranslation } from 'react-i18next';
import { Button, ITabItem, Popup, TabButtons } from 'react-kod';
import EditIcon from '../../Icons/EditIcon';
import MoreVerticalIcon from '../../Icons/MoreVerticalIcon';
import PlusIcon from '../../Icons/PlusIcon';
import TrashIcon from '../../Icons/TrashIcon';
import ColumnSettingMenu from './ColumnSettingMenu';
const AddWatchListModal = dynamic(() => import('./AddWatchListModal'));
const RenameUserTabModal = dynamic(() => import('./RenameUserGroupModal'));
const DeleteUserTabModal = dynamic(() => import('./DeleteUserGroupModal'));
interface IGroups {
  groups: TGroup[];
  disableGroupActions?: boolean;
  defaultGroup: TGroup;
  setGroups: Dispatch<SetStateAction<TGroup[]>>;
}
const Groups = (props: IGroups) => {
  const router = useRouter();
  const { t } = useTranslation();
  const ref = useRef<{ [key: string]: HTMLDivElement }>({});
  const editBtnRef = useRef<{ [key: string]: HTMLSpanElement }>({});
  const popupRef = useRef<HTMLDivElement>(null);
  const [groupForRename, setRenameTabModalOpen] = useState<TGroup | null>(null);
  const [groupForDelete, setDeleteTabModalOpen] = useState<TGroup | null>(null);
  const [groupForPopup, togglePopup] = useState<TGroup | null>(null);
  const [settingsIsOpen, toggleSettings] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const columnSettingBtnRef = useRef<HTMLDivElement>(null);
  const [activeGroupId, setActiveGroupId] = useState(props.defaultGroup.id);
  const {
    filters,
    type,
    executeEtfFilter,
    executeGroupFilters,
    handleUpdateGroupColumns,
    toggleStarModal,
    toggleToShowEtf,
  } = useContext(ScreenerContext);
  const {  auth, setAuthModalInfo } = useContext(SharedContext);
  const [isNewTabModalOpen, toggleNewTabModal] = useState(
    router.query.tab === 'open'
  );
  const [popupPosition, setPopupPosition] = useState<{
    top: number | string;
    left: number | string;
  }>({
    top: 'auto',
    left: 'auto',
  });
  const openPopup = (e: RMouseEvent<HTMLSpanElement>, g: TGroup) => {
    e.stopPropagation();
    let target = ref.current?.[g.id.toString()];
    if (!target) return;
    let rect = target.getBoundingClientRect();
    setActiveGroupId(g.id);
    executeGroupFilters(g, filters);
    setPopupPosition({
      left: rect.x + rect.width / 2 - 40,
      top: rect.top + rect.height + 10,
    });
    togglePopup(g);
  };
  const toggleRenameModal = (g: TGroup) => {
    if (groupForRename) {
      setRenameTabModalOpen(null);
    } else {
      setRenameTabModalOpen(g);
      togglePopup(null);
    }
  };
  const toggleDeleteModal = (g: TGroup) => {
    if (groupForDelete) {
      setDeleteTabModalOpen(null);
    } else {
      setDeleteTabModalOpen(g);
      togglePopup(null);
    }
  };
  const popupItems = (g: TGroup) => [
    {
      onClick: (e: RMouseEvent) => {
        e.stopPropagation();
        toggleStarModal(true);
      },
      icon: <AddSquare size={18} />,
      title: t(
        type === ScreenerTypeEnum.stockScreener ? 'addStock' : 'addFund'
      ),
    },
    {
      onClick: (e: RMouseEvent) => {
        e.stopPropagation();
        toggleRenameModal(g);
      },
      icon: <EditIcon size={18} />,
      title: t('rename'),
    },
    {
      onClick: (e: RMouseEvent) => {
        e.stopPropagation();
        toggleDeleteModal(g);
      },
      className: 'red',
      icon: <TrashIcon size={18} color={'var(--red)'} />,
      title: t('removeTab'),
    },
  ];
  const tabs = useMemo(() => {
    let tabs: ITabItem[] = [
      ...(props.groups
        ?.filter((g) => g.type !== 'user')
        .map((g) => ({
          key: g.id.toString(),
          type: g.type,
          text: g.title,
          size: 'small',
          'data-testid': `columns-group-${g.title}`,
        })) ?? []),
      ...(props.groups
        ?.filter((g) => g.type === 'user')
        .map((g) => ({
          key: g.id.toString(),
          type: g.type,
          text: (
            <div
              className={styles.customGroup}
              ref={(r) => {
                if (r) ref.current[g.id.toString()] = r;
              }}
            >
              <a>{g.title}</a>
              {!props.disableGroupActions && (
                <span
                  className={styles.more}
                  onClick={(e) => openPopup(e, g)}
                  ref={(r) => {
                    if (r) editBtnRef.current[g.id.toString()] = r;
                  }}
                >
                  <MoreVerticalIcon
                    className={`${groupForPopup ? 'active' : ''} edit-tab-btn`}
                    size={12}
                  />
                </span>
              )}
            </div>
          ),
        })) ?? []),
    ];
    if (!props.disableGroupActions)
      tabs.push({
        key: 'add',
        className: styles.add,
        'data-testid': `newWatchList-btn`,
        text: (
          <>
            <PlusIcon size={14} />
            {t('newWatchList')}
          </>
        ),
      });
    return tabs;
  }, [props.groups]);
  const onSelectGroup = (id: string, t: any) => {
    if (id === 'add') {
      if (!auth) {
        // router.replace({
        //   query: { ...router.query, tab: 'open' },
        // });
        setAuthModalInfo({
          isOpen: true,
          onClose: () => {
            delete router.query.tab;
            router.replace(
              {
                query: { ...router.query },
              },
              undefined,
              { shallow: true }
            );
          },
        });
        return;
      }
      isNewTabModalOpen ? toggleNewTabModal(false) : toggleNewTabModal(true);
    } else {
      let gId = t.type === 'user' ? id : parseInt(id);
      if (activeGroupId === gId) return;
      const group = props.groups.find((x) => x.id === gId);
      setActiveGroupId(gId);
      handleUpdateGroupColumns(group!);
      executeGroupFilters(group!, filters);
      if (t.type !== 'user') {
        replaceUrl({ groupId: gId.toString() }, 'add');
      } else {
        const qs = getQueryStrings();
        delete qs.groupId;
        replaceUrl({ groupId: gId.toString() }, 'remove');
      }
    }
  };
  const afterAdding = useCallback((g: TGroup) => {
    if(type === ScreenerTypeEnum.etfScreener)
    {
      toggleToShowEtf?.current?.(true);
      executeEtfFilter(true, filters);
    }
    props.setGroups((s) => [...s, g]);
    const qs = getQueryStrings();
    delete qs.groupId;
    replaceUrl({ groupId: g.id.toString() }, 'remove');
    handleUpdateGroupColumns(g);
    setActiveGroupId(g.id);
    executeGroupFilters(g!, filters);
    toggleNewTabModal(false);
  }, []);
  const afterDelete = useCallback(
    (id: string) => {
      props.setGroups((s) => s.filter((x) => x.id.toString() !== id));
      const fallBackGroup = props.groups[0];
      setDeleteTabModalOpen(null);
      handleUpdateGroupColumns(fallBackGroup);
      setActiveGroupId(fallBackGroup.id);
      executeGroupFilters(fallBackGroup!, filters);
    },
    [props.groups]
  );
  const afterRename = useCallback(
    (g: TGroup) => {
      props.setGroups((s) => s.map((x) => (x.id.toString() !== g.id ? x : g)));
      setDeleteTabModalOpen(null);
      handleUpdateGroupColumns(g);
      setActiveGroupId(g.id);
      executeGroupFilters(g!, filters);
      setRenameTabModalOpen(null);
    },
    [props.groups]
  );
  const handleToggleSettings = () => {
    if (!auth) {
      setAuthModalInfo({
        isOpen: true,
      });
      return;
    }
    toggleSettings((prev) => (prev ? false : true));
  };
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (
        popupRef.current &&
        !popupRef.current.contains(e.target as Node) &&
        groupForPopup &&
        !editBtnRef.current[groupForPopup.id.toString()]?.contains(
          e.target as Node
        )
      ) {
        togglePopup(null);
      }
    };
    document.addEventListener('mousedown', onClick);
    return () => {
      document.removeEventListener('mousedown', onClick);
    };
  }, [groupForPopup]);
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (
        menuRef.current &&
        !menuRef.current.contains(e.target as Node) &&
        !columnSettingBtnRef.current?.contains(e.target as Node)
      ) {
        toggleSettings(false);
      }
    };
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, [menuRef]);
  return (
    <>
      <TabButtons
        variant='pill'
        mobileVariant='ink-bar'
        className={styles.groups}
        activeKey={activeGroupId?.toString() ?? ''}
        onChange={(id, t) => onSelectGroup(id, t)}
        tabs={tabs}
        thresholdCentralizeTab={50}
      />
      {!props.disableGroupActions && (
        <>
          {isNewTabModalOpen ? (
            <AddWatchListModal
              groups={props.groups}
              afterAdding={afterAdding}
              open={isNewTabModalOpen}
              onClose={() => toggleNewTabModal(false)}
            />
          ) : null}
          {!!groupForRename && (
            <RenameUserTabModal
              columnGroup={groupForRename}
              open={true}
              onClose={() => setRenameTabModalOpen(null)}
              afterRename={afterRename}
            />
          )}
          {!!groupForDelete && (
            <DeleteUserTabModal
              columnGroup={groupForDelete}
              open={true}
              onClose={() => setDeleteTabModalOpen(null)}
              afterDelete={afterDelete}
            />
          )}
          {!!groupForPopup &&
            createPortal(
              <Popup
                items={popupItems(groupForPopup)}
                style={popupPosition}
                popupRef={popupRef}
                open={true}
                className={styles.actions}
                data-testid="popUp-Custom-watchList"
              />,
              document.body
            )}
        </>
      )}
      <Button
        id={styles.columnsSettingBtn}
        variant="link"
        onClick={handleToggleSettings}
        ref={columnSettingBtnRef}
        ariaLabel={t('columnSettings')}
        data-testId={'setting-btn'}
      >
        <MoreVerticalIcon
          className={settingsIsOpen ? styles.selected : ''}
          size={16}
        />
      </Button>
      {settingsIsOpen && <ColumnSettingMenu ref={menuRef} />}
    </>
  );
};
export default Groups;
