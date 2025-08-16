import { convertToPageUrl } from 'helpers/utils/string';
import CustomImage from 'modules/Shared/Components/CustomImage';
import CustomLink from 'modules/Shared/Components/CustomLink';
import ListItem from 'modules/Shared/Components/ListItem';
import styles from 'public/styles/app/shared/investment-funds-card.module.scss';
import { useState } from 'react';
import { Tag } from 'react-kod';
import useManegeAltImage from '../Hooks/useManegeAltImage';
import { FundItem } from '../Models/Fund';
import ComingSoon from './ComingSoon';
import ManageNameFund from './ManageNameFund';

const InvestmentFundsCard = ({ data }: { data: FundItem[] }) => {
  const [statusComingSoonModal, setOpenComingSoonModal] = useState(false);
  const manageAlt = useManegeAltImage('fund');

  const toggleModalComingSoon = () => {
    setOpenComingSoonModal((prev) => !prev);
  };
  return (
    <div className={styles.investment_funds}>
      <ListItem
        data={data}
        itemClassName={() => styles.liheight}
        renderItem={(item, idx) => {
          const Element = item.isComingSoon ? 'div' : CustomLink;

          return (
            <Element
              className={styles['have-icon-wrapper']}
              onClick={item.isComingSoon ? toggleModalComingSoon : undefined}
              href={convertToPageUrl(item.pageUrl as string) ?? '#'}
            >
              <div className={styles.rowWrapper}>
                <CustomImage
                  avatar
                  size="small"
                  src={item.icon}
                  width={24}
                  height={24}
                  alt={manageAlt(item.nickName, item.name)}
                />

                <ManageNameFund fundData={item} />

                {item.isEtf ? (
                  <div>
                    <Tag>ETF</Tag>
                  </div>
                ) : null}
              </div>
            </Element>
          );
        }}
      />

      {/* <ul className={mergeClass(styles.list)}>
        {data.slice(0, 6).map((item, idx) => {
          const Element = item.isComingSoon ? 'div' : CustomLink;

          return (
            <li key={idx}>
              <Element
                className={styles['have-icon-wrapper']}
                onClick={item.isComingSoon ? toggleModalComingSoon : undefined}
                href={convertToPageUrl(item.pageUrl as string) ?? '#'}
              >
                <div className={styles['list-item']}>
                  <Row gutter={10}>
                    <Col>
                      <CustomImage
                        avatar
                        size="small"
                        src={item.icon}
                        width={24}
                        height={24}
                        alt={manageAlt(item.nickName, item.name)}
                      />
                    </Col>
                    <Col>
                      <ManageNameFund fundData={item} />
                    </Col>
                  </Row>
                  {item.isEtf ? (
                    <div>
                      <Tag>ETF</Tag>
                    </div>
                  ) : null}
                  {/* {item.isComingSoon ? (
                    <div className="coming-soon-text">
                      <ComingSoonText />
                    </div>
                  ) : null} */}
      {/* </div>
              </Element>
            </li>
          );
        })}
      </ul> */}

      <ComingSoon
        modalMode
        statusOpen={statusComingSoonModal}
        handleClose={toggleModalComingSoon}
      />
    </div>
  );
};

export default InvestmentFundsCard;
