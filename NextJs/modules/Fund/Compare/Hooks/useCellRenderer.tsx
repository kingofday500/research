import { CustomCellRendererProps } from 'ag-grid-react';
import { toPersianDate } from 'helpers/utils/date';
import DateOffsetCell from 'modules/Shared/Components/Cells/DateOffsetCell';
import LivePercentPriceProgressbar from 'modules/Shared/Components/Cells/LivePercentPriceProgressbar';
import MainCell from 'modules/Shared/Components/Cells/MainCell';
import TagAndText from 'modules/Shared/Components/Cells/TagAndTextCell';
import DateTime from 'modules/Shared/Components/DateTime';
import ManageNumber from 'modules/Shared/Components/ManageNumber';
import BuyUrl from 'modules/Shared/Components/Screener/Cells/BuyUrl';
import CellWrapper from 'modules/Shared/Components/Screener/Cells/CellWrapper';
import Donut from 'modules/Shared/Components/Screener/Cells/Donut';
import LastUpdate from 'modules/Shared/Components/Screener/Cells/LastUpdate';
import Money from 'modules/Shared/Components/Screener/Cells/Money';
import Multiline from 'modules/Shared/Components/Screener/Cells/Multiline';
import NumericWithTextInParentheses from 'modules/Shared/Components/Screener/Cells/NumericWithTextInParentheses';
import Percent from 'modules/Shared/Components/Screener/Cells/Percent';
import PercentAndPrice from 'modules/Shared/Components/Screener/Cells/PercentAndPrice';
import PriceAndPercent from 'modules/Shared/Components/Screener/Cells/PriceAndPercent';
import RedGreenWithSuffix from 'modules/Shared/Components/Screener/Cells/RedGreenWithSuffix';
import UpDownArrow from 'modules/Shared/Components/Screener/Cells/UpDownArrow';
import useGetMainCellInfo from 'modules/Shared/Hooks/Screener/useGetMainCellInfo2';
import useGetRelatedColumnInfo from 'modules/Shared/Hooks/Screener/useGetRelatedColumnInfo';
import { KeyValue, LiveDataProp } from 'modules/Shared/Models';

import {
    DataTypeEnum,
    ScreenerTypeEnum,
    TColumn,
} from 'modules/Shared/Models/Screener';
import { useCallback } from 'react';
import { useTranslation } from 'react-i18next';
interface IUseCellRenderer {
  columns: TColumn[];
  rowKey: string;
  iconAltPrefix?: string;
}
const useCellRenderer = (props: IUseCellRenderer) => {
  const getMainCellInfo = useGetMainCellInfo(props.columns, props.rowKey);
  const { t } = useTranslation();
  const getAlignment = useCallback(
    (type: DataTypeEnum): 'center' | 'right' | 'left' => {
      switch (type) {
        case DataTypeEnum.DateOnly:
        case DataTypeEnum.DateTime:
        case DataTypeEnum.LastDataUpdate:
        case DataTypeEnum.DateWithOffset:
          return 'center';
        default:
          return 'right';
      }
    },
    []
  );
  return (column: TColumn) => {
    const getAnotherColumnInfo = useGetRelatedColumnInfo(props.columns, column);
    return (params: CustomCellRendererProps) => {
      const {
        name,
        data,
        dataType,
        pushEventColumnId,
        dataTypeParams,
        pushEventName,
        pushEventProp,
      } = params.colDef!.headerComponentParams;
      const recordId = params.data[props.rowKey];
      const pushIdCol = props.columns.find((x) => x.id === pushEventColumnId);
      const dir = isNaN(params.value) ? 'rtl' : 'ltr';
      const mainPushInfo = {
        id: pushIdCol ? params.data[pushIdCol.name] : recordId,
        event: pushEventName,
        prop: pushEventProp,
        initValue: params.value,
      };

      switch (column.dataType) {
        case DataTypeEnum.Main:
          const mainCellInfo = getMainCellInfo(params.data);
          return (
            <MainCell
              recordId={recordId}
              mainText={mainCellInfo?.value}
              secondText={mainCellInfo?.secondText?.value}
              href={mainCellInfo?.pageUrl?.value}
              iconSrc={mainCellInfo?.icon?.value}
              iconAlt={t('fund')}
            />
          );
        case DataTypeEnum.Secondry:
          const tagValue = data.find((x: any) => x.Key === params.value);
          const secondaryTextCol = getAnotherColumnInfo<string>(0, params.data);
          const etfCol = getAnotherColumnInfo<string>(1, params.data);
          const colorCol = getAnotherColumnInfo<string>(2, params.data);
          return (
            <TagAndText
              tagText={
                etfCol && etfCol.value
                  ? `${tagValue.Value} ETF`
                  : tagValue.Value
              }
              secondaryText={secondaryTextCol?.value}
              hexColor={colorCol?.value ?? '#FF9800'}
            />
          );
        case DataTypeEnum.DateWithOffset:
          return <DateOffsetCell date={params.value} />;
        case DataTypeEnum.DateTime:
          return <DateTime engDateTime={params.value} />;
        case DataTypeEnum.RedGreenWithSuffix:
          const suffixInfo = getAnotherColumnInfo<string>(0, params.data);
          return (
            <RedGreenWithSuffix
              value={params.value}
              suffix={suffixInfo?.value}
            />
          );
        case DataTypeEnum.LastDataUpdate:
          const dateTimeCol = getAnotherColumnInfo<string>(0, params.data);
          return (
            <LastUpdate
              engDate={params.value}
              dateTime={dateTimeCol?.value}
              dateTimePrefix={data.prefix}
            />
          );
        case DataTypeEnum.Multiline:
          return <Multiline value={params.value} />;
        case DataTypeEnum.UpDownArrow:
          return <UpDownArrow value={params.value} />;
        case DataTypeEnum.DonutChart:
          let relatedValue = getAnotherColumnInfo<string>(0, params.data);
          return (
            <CellWrapper alignment="center">
              <Donut
                index={params.node.rowIndex ?? 0}
                name={name}
                value={relatedValue?.value}
                columnId={dataTypeParams[0]}
                color={data?.color}
                sum={params.value}
                columnData={relatedValue?.column.data}
              />
            </CellWrapper>
          );
        case DataTypeEnum.ProgressBar:
          let valueCol = getAnotherColumnInfo<number>(0, params.data);
          let higherRangeCol = getAnotherColumnInfo<number>(1, params.data);
          let lowerRangeCol = getAnotherColumnInfo<number>(2, params.data);
          let valuePushIdCol = props.columns.find(
            (x) => x.id === valueCol?.column?.pushEventColumnId
          );
          return (
            <LivePercentPriceProgressbar
              value={valueCol?.value}
              percent={params.value}
              higherRange={higherRangeCol?.value}
              lowerRange={lowerRangeCol?.value}
              valuePushInfo={
                valueCol &&
                  valueCol.column &&
                  valueCol.column.pushEventName &&
                  valueCol.column.pushEventProp
                  ? {
                    id: valuePushIdCol
                      ? params.data[valuePushIdCol.name]
                      : recordId,
                    event: valueCol.column.pushEventName,
                    prop: valueCol.column.pushEventProp as LiveDataProp,
                  }
                  : undefined
              }
              percentPushInfo={mainPushInfo}
            />
          );
        case DataTypeEnum.PriceAndPercent:
          let priceCol = getAnotherColumnInfo<number>(0, params.data);
          let pricePushIdCol = props.columns.find(
            (x) => x.id === priceCol?.column?.pushEventColumnId
          );
          return (
            <PriceAndPercent
              valuePushInfo={
                priceCol &&
                  priceCol.column &&
                  priceCol.column.pushEventName &&
                  priceCol.column.pushEventProp
                  ? {
                    id: pricePushIdCol
                      ? params.data[pricePushIdCol.name]
                      : recordId,
                    event: priceCol.column.pushEventName,
                    prop: priceCol.column.pushEventProp as LiveDataProp,
                  }
                  : undefined
              }
              percentPushInfo={mainPushInfo}
              value={priceCol?.value}
              percent={params.value}
            />
          );
        case DataTypeEnum.PercentAndPrice:
          const headerName = params.colDef?.headerName;
          let percentAndPriceColor: 'red' | 'green' | undefined =
            (headerName?.indexOf('فروش') ?? -1) > -1
              ? 'red'
              : (headerName?.indexOf('خرید') ?? -1) > -1
                ? 'green'
                : undefined;
          let priceOfPercentCol = getAnotherColumnInfo<number>(0, params.data);
          return (
            <PercentAndPrice
              value={params.value}
              price={priceOfPercentCol?.value}
              color={percentAndPriceColor}
            />
          );
        case DataTypeEnum.Bool:
          let booleanOpt = data.find((x: any) => x.Key === params.value);
          return <CellWrapper>{booleanOpt.Value ?? '-'}</CellWrapper>;
        case DataTypeEnum.NumericWithTextInParentheses:
          let parenthesesTextBesideNumber = '';
          const parenthesesTextCol = getAnotherColumnInfo<string>(
            0,
            params.data
          );
          if (parenthesesTextCol) {
            parenthesesTextBesideNumber = parenthesesTextCol.column?.data.find(
              (x: any) => x.Key === parenthesesTextCol.value
            )?.Value;
          }
          return (
            <NumericWithTextInParentheses
              parenthesesText={parenthesesTextBesideNumber}
              value={params.value}
            />
          );
        case DataTypeEnum.NumericWithRedSuffix:
          const refSuffix = getAnotherColumnInfo<string>(0, params.data);
          return (
            <CellWrapper className="inline-gap" alignment="right">
              <span dir="ltr">
                <ManageNumber
                  type='bigNum'
                  value={params.value}
                  tooltipPrefix={t("baseCurrency")}
                />
              </span>
              {refSuffix?.value && (
                <span className="red">{refSuffix?.value}</span>
              )}
            </CellWrapper>
          );
        case DataTypeEnum.BigNumberRedGreen:
          return (
            <CellWrapper alignment="right">
              <ManageNumber
                type='bigNum'
                value={params.value}
                tooltipPrefix={t("baseCurrency")}
              />
            </CellWrapper>
          );
        case DataTypeEnum.Identifier:
          let identifierOpt = (data as KeyValue[]).find(
            (x) => x.Key === params.value
          );
          return (
            <CellWrapper alignment="right">{identifierOpt?.Value}</CellWrapper>
          );
        case DataTypeEnum.RedGreen:
          return (
            <CellWrapper
              alignment="right"
              className={`${params.value > 0 ? 'green' : params.value < 0 ? 'red' : ''}`}
            >
              {params.value}
            </CellWrapper>
          );
        case DataTypeEnum.IdentifierRedGreen:
          let redGreenOpt = (data as KeyValue[]).find(
            (x) => x.Key === params.value
          );
          return (
            <CellWrapper
              className={`${params.value > 0 ? 'green' : params.value < 0 ? 'red' : ''}`}
            >
              {redGreenOpt?.Value}
            </CellWrapper>
          );
        case DataTypeEnum.Number:
          return (
            <CellWrapper>
              <ManageNumber
                type='number'
                value={params.value}
              />
            </CellWrapper>
          );
        case DataTypeEnum.PercentWithoutColor:
          return (
            <CellWrapper>
              <ManageNumber
                type='number'
                value={params.value}
                option={{
                  suffix: '%',
                }}
              />
            </CellWrapper>
          );
        case DataTypeEnum.Money:
          return <Money pushInfo={mainPushInfo} value={params.value} />;
        case DataTypeEnum.BigNumber:
          return <Money pushInfo={mainPushInfo} value={params.value} />;
        case DataTypeEnum.Url:
          return (
            <CellWrapper>
              <a href={params.value} target={'_self'}>
                {params.value}
              </a>
            </CellWrapper>
          );
        case DataTypeEnum.DateOnly:
          return <CellWrapper>{toPersianDate(params.value)}</CellWrapper>;
        case DataTypeEnum.DateTime:
          return (
            <CellWrapper>{toPersianDate(new Date(params.value))}</CellWrapper>
          );
        case DataTypeEnum.Email:
          return (
            <CellWrapper>
              <a href={`mailto:${params.value}`}>{params.value}</a>
            </CellWrapper>
          );
        case DataTypeEnum.Percent:
          return <Percent value={params.value} valuePushInfo={mainPushInfo} />;
        case DataTypeEnum.BuyUrl:
          return (
            <BuyUrl
              value={params.value}
              recordId={recordId}
              type={ScreenerTypeEnum.mutualScreener}
            />
          );
        default:
          return (
            <CellWrapper dir={dir} alignment={getAlignment(dataType)}>
              {params.value}
            </CellWrapper>
          );
      }
    };
  };
};
export default useCellRenderer;
