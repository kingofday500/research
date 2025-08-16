import addreses from 'config/api/addresses';
import { convertFromUnixToDateTime } from 'helpers/utils/date';
import useApi from 'modules/Shared/Hooks/useApi';

type IResult = { date: number; value: number | null }[]

const useLever = (instrumentIsin: string): [
  boolean,
  IResult,
] => {
  const [_, loading, result] = useApi<
    [number, number][],
    IResult
  >({
    initLoading: true,
    autoGetUrl: `${addreses.optionDetailsLeverageValue}?isin=${instrumentIsin}`,
    mapper: (data) => {
      return (
        data
          ?.map((x) => ({
            date: convertFromUnixToDateTime(x[0]),
            value: x[1],
          })) ?? []
      );
    },
  });
  return [loading, result as IResult];
};

export default useLever;