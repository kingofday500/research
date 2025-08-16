import addreses from 'config/api/addresses';
import { FolderAdd } from 'iconsax-react';
import useApi from 'modules/Shared/Hooks/useApi';
import { IChartingLibraryWidget } from 'public/static/charting_library/charting_library';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Input, Modal } from 'react-kod';
import { TTradingViewContent } from '../model';
interface ISaveContentModal {
  tvWidget: IChartingLibraryWidget | null;
  isin: string;
  afterAdd: (newContent: TTradingViewContent) => void;
  onClose: () => void;
}
const SaveContentModal = ({
  tvWidget,
  isin,
  afterAdd,
  onClose,
}: ISaveContentModal) => {
  const { t } = useTranslation();
  const [name, setTitle] = useState('');
  const [error, setError] = useState('');
  const [add, loading] = useApi<number>({
    onSuccess: (contentId, params) => {
      if (contentId) {
        afterAdd({
          contentId,
          ...params,
        });
      }
    },
    isSso: true,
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

  const onAdd = () => {
    if (!name) {
      setError(t('required'));
      return;
    }
    tvWidget?.save(function (data) {
      add.post(addreses.userTradingviewAddOrUpdate, {
        name: name,
        content: JSON.stringify(data),
        isin,
      });
    });
  };
  return (
    <Modal
      className="save-modal"
      title={t('addNewAnalysis')}
      open={true}
      onClose={onClose}
      titleIcon={<FolderAdd size={20} />}
      onOk={onAdd}
      okText={t('create')}
      onOkLoading={loading}
    >
      <p>{t('pleaseEnterName')}</p>
      <Input
        hasError={!!error}
        placeholder={t('max20Characters')}
        onChange={handleChange}
        value={name}
      />
      {!!error && <small className="red">{error}</small>}
    </Modal>
  );
};
export default SaveContentModal;
