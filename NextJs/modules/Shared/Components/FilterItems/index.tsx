import { toPersianDate } from 'helpers/utils/date';
import { sortAsc } from 'helpers/utils/sort';
import { mergeClass } from 'helpers/utils/string';
import {
  FilterTypeEnum,
  TCategory,
  TColumn,
  TFilterInfo,
  TFilterProps,
  TPreDefinedValue,
} from 'modules/Shared/Models/Screener';
import styles from 'public/styles/app/shared/filter-items2/index.module.scss';
import React, {
  Dispatch,
  ElementType,
  ReactNode,
  SetStateAction,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import CheckboxList from './CheckboxList';
import ColoredCheckboxList from './ColoredCheckboxList';
import DateRangeFilter from './DateRangeFilter';
import MinFilter from './MinFilter';
import MultiSelect from './MultiSelect';
import MultiSelectRange from './MultiSelectRange';
import NumberRangeFilter from './NumberRangeFilter';
import RadioGroupFilter from './RadioGroupFilter';
import SingleSelect from './SingleSelect';
import SingleSelectNumberRange from './SingleSelectNumberRange';
import SingleSelectWithToggle from './SingleSelectWithToggle';
import SliderFilter from './SliderFilter';
import StringFilter from './StringFilter';

const FilterItems = ({
  selectCategory,
  modalId,
  searchText,
  filters,
  columns,
  categories,
  setFilters,
}: {
  selectCategory?: (category: TCategory | null) => void;
  modalId?: string;
  filters: TPreDefinedValue[];
  setFilters: Dispatch<SetStateAction<TPreDefinedValue[]>>;
  searchText: string;
  columns: TColumn[];
  categories?: TCategory[];
}) => {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const startX = useRef<number>(0);
  const [searchedFilters, setSearchedFilters] = useState(columns ?? []);
  var tempCategoryId: number | null = null;
  const handleScroll = () => {
    const categoryDivs = document.querySelectorAll('[id^="category-"]');
    let id = 0;
    const visibleAreaTop = wrapperRef.current?.scrollTop ?? 0;
    const visibleAreaBottom =
      (wrapperRef.current?.scrollTop ?? 0) +
      (wrapperRef.current?.clientHeight ?? 0);
    for (let div of categoryDivs) {
      const elm = div as HTMLElement;
      const categoryTop = elm.offsetTop;
      const categoryBottom = categoryTop + elm.offsetHeight;
      if (
        categoryTop >= visibleAreaTop &&
        categoryBottom <= visibleAreaBottom
      ) {
        id = parseInt(div.id.replace('category-', ''));
        break;
      }
    }
    if (id && categories && selectCategory) {
      const newCat = categories.find((x) => x.id === id);
      if (newCat) selectCategory?.(newCat);
    }
  };
  const onTouchStart = (e: React.TouchEvent) => {
    startX.current = e.touches[0].clientX;
  };
  const onTouchMove = (e: React.TouchEvent) => {
    if (startX === null) return;
    //const currentX = e.touches[0].clientX;
    //const deltaX = currentX - startX.current;
    // if (deltaX > 100) {
    //     let swipToTab: Category | undefined;
    //     if (!selectedCategory) {
    //         swipToTab = categories?.[1];
    //     }
    //     else if (selectedCategory?.id === categories?.[categories.length - 1].id) {
    //         swipToTab = categories?.[0];
    //     }
    //     else {
    //         const idx = categories?.findIndex(c => c.id === selectedCategory.id);
    //         console.log(idx)
    //         if (typeof idx !== 'undefined' && ~idx) {
    //             swipToTab = categories?.[idx + 1];
    //         }
    //     }
    //     console.log(categories, swipToTab)
    //     if (swipToTab)
    //         selectCategory?.(swipToTab);
    //     e.stopPropagation();
    //     startX.current = 0;
    // } else if (deltaX < -100) {
    //     const swipedTab = selectedCategory?.id === categories?.[0].id ? categories?.[categories.length - 1] : categories?.[categories.findIndex(c => c.id === selectedCategory?.id) - 1]
    //     selectCategory?.(swipedTab ?? null)
    //     startX.current = 0;
    // }
  };
  const onTouchEnd = () => {
    startX.current = 0;
  };
  const addFilter = useCallback((column: TFilterInfo, value: any) => {
    setFilters((s) => {
      let exist = s.some((x) => x.columnId === column.id);
      let disabledFilters: number[] = [];
      let v = JSON.stringify(value);
      if (column.disabledFilters?.length) {
        switch (column.filterType) {
          case FilterTypeEnum.CheckBox:
          case FilterTypeEnum.MultiSelect:
            disabledFilters = column.disabledFilters
              .filter(
                (dis) =>
                  Array.isArray(dis[1]) &&
                  dis[1].length === value.length &&
                  dis[1]
                    .map((v: any) => v.toString())
                    .every((v: string) => value.includes(v))
              )
              .map((x) => x[0]);
            break;
          case FilterTypeEnum.RadioButton:
          case FilterTypeEnum.SingleSelect:
            disabledFilters = column.disabledFilters
              .filter((dis) => dis[1].toString() === value)
              .map((x) => x[0]);
            break;
          //case FilterTypeEnum.NumberRange:
          //disabledFilters = column.disabledFilters.filter(dis => dis[1].toString() === value).map(x => x[0]);
          //break;
          case FilterTypeEnum.DateRange:
            disabledFilters = column.disabledFilters
              .filter(
                (dis) =>
                  (dis[1][0]
                    ? value[0]
                      ? toPersianDate(new Date(value[0])) ===
                        toPersianDate(new Date(dis[1][0]))
                      : false
                    : true) &&
                  (dis[1][1]
                    ? value[1]
                      ? toPersianDate(new Date(value[1])) ===
                        toPersianDate(new Date(dis[1][1]))
                      : false
                    : true)
              )
              .map((x) => x[0]);
            break;
          default:
            break;
        }
      }
      if (exist)
        return s
          .map((x) => {
            if (x.columnId !== column.id) return x;
            else
              return {
                ...x,
                value: JSON.stringify(value),
                disabledFilters,
              };
          })
          .filter((x) => !disabledFilters.includes(x.columnId));
      else {
        return [
          ...s.filter((x) => !disabledFilters.includes(x.columnId)),
          {
            columnId: column.id as number,
            title: column.filterTitle ?? '',
            filterType: column.filterType,
            data: column.data,
            value: v,
            disabledFilters,
          },
        ];
      }
    });
  }, []);
  const removeFilter = useCallback((filter: TFilterInfo) => {
    setFilters((s) =>
      s.some((x) => x.columnId === filter.id)
        ? s.filter((x) => x.columnId !== filter.id)
        : s
    );
  }, []);
  const filterElements = useMemo(
    () =>
      columns
        .filter((x) => x.categoryId)
        .sort(sortAsc('filterOrder'))
        ?.map((f, idx) => {
          let prevFilter = filters.find((x) => x.columnId === f.id);
          let disabled = filters.some(
            (x) => !!x.disabledFilters?.includes(f.id as number)
          );
          let Filter: ElementType<TFilterProps> | null = null;
          let Label: ReactNode | null = (
            <div
              id={`filter-lbl-${f.id}`}
              title={f.filterTitle ?? ''}
              className={styles.title}
            >
              <label
                dangerouslySetInnerHTML={{ __html: f.filterTitle ?? '' }}
              ></label>
              {f.subTitle ? (
                <span className={styles.subtitle}>{f.subTitle}</span>
              ) : null}
            </div>
          );
          switch (f.filterType) {
            case FilterTypeEnum.MultiSelect:
              Filter = (params: any) => (
                <MultiSelect {...params} showOptionOrder={false} />
              );
              break;
            case FilterTypeEnum.MultiSelectWithSort:
              Filter = (params: any) => (
                <MultiSelect {...params} showOptionOrder={true} />
              );
              break;
            case FilterTypeEnum.SingleSelect:
              Filter = SingleSelect;
              break;
            case FilterTypeEnum.CheckBox:
              Filter = CheckboxList;
              break;
            case FilterTypeEnum.NumberSlider:
              Filter = SliderFilter;
              break;
            case FilterTypeEnum.NumberRange:
              Filter = NumberRangeFilter;
              break;
            case FilterTypeEnum.MultiSelectSlider:
              Filter = MultiSelectRange;
              Label = null;
              break;
            case FilterTypeEnum.ColoredCheckBox:
              Filter = ColoredCheckboxList;
              break;
            case FilterTypeEnum.DateRange:
              Filter = DateRangeFilter;
              break;
            case FilterTypeEnum.ExactValue:
              Filter = StringFilter;
              break;
            case FilterTypeEnum.Min:
              Filter = MinFilter;
              break;
            case FilterTypeEnum.SingleSelectNumberRange:
              Filter = SingleSelectNumberRange;
              break;
            case FilterTypeEnum.RadioButton:
            case FilterTypeEnum.Boolean:
              Filter = RadioGroupFilter;
              break;
            case FilterTypeEnum.SingleSelectWithToggle:
              Filter = SingleSelectWithToggle;
              break;
            default:
              Filter = null;
              break;
          }
          const hidden = !searchedFilters.some((x) => x.id === f.id);
          let addCategoryHashtag: boolean = false;
          if (tempCategoryId !== f.categoryId && Filter !== null) {
            addCategoryHashtag = true;
            tempCategoryId = f.categoryId;
          }
          return Filter ? (
            <React.Fragment key={f.id}>
              {addCategoryHashtag && (
                <div id={`category-${f.categoryId}`}></div>
              )}
              <div
                className={mergeClass(
                  styles.filter,
                  [idx === 0, 'first'],
                  [hidden, styles.hide]
                )}
                data-testid="filter-item"
              >
                {Label}
                {Filter ? (
                  <Filter
                    id={`filter-${f.id}`}
                    modalId={modalId}
                    column={f}
                    addFilter={addFilter}
                    removeFilter={removeFilter}
                    prevValue={
                      prevFilter?.value ? JSON.parse(prevFilter.value) : null
                    }
                    disabled={disabled}
                    data-testid={`filter-${f.id}`}
                  />
                ) : null}
              </div>
            </React.Fragment>
          ) : null;
        }),
    [columns, filters, searchedFilters]
  );
  useEffect(() => {
    if (!searchText) {
      setSearchedFilters(columns ?? []);
      return;
    }
    let searchResult = columns.filter(
      (x) =>
        x.categoryId &&
        `${x.title} ${x.subTitle} ${x.filterTitle} 
         ${x.filterType === FilterTypeEnum.CheckBox ? x.data.map((item: any) => item.Value).join(' ') : ''}`
          .toLowerCase()
          .indexOf(searchText.toLowerCase()) >= 0
    );

    setSearchedFilters(searchResult ?? []);
    selectCategory?.(null);
  }, [searchText]);
  return (
    <div
      onTouchStart={onTouchStart}
      onTouchMove={onTouchMove}
      onTouchEnd={onTouchEnd}
      onScroll={handleScroll}
      ref={wrapperRef}
      id="filter-items"
      className={mergeClass(
        styles.filterItems,
        'vertical-scroll-bar',
        'horizontal-scroll-bar'
      )}
    >
      {filterElements}
    </div>
  );
};
export default FilterItems;
