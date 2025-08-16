import CustomImage from 'modules/Shared/Components/CustomImage';
import styles from 'public/styles/app/fund/best.module.scss';
import { TIntroduction } from '../models';

const Introduction = ({ data }: { data: TIntroduction }) => {
  return (
    <section className={styles['fund-best-introduction']}>
      <CustomImage
        src={data.src}
        width={258}
        height={258}
        priority
        loading="eager"
        alt={data.alt}
      />
      <h1 className={styles['introduction-title']}>{data.title}</h1>
      <p
        dangerouslySetInnerHTML={{ __html: data.description }}
        className={styles['introduction-description']}
      />
    </section>
  );
};

export default Introduction;
