import { getInstrumentColor } from 'helpers/utils/color';
import { DataTypeEnum, TColumn } from 'modules/Shared/Models/Screener';
import useGetRelatedColumnInfo from './useGetRelatedColumnInfo';

const useGetMainCellInfo = (columns: TColumn[], rowKey: string ) => {
  const mainCol = columns.find((x) => x.dataType === DataTypeEnum.Main);
  const getAnotherColumnInfo = useGetRelatedColumnInfo(columns, mainCol);
  return (record: any) => {
    if (!record[rowKey] || !mainCol) return null;
    let value = record[mainCol.name];
    let icon = getAnotherColumnInfo<string>(0, record);
    let secondText = getAnotherColumnInfo<string>(1, record);
    let pageUrl = getAnotherColumnInfo<string>(2, record);
    let nickName = getAnotherColumnInfo<string>(3, record);
    let textInParentheses =  getAnotherColumnInfo<string>(4, record);
    if (textInParentheses?.value && nickName?.value) {
      let temp = textInParentheses.value;
      textInParentheses.value = nickName?.value;
      nickName!.value = temp
    }
    let color = getAnotherColumnInfo<string>(5, record);
    if (color?.column) {
      color.value = getInstrumentColor(color?.value);
    }
    console.log(value,nickName,textInParentheses,"scr");
    let status = getAnotherColumnInfo<string>(6, record);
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
