import { replaceUrl } from 'helpers/utils/queryString';
import { useRouter } from 'next/router';
import { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Select } from 'react-kod';

const QueueTypes = (props: {
  types: {
    value: any;
    label: any;
  }[];
  onSelect: (type: string) => void;
}) => {
  const router = useRouter();
  const defaultType = useMemo(() => {
    let t = router.query.queue_type;
    if (t) return t as string;
    else return 'all';
  }, []);
  const [type, setType] = useState(defaultType);
  const { t } = useTranslation();
  const handleTypeChange = (v: string) => {
    setType(v);
    props.onSelect(v);
    replaceUrl({ queue_type: v });
  };
  return (
    <Select
      className="only-desktop"
      placeholder={t('select')}
      onChange={handleTypeChange}
      value={type}
      data-testid="queue-types-select"
    >
      {props.types.map((item, idx) => (
        <Select.Option
          key={idx}
          value={item.value?.toString() as string}
          data-testid={`queue-types-select-item`}
        >
          {item.label}
        </Select.Option>
      ))}
    </Select>
  );
};
export default QueueTypes;
