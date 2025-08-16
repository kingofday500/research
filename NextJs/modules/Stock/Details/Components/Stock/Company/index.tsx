import useTabsChangeQS from 'modules/Shared/Hooks/useTabsChangeQS';
// import styles from 'public/styles/app/shared/combination.module.scss';
import { ICompany } from 'modules/Stock/Details/Models';
import { useTranslation } from 'react-i18next';
import { Card, Tab, Tabs } from 'react-kod';
import BoardOfDirectors from './BoardOfDirectors';
import CompanyIntro from './CompanyIntro';
import Shareholders from './Shareholders';

const Company = ({ data: company }: { data: ICompany | undefined }) => {
  const { t } = useTranslation();
  const { activeTab, onTabChange } = useTabsChangeQS('co', 'shareHolders');

  return (
    <Card className={` tabs-wrapper`}>
      <Tabs id="main-charts" activeTab={activeTab} onChange={onTabChange}>
        <Tab
          title={<h2 className="font-normal">{t('shareHolders')}</h2>}
          key="shareHolders"
          tabKey="shareHolders"
        >
          <Shareholders data={company?.stockHolders} />
        </Tab>
        <Tab
          title={<h2 className="font-normal">{t('companyIntroduction')}</h2>}
          key="companyIntroduction"
          tabKey="companyIntroduction"
        >
          <CompanyIntro data={company?.introCompany} />
        </Tab>

        <Tab
          title={<h2 className="font-normal">{t('boardOfDirectors')}</h2>}
          key="boardOfDirectors"
          tabKey="boardOfDirectors"
        >
          <BoardOfDirectors data={company?.boardAuditors} />
        </Tab>
      </Tabs>
    </Card>
  );
};
export default Company;
