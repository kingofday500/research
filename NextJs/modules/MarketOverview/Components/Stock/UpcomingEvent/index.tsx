import infoDescription from 'config/api/realData/tooltipInfo.json';
import { navigateToStockDetails } from 'config/routes';
import { TUpComingEvent } from 'modules/MarketOverview/models';
import EmptyList from 'modules/Shared/Components/EmptyList';
import InfoTooltip from 'modules/Shared/Components/InfoTooltip';
import SliderHorizontal from 'modules/Shared/Components/SliderHorizontal';
import Title from 'modules/Shared/Components/Title';
import { Card, Col, Row } from 'react-kod';
import UpComingEventCard from './UpComingEventCard';
import styles from '/public/styles/app/market-overview/upcoming-event/index.module.scss';

const UpcomingEvent = ({
  upComingEvent,
}: {
  upComingEvent: TUpComingEvent[];
}) => {
  const sliderItems = (upComingEvent ?? [])?.map((item, idx) => {
    const manipulateData = {
      name: item.symbol,
      icon: item.icon,
      content: item.title,
      date: item.sessionTime,
      isOpen: item.isOpen,
    };
    return (
      <UpComingEventCard
        key={idx}
        data={manipulateData}
        contentLink={item.url}
        headerLink={navigateToStockDetails({ isin: item.isin })}
        disableEndTimeLine={idx === (upComingEvent.length ?? 0) - 1}
        disableStartTimeLine={idx === 0}
      />
    );
  });

  return (
    <div id="upcoming-event" className={styles.wrapper}>
      <Row gutter={[10, 10]} className={styles.header}>
        <Col className={styles.titleWrapper}>
          <Title size="extra-large" mobileSize="medium">
            {'UpcomingEvent'}
          </Title>
        </Col>
        <Col>
          <InfoTooltip title={infoDescription.upComingEvent} />
        </Col>
      </Row>
      <Card
        className={''}
        title={<div></div>}
        // extra={<More href="" />}
      >
        {sliderItems && sliderItems.length > 0 ? (
          <SliderHorizontal
            // navigatorMode="circle"
            list={sliderItems}
            perView={7}
            // perViewMobile={2}
            spacing={0}
            rlt={false}
            customBreakpoints={customBreakPoint}
          />
        ) : (
          <EmptyList />
        )}
      </Card>
    </div>
  );
};

const customBreakPoint = {
  '(max-width: 420px)': {
    slides: {
      origin: 0,
      perView: 1.5,
      spacing: 0,
    },
  },
  '(min-width: 420px)': {
    slides: {
      origin: 0,
      perView: 2,
      spacing: 0,
    },
  },
  '(min-width: 650px)': {
    slides: {
      origin: 0,
      perView: 2.5,
      spacing: 0,
    },
  },
  '(min-width: 850px)': {
    slides: {
      origin: 0,
      perView: 3.5,
      spacing: 0,
    },
  },
  '(min-width: 1200px)': {
    slides: {
      // origin: 0,
      perView: 3.5,
      spacing: 0,
    },
  },

  '(min-width: 1560px)': {
    slides: {
      perView: 6.5,
      spacing: 0,
    },
  },
  // '(min-width: 1780px)': {
  //   slides: {
  //     perView: 5.5,
  //     spacing: spacing,
  //   },
  // },
};
export default UpcomingEvent;
