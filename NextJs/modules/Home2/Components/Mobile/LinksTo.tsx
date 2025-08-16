import { navigateTo, navigateToFundCompare } from 'config/routes';
import CompareIcon from 'modules/Shared/Components/Icons/CompareIcon';
import GridIcon from 'modules/Shared/Components/Icons/GridIcon';
import RouteItemByBackColor from 'modules/Shared/Components/RouteItemByBackColor';
import { useTranslation } from 'react-i18next';

const LinksTo = ({ className }: { className?: string }) => {
  const { t } = useTranslation();
  const listRout = [
    {
      name: t('marketMap'),
      icon: <GridIcon size={20} color="var(--textBtn)" />,
      color: 'var(--turquise)',
      href: navigateTo.marketMap,
    },
    {
      name: t('fundsCompare'),
      icon: <CompareIcon width="24" height="24" color="var(--textBtn)" />,
      color: 'var(--yellow)',
      href: navigateToFundCompare('', ['14010078924', '14004856587']),
    },
  ];
  return (
    <div className={className}>
      {listRout.map((item, idx) => (
        <RouteItemByBackColor key={idx} byCard data={item} />
      ))}
    </div>
  );
};
export default LinksTo;
