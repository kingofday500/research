import CustomImage from 'modules/Shared/Components/CustomImage';
import CloseIcon from 'modules/Shared/Components/Icons/ClosedIcon';
import { useRouter } from 'next/router';
import styles from 'public/styles/app/fund/compare/compare-types.module.scss';
import { useTranslation } from 'react-i18next';
import { Button, Col, Row } from 'react-kod';
const CompareTypes = ({
  items,
  onClick,
  onClose,
}: {
  items: {
    type: string;
    title: string;
    img: string;
  }[];
  onClick: (t: string) => void;
  onClose: () => void;
}) => {
  const { t } = useTranslation();
  const router = useRouter();
  const typeQ = router.query.type;
  return (
    <div id={'compareTypes'} className={styles.wrapper}>
      <div className={styles.title}>
        <span className={styles.heading}>{t('compareBy')}:</span>
        {/* <Button variant="square" ariaLabel={t('close')} onClick={onClose}>
          <CloseIcon size={20} />
        </Button> */}
      </div>
      <div className={styles.types}>
        <Row gutter={[0, 40]}>
          {items.map((x) => (
            <Col className={`xs-24 sm-24 md-12 lg-8 center`} key={x.type}>
              <figure
                className={typeQ === x.type.toString() ? 'selected' : ''}
                onClick={() => onClick(x.type)}
                id={`compare-type-${x.type}`}
                data-testid={`compare-type-${x.title}`}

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
