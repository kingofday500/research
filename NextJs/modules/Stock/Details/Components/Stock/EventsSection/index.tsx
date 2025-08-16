import infoDescription from 'config/api/realData/tooltipInfo.json';
import isFeatureConfirmed, { featuresEnum } from 'config/isFeatureConfirmed';
import AuthOverlay from 'modules/Shared/Components/AuthOverlay';
import InfoIcon from 'modules/Shared/Components/Icons/InfoIcon';
import NewEventDotIcon from 'modules/Shared/Components/Icons/NewEventDotIcon';
import { IEventSection } from 'modules/Stock/Details/Models';
import { useTranslation } from 'react-i18next';
import { Card, Tab, Tabs, Tooltip } from 'react-kod';
import CapitalIncrease from './CapitalIncrease';
import Disclosure from './Disclosure';
import InterestPaymentSchedule from './InterestPaymentSchedule';
import ProfitSharing from './ProfitSharing';
import SupervisorMessage from './SupervisorMessage';
import UpComingEvent from './UpComingEvent';

const isVisibleInterestPaymentSchedule = isFeatureConfirmed(
  featuresEnum.interest_payment_schedule
);
const EventsSection = ({
  data: events,
  activeTab,
  onTabChange,
  loading,
}: {
  data: IEventSection | undefined;
  activeTab: string;
  onTabChange: (tab: string) => void;
  loading: boolean;
}) => {
  const { t } = useTranslation();
  // const { activeTab, onTabChange } = useTabsChangeQS(
  //   'event',
  //   'supervisorMessage'
  // );

  return (
    <div id="events-section">
      <Card >
        <Tabs activeTab={activeTab} onChange={onTabChange}>
          <Tab
            key="supervisorMessage"
            title={t('supervisorMessage')}
            tabKey="supervisorMessage"
          >
            <SupervisorMessage data={events?.stockMessages} />
          </Tab>

          <Tab
            key="upComingEvent"
            tabKey="upComingEvent"
            title={
              <>
                {events?.upComingEvent && <NewEventDotIcon />}{' '}
                {t('upComingEvent')}
                <Tooltip title={infoDescription.upComingEvent}>
                  <InfoIcon size={14} />
                </Tooltip>
              </>
            }
          >
            <UpComingEvent data={events?.upComingEvent} />
          </Tab>

          <Tab
            key="informationDisclosure"
            title={t('informationDisclosure')}
            tabKey="informationDisclosure"
          >
            <Disclosure data={events?.disclosures} />
          </Tab>
          <Tab
            key="profitSharing"
            title={t('profitSharing')}
            tabKey="profitSharing"
          >
            <div style={{ position: 'relative' }}>
              <AuthOverlay />
              <ProfitSharing data={events?.cashProfits} loading={loading} />
            </div>
          </Tab>
          <Tab
            key="capitalIncrease"
            title={t('capitalIncrease')}
            tabKey="capitalIncrease"
          >
            <div style={{ position: 'relative' }}>
              <AuthOverlay />
              <CapitalIncrease
                data={events?.capitalChanges}
                loading={loading}
              />
            </div>
          </Tab>
          {isVisibleInterestPaymentSchedule ? (
            <Tab
              key="interestPaymentSchedule"
              tabKey="interestPaymentSchedule"
              title={t('interestPaymentSchedule')}
            >
              <InterestPaymentSchedule data={events?.dividendPayoutSchedules} />
            </Tab>
          ) : null}
        </Tabs>
      </Card>
    </div>
  );
};

export default EventsSection;
