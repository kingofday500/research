import { convertToPageUrl } from 'helpers/utils/string';
import { useTranslation } from 'react-i18next';

const BotRecords = ({ data }: { data: any[] }) => {
  const { t } = useTranslation();
  return (
    <table id="bot-fund-screener">
      <thead>
        <tr>
          <td>{t('name')}</td>
        </tr>
      </thead>
      <tbody>
        {data?.map((rec, index) => (
          <tr key={index}>
            <td>
              <a
                href={
                  rec.isComingSoon
                    ? '#'
                    : (convertToPageUrl(rec.pageUrl) ?? '#')
                }
                dangerouslySetInnerHTML={{
                  __html: `${rec.symbol} ${rec.nationalCode ? 'ETF' : ''}`,
                }}
              ></a>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};
export default BotRecords;
