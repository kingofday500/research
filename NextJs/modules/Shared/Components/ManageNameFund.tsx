import { BasicFundData } from 'modules/Fund/Shared/Models';
import { Tooltip } from 'react-kod';
import TextEllipsis, { TTextEllipsis } from './TextEllipsis';
type FundDetails = Omit<Partial<BasicFundData>, 'icon'> & {
  // [key: string]: any;
};

const ManageNameFund = ({
  fundData,
  justShowFundSymbol = false,
  as = 'span',
  className = '',
  lineClamp,
  dir,
  color,
  ...rest
}: {
  fundData: FundDetails | undefined;
  justShowFundSymbol?: boolean;
  className?: string;
  as?: keyof JSX.IntrinsicElements;
} & Omit<TTextEllipsis, 'children'>) => {
  const name = (fundData?.isEtf
    ? justShowFundSymbol
      ? fundData?.symbol
      : `${fundData.symbol ? `${fundData?.symbol} (${fundData?.nickName ?? fundData?.name}) ` : ''}`
    : (fundData?.nickName ?? fundData?.name)) ?? '-'
  return (
    <Tooltip title={fundData?.name}>
      <TextEllipsis
        as={as}
        className={className}
        color={color}
        dir={dir}
        lineClamp={lineClamp}
        data-value={name}
        {...rest}
      >
        {name}
      </TextEllipsis>
    </Tooltip>
  );
};

export default ManageNameFund;
