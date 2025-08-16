import LinkButton from 'modules/Shared/Components/LinkButton';
import { ScreenerTypeEnum } from 'modules/Shared/Models/Screener2';
import { useTranslation } from 'react-i18next';

interface IBuyUrlProps {
  value: string | null | undefined;
  recordId: string;
  type?: ScreenerTypeEnum;
}
const BuyUrl = ({ value, recordId, type }: IBuyUrlProps) => {
  const { t } = useTranslation();
  if (!value && type !== ScreenerTypeEnum.stockScreener) return null;
  return (
    <div className="buy-url">
      <LinkButton
        disabled={!Boolean(value)}
        variant="secondary"
        href={value ? value : ''}
        id={`buy-url-${recordId}`}
        target='_blank'
      >
        {t('buySell')}
      </LinkButton>
    </div>
  );
};
export default BuyUrl;
