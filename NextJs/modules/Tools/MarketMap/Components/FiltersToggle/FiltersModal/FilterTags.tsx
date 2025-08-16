import { toPersianDate } from 'helpers/utils/date';
import { shortText } from 'helpers/utils/string';
import SharedFilterTags from 'modules/Shared/Components/FilterTags';
import { KeyValue } from 'modules/Shared/Models';
import { TCategory } from 'modules/Shared/Models/Screener';
import {
  FilterTypeEnum,
  TColumn,
  TPreDefinedValue,
} from 'modules/Shared/Models/Screener';
import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';

const FilterTags = ({
  filters,
  columns,
  categories,
  onRemoveFilter,
  goToFilters,
}: {
  filters: TPreDefinedValue[];
  columns: TColumn[];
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

      switch (f.filterType) {
        case FilterTypeEnum.CheckBox:
        case FilterTypeEnum.ColoredCheckBox:
        case FilterTypeEnum.MultiSelect:
          options = (f.data as KeyValue[]).filter((x) =>
            (value as (string | number)[])
              .map((v) => v.toString())
              .includes(x.Key.toString())
          );
          result.push({
            text: shortText(
              `${text}: ${options
                ?.map((opt) => shortText(opt.Value, 20))
                .join(', ')}`,
              maxChar
            ),
            title: `${f.title}: ${options
              ?.map((opt) => opt.Value, 20)
              .join(', ')}`,
            id: f.columnId,
          });
          break;
        case FilterTypeEnum.SingleSelect:
          option = (f.data as KeyValue[]).find((x) => value === x.Key);
          result.push({
            text: shortText(`${text}: ${option?.Value}`, maxChar),
            title: `${f.title}: ${option?.Value}`,
            id: f.columnId,
          });
          break;
        case FilterTypeEnum.ExactValue:
          result.push({
            text: shortText(`${text}: ${value}`, maxChar),
            title: `${f.title}: ${value}`,
            id: f.columnId,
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
            id: f.columnId,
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
            id: f.columnId,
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
            id: f.columnId,
          });
          break;
        case FilterTypeEnum.SingleSelectNumberRange:
          let targetColumn = '';
          text =
            f.data.find(
              (x: { Key: string; Value: string | number }) =>
                x.Key === value?.[0]
            ).Value || shortText(text, 25);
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
            id: f.columnId,
          });
          break;
        case FilterTypeEnum.Min:
          result.push({
            text: shortText(`${text} ${t('minimum')} ${f.value}`, maxChar),
            title: `${f.title} ${t('minimum')} ${f.value}`,
            id: f.columnId,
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
            id: f.columnId,
          });
          break;
        case FilterTypeEnum.SingleSelectWithToggle:
          const label = f.data[1].find(
            (item: { Key: string; Value: string | number }) =>
              item.Key.toString() === JSON.parse(f.value ?? '').toString()
          )?.Value;
          result.push({
            text: shortText(`${text}: ${label}`, maxChar),
            title: shortText(`${text}: ${label}`, maxChar),
            id: f.columnId,
          });
          break;
        default:
          result.push({
            text: shortText(text, maxChar),
            title: f.title,
            id: f.columnId,
          });
          break;
      }
    }
    return result;
  }, [filters]);
  const handleFilterClick = (id: number) => {
    if (!categories) return;
    const column = columns.find((x) => x.id === id);
    if (!column) return;
    const category = categories.find((x) => x.id === column.categoryId);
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
