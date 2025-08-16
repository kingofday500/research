import { Tag } from 'react-kod';

type DataItem = {
  id: number;
  title: string;
  text: string;
};

type FilterTagProps = {
  data: DataItem[];
  wrapper?: keyof JSX.IntrinsicElements;
  handleFilterClick: (id: number) => void;
  removeFilter: (id: number) => void;
};

const FilterTags = ({
  wrapper = 'div',
  data,
  handleFilterClick,
  removeFilter,
}: FilterTagProps) => {
  const WrapperEl = wrapper;
  return (
    <WrapperEl className="filter-tags">
      {data.map((x) => (
        <Tag
          key={x.id}
          title={x.title}
          role="button"
          onClick={() => handleFilterClick(x.id)}
          closable
          onClose={() => removeFilter(x.id)}
        >
          <span
            style={{
              wordWrap: 'break-word',
              wordBreak: 'break-word',
              whiteSpace: 'normal',
            }}
            dangerouslySetInnerHTML={{ __html: x.text }}
          ></span>
        </Tag>
      ))}
    </WrapperEl>
  );
};

export default FilterTags;
