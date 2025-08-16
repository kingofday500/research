import { apiMaskAddresses } from 'config/api/addresses';
import SaveIcon from 'modules/Shared/Components/Icons/SaveIcon';
import useApi from 'modules/Shared/Hooks/useApi';
import { StrategyTypeEnum, TStrategy } from 'modules/Shared/Models/Screener';
import {
  ChangeEvent,
  Dispatch,
  SetStateAction,
  useContext,
  useState,
} from 'react';
import { useTranslation } from 'react-i18next';
import { Input, Modal } from 'react-kod';
import { MainContext } from '../../context';
const SaveFiltersModal = ({
  onClose,
  userStrategies,
  setUserStrategies,
  selectUserStrategy,
}: {
  onClose: () => void;
  userStrategies: TStrategy[];
  setUserStrategies: Dispatch<SetStateAction<TStrategy[] | null>>;
  selectUserStrategy: Dispatch<SetStateAction<TStrategy | null>>;
}) => {
  const { t } = useTranslation();
  const [title, setTitle] = useState('');
  const [error, setError] = useState('');
  const { filters } = useContext(MainContext);
  const [mutate, loading] = useApi<number | null>({
    isSso: true,
    onSuccess: (result) => {
      const str = {
        id: result as number,
        count: 0,
        title,
        imageUrl: null,
        description: null,
        sortType: null,
        sortColumnId: null,
        type: StrategyTypeEnum.user,
        preDefinedValues: filters,
      };
      //addNewStrategy((p) => [...p, str]);
      setUserStrategies((s) => (s ? [...s, str] : [str]));
      selectUserStrategy(str);
      onClose();
    },
  });
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setError('');
    if (e.target.value.length > 20) {
      e.stopPropagation();
      e.preventDefault();
    } else {
      setTitle(e.target.value);
    }
  };
  const saveFilters = () => {
    if (userStrategies.some((x) => x.title === title)) {
      setError(t('duplicateTitle'));
      return;
    }
    mutate.post(apiMaskAddresses.marketMapUser, {
      title,
      preDefinedValues: filters,
    });
  };
  return (
    <Modal
      className="save-modal"
      open={true}
      onClose={onClose}
      onOkLoading={loading}
      titleIcon={<SaveIcon size={20} />}
      title={t('saveFilters')}
      onOk={saveFilters}
      okText={t('save')}
    >
      <p>{t('pleaseEnterListName')}</p>
      <Input
        hasError={!!error}
        placeholder={t('max20Characters')}
        onChange={handleChange}
        value={title}
      />
      {!!error && <small className="red">{error}</small>}
    </Modal>
  );
};
export default SaveFiltersModal;
