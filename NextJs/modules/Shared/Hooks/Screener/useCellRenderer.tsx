import { CustomCellRendererProps } from 'ag-grid-react';
import { toPersianDate } from 'helpers/utils/date';
import DateOffsetCell from 'modules/Shared/Components/Cells/DateOffsetCell';
import LivePercentPriceProgressbar from 'modules/Shared/Components/Cells/LivePercentPriceProgressbar';
import TagAndText from 'modules/Shared/Components/Cells/TagAndTextCell';
import DateTime from 'modules/Shared/Components/DateTime';
import ManageNumber from 'modules/Shared/Components/ManageNumber';
import BuyUrl from 'modules/Shared/Components/Screener/Cells/BuyUrl';
import CellWrapper from 'modules/Shared/Components/Screener/Cells/CellWrapper';
import Donut from 'modules/Shared/Components/Screener/Cells/Donut';
import LastUpdate from 'modules/Shared/Components/Screener/Cells/LastUpdate';
import MainCell from 'modules/Shared/Components/Screener/Cells/Main';
import Money from 'modules/Shared/Components/Screener/Cells/Money';
import Multiline from 'modules/Shared/Components/Screener/Cells/Multiline';
import NumericWithTextInParentheses from 'modules/Shared/Components/Screener/Cells/NumericWithTextInParentheses';
import Percent from 'modules/Shared/Components/Screener/Cells/Percent';
import PercentAndPrice from 'modules/Shared/Components/Screener/Cells/PercentAndPrice';
import PriceAndPercent from 'modules/Shared/Components/Screener/Cells/PriceAndPercent';
import RedGreenWithSuffix from 'modules/Shared/Components/Screener/Cells/RedGreenWithSuffix';
import UpDownArrow from 'modules/Shared/Components/Screener/Cells/UpDownArrow';
import { KeyValue, LiveDataProp } from 'modules/Shared/Models';
import {
  DataTypeEnum,
  ScreenerTypeEnum,
  TColumn,
  TSearchTextSetter,
} from 'modules/Shared/Models/Screener';
import { useCallback } from 'react';
import useGetMainCellInfo from './useGetMainCellInfo2';
import useGetRelatedColumnInfo from './useGetRelatedColumnInfo';
interface IUseCellRenderer {
  columns: TColumn[];
  rowKey: string;
  iconAltPrefix?: string;
  groupedByColumnName?: string;
  ignoreSecondTextInSearch?: boolean;
  type: ScreenerTypeEnum;
  mainCellSearchTextSubscribe: (key: string, setter: TSearchTextSetter) => void;
  mainCellSearchTextUnsubscribe: (key: string) => void;
}
const useCellRenderer = (props: IUseCellRenderer) => {
  const getMainCellInfo = useGetMainCellInfo(props.columns, props.rowKey);
  const getAlignment = useCallback(
    (type: DataTypeEnum): 'center' | 'right' | 'left' => {
      switch (type) {
        case DataTypeEnum.DateOnly:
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
        suffix,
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
              record={params.data}
              rowKey={props.rowKey}
              ignoreSecondTextInSearch={props.ignoreSecondTextInSearch}
              iconAlt={`${props.iconAltPrefix} ${mainCellInfo?.nickName?.value ?? mainCellInfo?.value}`}
              value={mainCellInfo?.value ?? ''}
              secondText={mainCellInfo?.secondText?.value}
              nickName={mainCellInfo?.nickName?.value}
              textInParentheses={mainCellInfo?.textInParentheses?.value}
              pageUrl={mainCellInfo?.pageUrl?.value}
              icon={mainCellInfo?.icon?.value}
              status={mainCellInfo?.status?.value}
              color={mainCellInfo?.color?.value}
              mainCellSearchTextSubscribe={props.mainCellSearchTextSubscribe}
              mainCellSearchTextUnsubscribe={
                props.mainCellSearchTextUnsubscribe
              }
              data-col-name={name}
              data-testid="screener-record"
            />
          );
        case DataTypeEnum.Secondry:
          const tagValue = data.find(
            (x: any) => x.Key === params.value.toString()
          );
          const secondaryTextCol = getAnotherColumnInfo<string>(0, params.data);
          const etfCol = getAnotherColumnInfo<string>(1, params.data);
          const colorCol = getAnotherColumnInfo<string>(2, params.data);
          return (
            <TagAndText
              tagText={
                etfCol && etfCol.value
                  ? `${tagValue?.Value ?? ''} ETF`
                  : (tagValue?.Value ?? '')
              }
              secondaryText={secondaryTextCol?.value}
              hexColor={colorCol?.value ?? '#000000'}
              data-col-name={name}
              data-testid={`${name}-cell`}

            />
          );
        case DataTypeEnum.DateWithOffset:
          return <DateOffsetCell date={params.value} data-col-name={name} />;
        case DataTypeEnum.DateTime:
          return <DateTime engDateTime={params.value} data-col-name={name} />;
        case DataTypeEnum.RedGreenWithSuffix:
          const suffixInfo = getAnotherColumnInfo<string>(0, params.data);
          return (
            <RedGreenWithSuffix
              value={params.value}
              suffix={suffixInfo?.value}
              data-col-name={name}
            />
          );
        case DataTypeEnum.LastDataUpdate:
          const dateTimeCol = getAnotherColumnInfo<string>(0, params.data);
          return (
            <CellWrapper alignment="center" data-col-name={name}>
              <LastUpdate
                engDate={params.value}
                dateTime={dateTimeCol?.value}
                dateTimePrefix={data.prefix}
                data-col-name={name}
              />
            </CellWrapper>
          );
        case DataTypeEnum.Multiline:
          return <Multiline value={params.value} data-col-name={name} />;
        case DataTypeEnum.UpDownArrow:
          return <UpDownArrow value={params.value} data-col-name={name} />;
        case DataTypeEnum.DonutChart:
          let relatedValue = getAnotherColumnInfo<string>(0, params.data);
          return (
            <CellWrapper alignment="center" data-col-name={name}>
              <Donut
                index={params.node.rowIndex ?? 0}
                name={name}
                sum={params.value}
                groupName={
                  props.groupedByColumnName
                    ? params.data[props.groupedByColumnName]
                    : undefined
                }
                value={relatedValue?.value}
                columnId={dataTypeParams[0]}
                color={data?.color}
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
              className="percent-price-progressbar"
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
              data-col-name={name}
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
              data-col-name={name}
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
              unit={suffix}
              data-col-name={name}
            />
          );
        case DataTypeEnum.Bool:
          let booleanOpt = data.find((x: any) => x.Key === params.value);
          return (
            <CellWrapper data-col-name={name}>
              {booleanOpt.Value ?? '-'}
            </CellWrapper>
          );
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
              data-col-name={name}
              data-testid={`${name}-cell`}
              unit={suffix}
            />
          );
        case DataTypeEnum.NumericWithRedSuffix:
          const refSuffix = getAnotherColumnInfo<string>(0, params.data);
          return (
            <CellWrapper
              className="inline-gap"
              alignment="right"
              data-col-name={name}
            >
              <span dir="ltr">
                <ManageNumber
                  type='bigNum'
                  value={params.value}
                />
              </span>
              {refSuffix?.value && (
                <span className="red">{refSuffix?.value}</span>
              )}
            </CellWrapper>
          );
        case DataTypeEnum.BigNumberRedGreen:
          return (
            <CellWrapper alignment="right" data-col-name={name}>
              <ManageNumber
                type='bigNum'
                value={params.value}
                redGreenColor
              />
            </CellWrapper>
          );
        case DataTypeEnum.Identifier:
          let identifierOpt = (data as KeyValue[]).find(
            (x) => x.Key === params.value
          );
          return (
            <CellWrapper alignment="right" data-col-name={name} data-testid={`${name}-cell`}>
              {identifierOpt?.Value}
            </CellWrapper>
          );
        case DataTypeEnum.RedGreen:
          return (
            <CellWrapper
              alignment="right"
              className={`${params.value > 0 ? 'green' : params.value < 0 ? 'red' : ''}`}
              data-col-name={name}
            >
              <span dir="ltr">{params.value ?? '-'}</span>
            </CellWrapper>
          );
        case DataTypeEnum.IdentifierRedGreen:
          let redGreenOpt = (data as KeyValue[]).find(
            (x) => x.Key === params.value
          );
          return (
            <CellWrapper
              className={`${params.value > 0 ? 'green' : params.value < 0 ? 'red' : ''}`}
              data-col-name={name}
            >
              {redGreenOpt?.Value}
            </CellWrapper>
          );
        case DataTypeEnum.Number:
          return (
            <CellWrapper data-col-name={name}>
              <ManageNumber
                type='number'
                value={params.value}

              />
            </CellWrapper>
          );
        case DataTypeEnum.PercentWithoutColor:
          return (
            <CellWrapper data-col-name={name}>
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
        case DataTypeEnum.BigNumber:
          return (
            <Money
              pushInfo={mainPushInfo}
              value={params.value}
              unit={suffix}
              data-col-name={name}
            />
          );
        case DataTypeEnum.Url:
          return (
            <CellWrapper data-col-name={name}>
              <a href={params.value} target={'_self'}>
                {params.value}
              </a>
            </CellWrapper>
          );
        case DataTypeEnum.DateOnly:
          return (
            <CellWrapper
              alignment={getAlignment(dataType)}
              data-col-name={name}
            >
              {toPersianDate(params.value)}
            </CellWrapper>
          );
        case DataTypeEnum.DateTime:
          return (
            <CellWrapper data-col-name={name}>
              {toPersianDate(new Date(params.value))}
            </CellWrapper>
          );
        case DataTypeEnum.Email:
          return (
            <CellWrapper data-col-name={name}>
              <a href={`mailto:${params.value}`}>{params.value}</a>
            </CellWrapper>
          );
        case DataTypeEnum.Percent:
          return (
            <Percent
              data-col-name={name}
              data-testid={`${name}-cell`}
              value={params.value}
              valuePushInfo={mainPushInfo}
            />
          );
        case DataTypeEnum.BuyUrl:
          return (
            <BuyUrl
              value={params.value}
              recordId={recordId}
              type={props.type}
            />
          );
        default:
          return (
            <CellWrapper
              data-col-name={name}
              dir={dir}
              alignment={getAlignment(dataType)}
            >
              {params.value}
            </CellWrapper>
          );
      }
    };
  };
};
export default useCellRenderer;
