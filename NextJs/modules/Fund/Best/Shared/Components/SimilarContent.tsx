import CustomLink from 'modules/Shared/Components/CustomLink';
import ChevronLeftIcon from 'modules/Shared/Components/Icons/ChevronLeftIcon';
import styles from 'public/styles/app/fund/best.module.scss';
import { TSimilarContent } from '../models';
import sharedContext from 'modules/Shared/Context';
import { useContext } from 'react';

const SimilarContent = ({ data }: { data: TSimilarContent }) => {
  return (
    <section className={styles['fund-best-similarContent']}>
      <span className={styles['label-header']}>{data.title}</span>
      <div
        className={`${styles['similar-content-slider']} horizontal-scroll-bar`}
      >
        {data.content.map((item, idx) => (
          <CustomLink
            key={idx}
            className={styles['box']}
            href={item.link}
            target={'_self'}
          >
            {item.title} <ChevronLeftIcon size={12} color={'var(--blue)'} />
          </CustomLink>
        ))}
      </div>
    </section>
  );
};

export default SimilarContent;
