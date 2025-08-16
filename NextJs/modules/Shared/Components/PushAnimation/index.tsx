import { OptionsPushAnimation } from 'modules/Shared/Models';
import BigNumPush from './BigNumPush';
import SimplePush from './SimplePush';
import UpDownChangePush from './UpDownChangePush';

export enum PushType {
  bigNum = 'bigNum',
  percent = 'percent',
  upDownChange = 'upDownChange',
  simple = 'simple',
}

export type PushAnimationProps =
  | {
      type: 'bigNum';
      value: any;
      className?: string;
      options?: OptionsPushAnimation;
      // [key: string]: any;
    }
  | {
      type: 'percent';
      value: any;
      className?: string;
      options?: OptionsPushAnimation & { loadWithColor?: boolean };
      // [key: string]: any;
    }
  | {
      type: 'upDownChange';
      value: any;
      className?: string;
      options?: OptionsPushAnimation;
      // [key: string]: any;
    }
  | {
      type: 'simple';
      value: any;
      className?: string;
      options?: OptionsPushAnimation & { loadWithColor?: boolean };
      // [key: string]: any;
    };

const PushAnimation = (props: PushAnimationProps) => {
  switch (props.type) {
    case PushType.bigNum:
      return <BigNumPush {...props} />;
    case PushType.percent:
      const defaultOption = {
        suffix: '%',
        compareWithZero: true,
        loadWithColor: true,
      };
      return (
        <SimplePush
          {...props}
          options={{ ...defaultOption, ...props.options }}
        />
      );
    case PushType.upDownChange:
      return <UpDownChangePush {...props} />;
    case PushType.simple:
      return (
        <SimplePush
          {...props}
          options={{ disableColor: true, ...props.options }}
        />
      );
    default:
      throw new Error(`Invalid PushAnimation type: ${props.type}`);
  }
};

export default PushAnimation;
