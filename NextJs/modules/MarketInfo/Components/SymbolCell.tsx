import { CustomCellRendererProps } from 'ag-grid-react';
import { getInstrumentColor } from 'helpers/utils/color';
import { convertToPageUrl } from 'helpers/utils/string';
import CustomImage from 'modules/Shared/Components/CustomImage';
import CustomLink from 'modules/Shared/Components/CustomLink';
import useManegeAltImage from 'modules/Shared/Hooks/useManegeAltImage';
import { useContext } from 'react';
import { Tag } from 'react-kod';
import MarketMapContext from '../context';
const SymbolCell = (params: CustomCellRendererProps) => {
  const { openComingSoonModal } = useContext(MarketMapContext);
  const manageAlt = useManegeAltImage('fund');
  return (
    <div
      className="symbol-cell"
      data-testid="symbol-cell"
      data-queue-type={params.data.queueType}
      data-fund-type={params.data.fundType}
    >
      {!params.data.isComingSoon ? (
        <CustomLink
          href={convertToPageUrl(params.data?.pageUrl) ?? '#'}
          target={'_self'}
        >
          <CustomImage
            blurUrl={params?.data.iconBlurUrl}
            alt={manageAlt(params?.data.nickName, params?.data.name)}
            width={24}
            height={24}
            src={params.data.icon}
          />
          {params.data.nationalCode ? <Tag>ETF</Tag> : null}
          {params.data.optionName ? params.data.optionName : undefined}
          {params.data.marketPositionColor ? (
            <span
              style={{
                color: getInstrumentColor(params.data.marketPositionColor),
              }}
            >
              {params.data.symbol}
            </span>
          ) : (
            params.data.symbol
          )}
        </CustomLink>
      ) : (
        <a onClick={openComingSoonModal}>
          <CustomImage
            blurUrl={params?.data.iconBlurUrl}
            alt={manageAlt(params?.data.nickName, params?.data.name)}
            width={24}
            height={24}
            src={params.data.icon}
          />
          {params.data.nationalCode ? <Tag>ETF</Tag> : null}
          {params.data.marketPositionColor ? (
            <span
              style={{
                color: getInstrumentColor(params.data.marketPositionColor),
              }}
            >
              {params.data.symbol}
            </span>
          ) : (
            params.data.symbol
          )}
        </a>
      )}
    </div>
  );
};
export default SymbolCell;
