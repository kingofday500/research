import { ScreenerContext } from 'modules/Shared/Context/Screener';
import useApi from 'modules/Shared/Hooks/useApi';
import {
  StrategyTypeEnum,
  TPreDefinedValue,
} from 'modules/Shared/Models/Screener';
import { useContext, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Input, Modal } from 'react-kod';
import SaveIcon from '../../Icons/SaveIcon';
const SaveFiltersModal = ({
  open,
  filters,
  onClose,
  saveUrl,
}: {
  open: boolean;
  onClose: () => void;
  filters: TPreDefinedValue[];
  saveUrl: string;
}) => {
  const { t } = useTranslation();
  const [title, setTitle] = useState('');
  const { executeStrategyFilters, userStrategies, setUserStrategies } =
    useContext(ScreenerContext);
  const [error, setError] = useState('');
  const [mutate, loading] = useApi<number | null>({
    isSso: true,
    onSuccess: (result) => {
      let str = {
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
      executeStrategyFilters(str);
      setUserStrategies((prev) => [...prev, str]);
      onClose();
    },
  });
  const handleChange = (e: any) => {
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
    mutate.post(saveUrl, {
      title,
      preDefinedValues: filters,
    });
  };
  return (
    <Modal
      className="save-modal"
      open={open}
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
