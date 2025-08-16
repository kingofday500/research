import { getInstrumentColor } from 'helpers/utils/color';
import { DataTypeEnum, TColumnInfo } from 'modules/Shared/Models/Screener2';
type TPossibleType = string | null | undefined;
const useGetMainCellInfo = (columns: TColumnInfo[], rowKey: string) => {
  const mainCol = columns.find((x) => x.type === DataTypeEnum.Main);
  return (record: { [key: string]: unknown }) => {
    if (!record[rowKey] || !mainCol) return null;
    let value = record[mainCol.relatedData[0]] as TPossibleType;
    let icon = mainCol.relatedData[1]
      ? (record[mainCol.relatedData[1]] as TPossibleType)
      : null;
    let secondText = mainCol.relatedData[2]
      ? (record[mainCol.relatedData[2]] as TPossibleType)
      : null;
    let pageUrl = mainCol.relatedData[3]
      ? (record[mainCol.relatedData[3]] as TPossibleType)
      : null;
    let nickName = mainCol.relatedData[4]
      ? (record[mainCol.relatedData[4]] as TPossibleType)
      : null;
    let textInParentheses = mainCol.relatedData[5]
      ? (record[mainCol.relatedData[5]] as TPossibleType)
      : null;
    const colorValue = mainCol.relatedData[6]
      ? (record[mainCol.relatedData[6]] as TPossibleType)
      : null;
    let color = getInstrumentColor(colorValue);
    let status = mainCol.relatedData[7]
      ? (record[mainCol.relatedData[7]] as TPossibleType)
      : null;
    return {
      value,
      icon,
      secondText,
      pageUrl,
      nickName,
      textInParentheses,
      color,
      status,
    };
  };
};
export default useGetMainCellInfo;
