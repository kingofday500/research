import { IthousondSeparatorOption, mergeClass, thousondSeparator } from 'helpers/utils/string';
import styles from 'public/styles/app/shared/manage-number.module.scss';
import { IBaseProps } from '.';
import PresentationNumber from './PresentationNumber';
import { getNumberColorClass } from './utils';

type Props = {
    option?: IthousondSeparatorOption;
    className?: string;
} & IBaseProps;

const NumberComponent = ({
    value,
    option,
    className,
    redGreenColor,
    ...rest
}: Props) => {
    const colorClass = getNumberColorClass(value, redGreenColor);
    const finalClassName = mergeClass(className, styles['manage-number'], [colorClass.length > 0, colorClass]);
    return (
        <div
            className={finalClassName}
            data-value={value}
            data-testid="manage-number"
            {...rest}
        >
            <PresentationNumber options={option ?? {}} value={thousondSeparator(value, { ...option, prefix: '', suffix: '' })} />
        </div>
    );
};

export default NumberComponent;
