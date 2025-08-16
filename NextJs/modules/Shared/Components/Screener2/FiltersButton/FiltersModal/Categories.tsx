import { TCategory } from 'modules/Shared/Models/Screener2';
import styles from 'public/styles/app/shared/screener/filters-modal/categories.module.scss';
import { Dispatch, SetStateAction } from 'react';
const Categories = ({
  selectedCategory,
  setCategory,
  setSearchText,
  data,
}: {
  selectedCategory: TCategory | null;
  setCategory: (category: TCategory | null) => void;
  setSearchText: Dispatch<SetStateAction<string>>;
  data: TCategory[];
}) => {
  // const ctx = useContext(context);
  const handleSelectCategory = (c: TCategory | null) => {
    setSearchText('');
    setCategory(c);
    if (c) {
      const $wrapper = document.getElementById('filter-items');
      const $categoryEl = document.getElementById(`category-${c.id}`);
      if ($wrapper && $categoryEl) {
        $wrapper.scrollTop = $categoryEl.offsetTop - 10;
      }
    }
  };
  return (
    <ul className={`${styles.categories} vertical-scroll-bar`}>
      {data.map((c, idx) => (
        <li
          key={idx}
          className={`${c.id === selectedCategory?.id || (idx === 0 && selectedCategory === null) ? styles.active : ''}`}
          role="button"
          onClick={() => handleSelectCategory(c)}
          title={c.title}
        >
          {c.title}
        </li>
      ))}
    </ul>
  );
};
export default Categories;
