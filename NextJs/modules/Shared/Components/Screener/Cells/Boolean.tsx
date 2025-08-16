import { KeyValue } from 'modules/Shared/Models';

const Boolean = ({ data, value }: { data: KeyValue[]; value: any }) => {
  const opt = data.find((x) => x.Key === value);
  return <span className={`text-right`}>{opt ? opt.Value : '-'}</span>;
};
export default Boolean;
