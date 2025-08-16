import addreses from 'config/api/addresses';
import { convertFromUnixToDateTime } from 'helpers/utils/date';
import useApi from 'modules/Shared/Hooks/useApi';

type IResult = { date: number; value: number | null,percentage: number | null }[]

const useOpenPositions = (instrumentIsin: string): [
  boolean,
  IResult,
] => {
  const [_, loading, result] = useApi<
    [number, number, number][],
    IResult
  >({
    initLoading: true,
    autoGetUrl: `${addreses.optionDetailsOpenPositionValue}?isin=${instrumentIsin}`,
    mapper: (data) => {
      return (
        data
          ?.map((x) => ({
            date: convertFromUnixToDateTime(x[0]),
            value: x[1],
            percentage: x[2]
          }))??[]
      );
    },
  });
  return [loading, result as IResult];
};

export default useOpenPositions;