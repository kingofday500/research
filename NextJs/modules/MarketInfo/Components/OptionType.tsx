import { replaceUrl } from 'helpers/utils/queryString';
import SharedContext from 'modules/Shared/Context';
import { useRouter } from 'next/router';
import { useContext, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Select } from 'react-kod';
const OptionTypes = (props: {
  types: {
    value: any;
    label: any;
  }[];
  onSelect: (type: string) => void;
}) => {
  const { auth, setAuthModalInfo } = useContext(SharedContext);
  const router = useRouter();
  const defaultType = useMemo(() => {
    let t = router.query.option_type;
    if (t) return t as string;
    else return 'all';
  }, []);
  const [type, setType] = useState(defaultType);
  const { t } = useTranslation();
  const handleTypeChange = (v: string) => {
    if (!auth) {
      setAuthModalInfo({
        isOpen: true,
      });
      return;
    }
    setType(v);
    props.onSelect(v);
    replaceUrl({ option_type: v });
  };
  return (
    <Select className='only-desktop' placeholder={t('select')} onChange={handleTypeChange} value={type}>
      {props.types.map((item, idx) => (
        <Select.Option key={idx} value={item.value?.toString() as string}>
          {item.label}
        </Select.Option>
      ))}
    </Select>
  );
};
export default OptionTypes;
