import { CustomCellRendererProps } from 'ag-grid-react';
import { toPersianDate } from 'helpers/utils/date';
import DateOffsetCell from 'modules/Shared/Components/Cells/DateOffsetCell';
import LivePercentPriceProgressbar from 'modules/Shared/Components/Cells/LivePercentPriceProgressbar';
import TagAndText from 'modules/Shared/Components/Cells/TagAndTextCell';
import DateTime from 'modules/Shared/Components/DateTime';
import ManageNumber from 'modules/Shared/Components/ManageNumber';
import BuyUrl from 'modules/Shared/Components/Screener2/Cells/BuyUrl';
import CellWrapper from 'modules/Shared/Components/Screener2/Cells/CellWrapper';
import Donut from 'modules/Shared/Components/Screener2/Cells/Donut';
import LastUpdate from 'modules/Shared/Components/Screener2/Cells/LastUpdate';
import MainCell from 'modules/Shared/Components/Screener2/Cells/Main';
import Money from 'modules/Shared/Components/Screener2/Cells/Money';
import Multiline from 'modules/Shared/Components/Screener2/Cells/Multiline';
import NumericWithTextInParentheses from 'modules/Shared/Components/Screener2/Cells/NumericWithTextInParentheses';
import Percent from 'modules/Shared/Components/Screener2/Cells/Percent';
import PercentAndPrice from 'modules/Shared/Components/Screener2/Cells/PercentAndPrice';
import PriceAndPercent from 'modules/Shared/Components/Screener2/Cells/PriceAndPercent';
import RedGreenTextWithCheron from 'modules/Shared/Components/Screener2/Cells/RedGreenTextWithChevron';
import RedGreenWithSuffix from 'modules/Shared/Components/Screener2/Cells/RedGreenWithSuffix';
import UpDownArrow from 'modules/Shared/Components/Screener2/Cells/UpDownArrow';
import { LiveDataProp } from 'modules/Shared/Models';
import {
  DataTypeEnum,
  ScreenerTypeEnum,
  TColumnInfo,
  TGroup,
  TSearchTextSetter,
} from 'modules/Shared/Models/Screener2';
import { useCallback } from 'react';
import useGetMainCellInfo from './useGetMainCellInfo';
interface IUseCellRenderer {
  columns: string[];
  columnsInfo: TColumnInfo[];
  groups: TGroup[];
  rowKey: string;
  iconAltPrefix?: string;
  groupedByColumnName?: string;
  ignoreSecondTextInSearch?: boolean;
  type: ScreenerTypeEnum;
  mainCellSearchTextSubscribe: (key: string, setter: TSearchTextSetter) => void;
  mainCellSearchTextUnsubscribe: (key: string) => void;
}
const useCellRenderer = (props: IUseCellRenderer) => {
  const getMainCellInfo = useGetMainCellInfo(props.columnsInfo, props.rowKey);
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
  return (column: TColumnInfo) => {
    return (params: CustomCellRendererProps) => {
      const { type, relatedData, pushEventColumnName, push, suffix } = column;
      const name = params.data[column.relatedData[0]];
      const recordId = params.data[props.rowKey];
      const dir = isNaN(params.value) ? 'rtl' : 'ltr';
      const pushId =
        pushEventColumnName && params.data[pushEventColumnName]
          ? params.data[pushEventColumnName]
          : recordId;
      const mainPushInfo = push?.length
        ? {
          id: pushId,
          event: push[0].event,
          prop: push[0].prop as LiveDataProp,
          initValue: params.value,
        }
        : undefined;
      switch (type) {
        case DataTypeEnum.Main:
          const mainCellInfo = getMainCellInfo(params.data);
          return (
            <MainCell
              record={params.data}
              rowKey={props.rowKey}
              value={mainCellInfo?.value ?? ''}
              secondText={mainCellInfo?.secondText}
              textInParentheses={mainCellInfo?.textInParentheses}
              nickName={mainCellInfo?.nickName}
              status={mainCellInfo?.status}
              pageUrl={mainCellInfo?.pageUrl}
              color={mainCellInfo?.color}
              icon={mainCellInfo?.icon}
              //mainCellInfo={mainCellInfo}
              iconAlt={`${props.iconAltPrefix} ${mainCellInfo?.nickName ?? mainCellInfo?.value}`}
              ignoreSecondTextInSearch={props.ignoreSecondTextInSearch}
              mainCellSearchTextSubscribe={props.mainCellSearchTextSubscribe}
              mainCellSearchTextUnsubscribe={
                props.mainCellSearchTextUnsubscribe
              }
              data-col-name={relatedData[0]}
              data-testid="screener-record"
            />
          );
        case DataTypeEnum.Secondry:
          const tagValue = params.data[column.relatedData[0]];
          const secondaryTextCol = params.data[column.relatedData[1]!];
          const isEtf = column.relatedData[2]
            ? params.data[column.relatedData[2]]
            : false;
          const color = column.relatedData[3]
            ? params.data[column.relatedData[3]]
            : null;
          return (
            <TagAndText
              tagText={isEtf ? `${tagValue ?? ''} ETF` : (tagValue ?? '')}
              secondaryText={secondaryTextCol?.value}
              hexColor={color ?? '#000000'}
              data-col-name={name}
              data-testid={`${name}-cell`}
            />
          );
        case DataTypeEnum.DateWithOffset:
          return <DateOffsetCell date={params.value} data-col-name={name} />;
        case DataTypeEnum.DateTime:
          return <DateTime engDateTime={params.value} data-col-name={name} />;
        case DataTypeEnum.RedGreenWithSuffix:
          const suffixValue = params.data[column.relatedData[1]!];
          return (
            <RedGreenWithSuffix
              value={params.value}
              suffix={suffixValue}
              data-col-name={name}
            />
          );
        case DataTypeEnum.LastDataUpdate:
          const dateTimeValue = params.data[column.relatedData[1]!];
          return (
            <CellWrapper alignment="center" data-col-name={name}>
              <LastUpdate
                engDate={params.value}
                dateTime={dateTimeValue}
                dateTimePrefix={column.prefix}
                data-col-name={name}
              />
            </CellWrapper>
          );
        case DataTypeEnum.Multiline:
          return <Multiline value={params.value} data-col-name={name} />;
        case DataTypeEnum.UpDownArrow:
          return <UpDownArrow value={params.value} data-col-name={name} />;
        case DataTypeEnum.DonutChart:
          const relatedValue = params.data[column.relatedData[1]!];
          const chartColor = column.addiotionalData as undefined | string;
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
                value={relatedValue}
                color={chartColor ?? '#ccc'}
                column={column.relatedData[1]!}
              />
            </CellWrapper>
          );
        case DataTypeEnum.ProgressBar:
          const progressValue = column.relatedData[1]
            ? params.data[column.relatedData[1]!]
            : null;
          //let valueCol = getAnotherColumnInfo<number>(0, params.data);
          let higherRangeValue = column.relatedData[2]
            ? params.data[column.relatedData[2]!]
            : null;
          let lowerRangeValue = column.relatedData[3]
            ? params.data[column.relatedData[3]!]
            : null;
          const valuePushInfo = push[1];
          return (
            <LivePercentPriceProgressbar
              className="percent-price-progressbar"
              value={progressValue}
              percent={params.value}
              higherRange={higherRangeValue}
              lowerRange={lowerRangeValue}
              valuePushInfo={
                progressValue && valuePushInfo
                  ? {
                    id: pushId,
                    event: valuePushInfo.event,
                    prop: valuePushInfo.prop as LiveDataProp,
                  }
                  : undefined
              }
              percentPushInfo={mainPushInfo}
              data-col-name={name}
            />
          );
        case DataTypeEnum.PriceAndPercent:
          const priceValue = column.relatedData[1]
            ? params.data[column.relatedData[1]!]
            : null;
          const pricePushInfo = push?.[1];
          //let priceCol = getAnotherColumnInfo<number>(0, params.data);
          // let pricePushIdCol = props.columns.find(
          //   (x) => x.id === priceCol?.column?.pushEventColumnId
          // );
          return (
            <PriceAndPercent
              valuePushInfo={
                priceValue !== null && pricePushInfo
                  ? {
                    id: pushId,
                    event: pricePushInfo.event,
                    prop: pricePushInfo.prop as LiveDataProp,
                  }
                  : undefined
              }
              percentPushInfo={mainPushInfo}
              value={priceValue?.value}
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
          const priceOfPercentValue = column.relatedData[1]
            ? params.data[column.relatedData[1]!]
            : null;
          //let priceOfPercentCol = getAnotherColumnInfo<number>(0, params.data);
          return (
            <PercentAndPrice
              value={params.value}
              price={priceOfPercentValue?.value}
              color={percentAndPriceColor}
              unit={suffix ?? undefined}
              data-col-name={name}
            />
          );
        case DataTypeEnum.Bool:
          //let booleanOpt = data.find((x: any) => x.Key === params.value);
          return (
            <CellWrapper data-col-name={name}>
              {params.value ?? '-'}
            </CellWrapper>
          );
        case DataTypeEnum.NumericWithTextInParentheses:
          const parenthesesTextBesideNumber = column.relatedData[1]
            ? params.data[column.relatedData[1]!]
            : '';
          // let parenthesesTextBesideNumber = '';
          // const parenthesesTextCol = getAnotherColumnInfo<string>(
          //   0,
          //   params.data
          // );
          // if (parenthesesTextCol) {
          //   parenthesesTextBesideNumber = parenthesesTextCol.column?.data.find(
          //     (x: any) => x.Key === parenthesesTextCol.value
          //   )?.Value;
          //}
          return (
            <NumericWithTextInParentheses
              parenthesesText={parenthesesTextBesideNumber}
              value={params.value}
              data-col-name={name}
              data-testid={`${name}-cell`}
              unit={column.suffix}
            />
          );
        case DataTypeEnum.NumericWithRedSuffix:
          const redSuffix = column.relatedData[1]
            ? params.data[column.relatedData[1]!]
            : null;
          //const refSuffix = getAnotherColumnInfo<string>(0, params.data);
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
              {redSuffix?.value && (
                <span className="red">{redSuffix?.value}</span>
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
        // case DataTypeEnum.Identifier:
        //   let identifierOpt = (data as KeyValue[]).find(
        //     (x) => x.Key === params.value
        //   );
        //   return (
        //     <CellWrapper
        //       alignment="right"
        //       data-col-name={name}
        //       data-testid={`${name}-cell`}
        //     >
        //       {identifierOpt?.Value}
        //     </CellWrapper>
        //   );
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
          // let redGreenOpt = (data as KeyValue[]).find(
          //   (x) => x.Key === params.value
          // );
          const redGreenText = column.relatedData[1]
            ? params.data[column.relatedData[1]!]
            : '';
          return (
            <CellWrapper
              className={`${params.value > 0 ? 'green' : params.value < 0 ? 'red' : ''}`}
              data-col-name={name}
            >
              {redGreenText}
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
              unit={column.suffix}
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
            <CellWrapper alignment={getAlignment(type)} data-col-name={name}>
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
        case DataTypeEnum.RedGreenTextChevron:
          const chevronColor = column.relatedData[1]
            ? params.data[column.relatedData[1]!]
            : null;
          return <RedGreenTextWithCheron text={params.value} colorType={chevronColor} />;
        default:
          return (
            <CellWrapper
              data-col-name={name}
              dir={dir}
              alignment={getAlignment(type)}
            >
              {params.value}
            </CellWrapper>
          );
      }
    };
  };
};
export default useCellRenderer;
