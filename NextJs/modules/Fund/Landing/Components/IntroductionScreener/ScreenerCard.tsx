import CustomImage from 'modules/Shared/Components/CustomImage';
import styles from 'public/styles/app/fund/landing/introduction-screener.module.scss';

interface Data {
  title: string;
  description: string;
  img: {
    src: string;
    width: number;
    height: number;
  };
}
interface Props {
  data: Data;
}
const ScreenerCard = ({ data }: Props) => {
  const { title, description, img } = data;
  return (
    <article className={styles.screener_card}>
      <CustomImage
        src={img.src}
        width={img.width}
        height={img.height}
        alt={title}
      />
      <div className={styles.cart_details}>
        <h4>{title}</h4>
        <p>{description}</p>
      </div>
    </article>
  );
};

export default ScreenerCard;
