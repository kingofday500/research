import { IFormatNumberOption, IthousondSeparatorOption } from "helpers/utils/string";
import BigNumComponent from "./BigNum";
import NumberComponent from "./Number";

export enum MangeNumberType {
  bigNum = 'bigNum',
  number = 'number',
}

export type IBaseProps = {
  value: number | null | undefined;
  redGreenColor?: boolean;
  className?: string

}
interface INumber {
  type: "number",
  option?: IthousondSeparatorOption

}
interface IBigNumber {
  type: "bigNum",
  tooltipPosition?: 'top' | 'bottom';
  tooltipPrefix?: string
  option?: IFormatNumberOption;
}

type Props = (INumber | IBigNumber) & IBaseProps

const ManageNumber = (props: Props) => {
  if (props.value == null) return <span>-</span>;
  switch (props.type) {
    case MangeNumberType.number:
      return <NumberComponent {...props} />
    case MangeNumberType.bigNum:
      return <BigNumComponent {...props} />
    default:
      throw new Error(`Invalid ManageNumber type: ${(props as any).type}`);
  }
}

export default ManageNumber