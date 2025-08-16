import { MouseEvent } from 'react';
// Other
import { navigateToStockDetails } from 'config/routes';
import { Card } from 'react-kod';

// Components
import { getInstrumentColor } from 'helpers/utils/color';
import { toPersianDate } from 'helpers/utils/date';
import { DisclosureEvents } from 'modules/MarketOverview/models';
import ColorTag from 'modules/Shared/Components/ColorTag';
import CustomImage from 'modules/Shared/Components/CustomImage';
import CustomLink from 'modules/Shared/Components/CustomLink';
import LockedStatus from 'modules/Shared/Components/StatusLock';
import Table from 'modules/Shared/Components/Table';
import Title from 'modules/Shared/Components/Title';
import useManegeAltImage from 'modules/Shared/Hooks/useManegeAltImage';
import styles from 'public/styles/app/market-overview/disclosures-event.module.scss';
import { useTranslation } from 'react-i18next';
import detectingIsMobile from 'helpers/utils/detectingIsMobile';
import { UrlObject } from 'url';
enum disclosureType {
  a = 'الف',
  b = 'ب',
}
const Disclosures = ({
  disclosureEvents,
}: {
  disclosureEvents: DisclosureEvents[];
}) => {
  const { t } = useTranslation();
  const manageAlt = useManegeAltImage('stock');

  const landToCodal = (item: any, e?: MouseEvent<HTMLTableRowElement>) => {
    e?.stopPropagation();
    if (e?.target instanceof HTMLAnchorElement) return null;
    window.open(item.codalUrl, '_blank');
  };

  const handelNavigateToStovkDetails = (
    instrumentIsin: string
  ): string | UrlObject | undefined => {
    if (!detectingIsMobile()) {
      return navigateToStockDetails({ isin: instrumentIsin ?? '' });
    }
    return undefined;
  };
  const eventsColumns = [
    {
      title: 'symbol',
      key: 'symbol',
      render: (key: string, item: any) => (
        <div className="have-icon" data-traceNo={item.traceNo}>
          <CustomLink
            data-traceNo={item.traceNo}
            href={handelNavigateToStovkDetails(item.instrumentIsin)}
            disabled={detectingIsMobile()}
            target={'_self'}
          >
            <LockedStatus
              isLock={typeof item.isOpen === 'boolean' && !item.isOpen}
            />
            <span
              style={{ color: getInstrumentColor(item.marketPositionColor) }}
            >
              {item.symbol}
            </span>
            <CustomImage
              alt={manageAlt(item.symbol)}
              width={24}
              height={24}
              src={item.icon}
            />
          </CustomLink>
        </div>
      ),
    },
    {
      key: 'disclosureType',
      title: t('disclosureType'),
      headClassName: 'disclosure-cell text-center ',
      cellClassName: 'text-center',
      render: (key: string, item: any) =>
        item.disclosureType === disclosureType.a ? (
          <ColorTag color="purple">{item.disclosureType}</ColorTag>
        ) : (
          item.disclosureType
        ),
    },
    {
      title: 'date',
      key: 'publishTime',
      render: (key: string, item: any) => toPersianDate(item.publishTime),
    },
    {
      title: 'clock',
      key: 'time',
      render: (key: string, item: any) => {
        return `${toPersianDate(item.publishTime, {
          hour: '2-digit',
          minute: '2-digit',
        })}''`;
      },
    },
    {
      title: 'title',
      key: 'title',
      cellClassName: styles.titleWrapper,
      render: (key: string, item: any) => <span>{item.title}</span>,
    },
    {
      title: 'codal',
      key: 'codalUrl',
      headClassName: 'only-desktop',
      render: (key: string, item: any) => (
        <CustomLink
          className={`${styles.columnHoverLink} only-desktop`}
          href={item.codalUrl}
          target={'_self'}
        >
          {t('codal')}
        </CustomLink>
      ),
    },
  ];

  const handleRowClickInMobile = detectingIsMobile()
    ? {
        handleRowClick: (item: any, e: any) => {
          landToCodal(item, e);
        },
      }
    : {};

  return (
    <div id="disclosures-event" className={styles.disclosuresEvent}>
      <Title
        size="extra-large"
        mobileSize="medium"
        style={{ marginBottom: ' 0.625rem' }}
      >
        {'disclosures'}
      </Title>
      <Card
        // className={styles['events-card']}
        title={<div></div>}
        // extra={<More href="" />}
      >
        <div className={`${styles.container} vertical-scroll-bar`}>
          <Table
            anchorCell
            headerTextAlign="right"
            contentTextAlign="right"
            numberRows
            {...handleRowClickInMobile}
            columns={eventsColumns}
            data={disclosureEvents ?? []}
          />
        </div>
      </Card>
    </div>
  );
};

export default Disclosures;
