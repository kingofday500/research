import CustomImage from 'modules/Shared/Components/CustomImage';
import { useRouter } from 'next/router';
import styles from 'public/styles/app/fund/compare/compare-types.module.scss';
import { useTranslation } from 'react-i18next';
import { Button, Col, Row } from 'react-kod';
import CloseIcon from './Icons/ClosedIcon';
const CompareTypes = ({
  items,
  page,
  onClick,
  onClose,
}: {
  items: {
    type: string;
    title: string;
    img: string;
  }[];
  page: 'screener' | 'compare';
  onClick: (t: string) => void;
  onClose: () => void;
}) => {
  const { t } = useTranslation();
  const router = useRouter();
  const typeQ = router.query.type;
  return (
    <div
      className={`${styles['wrapper']} ${
        page === 'screener'
          ? `vertical-scroll-bar screener-page`
          : 'compare-page'
      }`}
    >
      <div className={styles.title}>
        <span className={styles.heading}>
          {page === 'screener' ? (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
            >
              <path
                d="M8.5 5H4.5C3.39543 5 2.5 5.89543 2.5 7V17C2.5 18.1046 3.39543 19 4.5 19H8.5"
                stroke="#323E54"
                strokeLinecap="round"
              />
              <path
                d="M15.5 19L19.5 19C20.6046 19 21.5 18.1046 21.5 17L21.5 7C21.5 5.89543 20.6046 5 19.5 5L15.5 5"
                stroke="#323E54"
                strokeLinecap="round"
              />
              <line
                x1="12"
                y1="2.5"
                x2="12"
                y2="21.5"
                stroke="#323E54"
                strokeLinecap="round"
              />
            </svg>
          ) : null}
          {t('compareBy')}:
        </span>
        <Button variant="square" ariaLabel={t('close')} onClick={onClose}>
          <CloseIcon size={20} />
        </Button>
      </div>
      <div className="types">
        <Row gutter={page === 'screener' ? 10 : [10, 40]}>
          {items.map((x) => (
            <Col className={`xs-24 sm-24 md-12 lg-8 center`} key={x.type}>
              <figure
                className={typeQ === x.type.toString() ? 'selected' : ''}
                onClick={() => onClick(x.type)}
                id={`compare-type-${x.type}`}
              >
                <figcaption>{x.title}</figcaption>
                <CustomImage
                  width={200}
                  height={100}
                  src={x.img}
                  alt={x.title}
                />
              </figure>
            </Col>
          ))}
        </Row>
      </div>
    </div>
  );
};
export default CompareTypes;
