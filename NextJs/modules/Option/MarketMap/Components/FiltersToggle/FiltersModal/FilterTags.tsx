import { toPersianDate } from 'helpers/utils/date';
import { shortText } from 'helpers/utils/string';
import SharedFilterTags from 'modules/Shared/Components/FilterTags';
import { KeyValue } from 'modules/Shared/Models';
import { TCategory } from 'modules/Shared/Models/Screener2';
import {
  FilterTypeEnum,
  TFilterInfo,
  TFilter,
} from 'modules/Shared/Models/Screener2';
import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';

const FilterTags = ({
  filters,
  filtersInfo,
  categories,
  onRemoveFilter,
  goToFilters,
}: {
  filters: TFilter[];
  filtersInfo: TFilterInfo[];
  onRemoveFilter?: (id?: number) => void;
  goToFilters: (id?: number) => void;
  categories?: TCategory[];
}) => {
  const { t } = useTranslation();
  const data: { id: number; text: string; title: string }[] = useMemo(() => {
    const result = [];
    let text = '';
    let options = null;
    let option = null;
    const maxChar = 40;
    for (const f of filters) {
      text = shortText(f.title, maxChar);
      if (f.value === null) continue;
      const value = JSON.parse(f.value);

      switch (f.type) {
        case FilterTypeEnum.CheckBox:
        case FilterTypeEnum.ColoredCheckBox:
        case FilterTypeEnum.MultiSelect:
          options = (f.data as string[]).filter((x) =>
            (value as (string | number)[])
              .map((v) => v.toString())
              .includes(x.toString())
          );
          result.push({
            text: shortText(
              `${text}: ${options
                ?.map((opt) => shortText(opt, 20))
                .join(', ')}`,
              maxChar
            ),
            title: `${f.title}: ${options
              ?.map((opt) => opt, 20)
              .join(', ')}`,
            id: f.filterInfoId,
          });
          break;
        case FilterTypeEnum.SingleSelect:
          option = (f.data as string[]).find((x) => value === x);
          result.push({
            text: shortText(`${text}: ${option}`, maxChar),
            title: `${f.title}: ${option}`,
            id: f.filterInfoId,
          });
          break;
        case FilterTypeEnum.ExactValue:
          result.push({
            text: shortText(`${text}: ${value}`, maxChar),
            title: `${f.title}: ${value}`,
            id: f.filterInfoId,
          });
          break;
        case FilterTypeEnum.DateRange:
          text = `${shortText(f.title, 25)}:`;
          if (value[0])
            text += ` ${t('from')}${
              value[1] ? '' : ' ' + t('date')
            } ${toPersianDate(value[0])}`;
          if (value[1])
            text += ` ${t(value[0] ? 'till' : 'leadingTo')} ${toPersianDate(
              value[1]
            )}`;
          result.push({
            text: text,
            id: f.filterInfoId,
            title: text,
          });
          break;
        case FilterTypeEnum.Boolean:
        case FilterTypeEnum.RadioButton:
          option = (f.data as KeyValue[]).find(
            (x) => value.toString() === x.Key.toString()
          );
          result.push({
            text: shortText(`${text} ${option?.Value}`, maxChar),
            title: `${f.title} ${option?.Value}`,
            id: f.filterInfoId,
          });
          break;
        case FilterTypeEnum.NumberRange:
        case FilterTypeEnum.NumberSlider:
          let title = '';
          text = shortText(text, 25);
          if (
            value[0] !== null &&
            value[0] !== '' &&
            value[1] !== null &&
            value[1] !== ''
          ) {
            title = `${t('from')} ${value[0]} ${t('till')} ${value[1]}`;
            text += ` ${t('from')} <span dir="ltr">${value[0]}</span> ${t(
              'till'
            )} <span dir="ltr">${value[1]}</span>`;
          } else if (value[0] !== null && value[0] !== '') {
            title = `${t('greaterThan')} ${value[0]}`;
            text += ` ${t('greaterThan')} <span dir="ltr">${value[0]}</span>`;
          } else {
            title = `${t('lessThan')} ${value[1]}`;
            text += ` ${t('lessThan')} <span dir="ltr">${value[1]}</span>`;
          }
          result.push({
            text: text,
            title: title,
            id: f.filterInfoId,
          });
          break;
        case FilterTypeEnum.SingleSelectNumberRange:
          let targetColumn = '';
          text = value?.[0] || shortText(text, 25);
          const targetRange = value[1];
          if (
            targetRange[0] !== null &&
            targetRange[0] !== '' &&
            targetRange[1] !== null &&
            targetRange[1] !== ''
          ) {
            targetColumn = `${t('from')} ${targetRange[0]} ${t('till')} ${
              targetRange[1]
            }`;
            text += ` ${t('from')} <span dir="ltr">${targetRange[0]}</span> ${t(
              'till'
            )} <span dir="ltr">${targetRange[1]}</span>`;
          } else if (targetRange[0] !== null && targetRange[0] !== '') {
            targetColumn = `${t('greaterThan')} ${targetRange[0]}`;
            text += ` ${t('greaterThan')} <span dir="ltr">${
              targetRange[0]
            }</span>`;
          } else {
            targetColumn = `${t('lessThan')} ${targetRange[1]}`;
            text += ` ${t('lessThan')} <span dir="ltr">${
              targetRange[1]
            }</span>`;
          }
          result.push({
            text: text,
            title: targetColumn,
            id: f.filterInfoId,
          });
          break;
        case FilterTypeEnum.Min:
          result.push({
            text: shortText(`${text} ${t('minimum')} ${f.value}`, maxChar),
            title: `${f.title} ${t('minimum')} ${f.value}`,
            id: f.filterInfoId,
          });
          break;
        case FilterTypeEnum.MultiSelectSlider:
          options = (f.data as KeyValue[]).filter((x) =>
            value[0].includes(x.Key)
          );
          result.push({
            text:
              shortText(
                `${text}: ${options
                  ?.map((opt) => shortText(opt.Value, 20))
                  .join(', ')}`,
                35
              ) + `(${value[1][0]}-${value[1][1]}%)`,
            title:
              `${f.title}: ${options?.map((opt) => opt.Value).join(', ')}` +
              `(${value[1][0]}-${value[1][1]}%)`,
            id: f.filterInfoId,
          });
          break;
        case FilterTypeEnum.SingleSelectWithToggle:
          const label = (f.data as [string,string[]])[1].find(
            (item: string) =>
              item.toString() === JSON.parse(f.value ?? '').toString()
          );
          result.push({
            text: shortText(`${text}: ${label}`, maxChar),
            title: shortText(`${text}: ${label}`, maxChar),
            id: f.filterInfoId,
          });
          break;
        default:
          result.push({
            text: shortText(text, maxChar),
            title: f.title,
            id: f.filterInfoId,
          });
          break;
      }
    }
    return result;
  }, [filters]);
  const handleFilterClick = (id: number) => {
    if (!categories) return;
    const filter = filtersInfo.find((x) => x.id === id);
    if (!filter) return;
    const category = categories.find((x) => x.id === filter.categoryId);
    if (!category) return;
    goToFilters(id);
  };
  const removeFilter = (id: number) => {
    onRemoveFilter?.(id);
  };
  return (
    <SharedFilterTags
      wrapper="div"
      data={data}
      handleFilterClick={handleFilterClick}
      removeFilter={removeFilter}
    />
  );
};
export default FilterTags;
