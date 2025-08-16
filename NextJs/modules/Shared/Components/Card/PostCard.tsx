import { checkIfToday } from 'helpers/utils/date';
import { mergeClass } from 'helpers/utils/string';
import { Global } from 'iconsax-react';
import { ITagPost, TPost } from 'modules/Shared/Models/Posts';
import styles from 'public/styles/app/shared/post-card.module.scss';
import { memo, useMemo } from 'react';
import { Tag } from 'react-kod';
import { UrlObject } from 'url';
import CustomImage from '../CustomImage';
import CustomLink from '../CustomLink';
import TextEllipsis from '../TextEllipsis';

type Props = {
  mode?: 'default' | 'tiny' | 'tinyAlign' | 'tinyAlign_secondFooter' | 'huge';
  direction?: 'row' | 'column';
  directionMobile?: 'row' | 'column';
  bg?: 'default' | 'hover';
  asTitle?: keyof JSX.IntrinsicElements;
  lineWrapDescription?: number;
  lineWrapTitle?: number;
  handelNavigate: () => string | UrlObject;
  className?: string;
  showExtraDate?: boolean;
  imageSize?: [number, number];
  data: TPost;
};

const imageSizes = {
  tiny: { width: 96, height: 96 },
  tinyAlign: { width: 96, height: 96 },
  column: { width: 324, height: 170 },
  tinyAlign_secondFooter: { width: 110, height: 110 },
  huge: { width: 408, height: 272 },
  default: { width: 408, height: 272 },
};

const PostCard = ({
  data,
  lineWrapDescription,
  lineWrapTitle,
  asTitle = 'span',
  mode = 'default',
  bg = 'default',
  direction = 'row',
  directionMobile = 'column',
  showExtraDate = true,
  handelNavigate,
  className,
  imageSize,
}: Props) => {
  const isDefault = direction === 'column' && mode === 'default';
  const isSecondFooter = mode === 'tinyAlign_secondFooter';
  const calculatedImageSize = useMemo(() => {
    if (imageSize) {
      return {
        width: imageSize[0],
        height: imageSize[1],
      };
    }
    if (mode in imageSizes) {
      return imageSizes[mode];
    }
    return isDefault ? imageSizes.default : undefined;
  }, [mode, direction, imageSize]);

  console.log(data)
  const renderTags = (tags: ITagPost[] | undefined) => (
    <div className={styles.tag_wrapper}>
      {tags?.map((tagItem, idx) => tagItem.pageUrl ? <CustomLink href={tagItem.pageUrl}>
        <Tag key={idx}>{tagItem.label}</Tag>
      </CustomLink> : <Tag key={idx}>{tagItem.label}</Tag>)}
    </div>
  );

  const renderSource = (source: string, sourceUrl: string) => (
    <div
      className={styles.source}
      onClick={(e) => {
        const target = '_self';
        e.preventDefault();
        window.open(`https://${sourceUrl}`, target);
      }}
    >
      <Global color={'var(--text)'} size={18} />
      <div>{source}</div>
    </div>
  );
  return (
    <CustomLink
      href={handelNavigate?.() ?? '#'}
      target={'_self'}
      className={mergeClass(
        styles.wrapper,
        styles[`mode_${mode}`],
        styles[`bg_${bg}`],
        styles[`directionMobile_${directionMobile}`],
        [mode === 'default', styles[`direction_column`]],
        [mode !== 'default', styles[`direction_row`]],
        className
      )}
    >
      <CustomImage
        src={data?.image}
        width={calculatedImageSize?.width ?? 100}
        height={calculatedImageSize?.height ?? 100}
        alt={data?.title}
        unoptimized
      />
      <div className={styles.body}>
        <div className={styles.content_wrapper}>
          {mode === 'default' && (
            <div className={styles.main_header}>
              {renderTags(data.tags)}
              <span className={styles.date}>
                {checkIfToday(data.publishDateTime, { showExtraDate })}
              </span>
            </div>
          )}
          <div>
            <TextEllipsis
              id="post_card_title"
              as={asTitle}
              className={styles.title}
              lineClamp={lineWrapTitle ? lineWrapTitle : 1}
            >
              {data.title}
            </TextEllipsis>
          </div>
          <TextEllipsis
            className={styles.description}
            lineClamp={lineWrapDescription ? lineWrapDescription : 2}
          >
            {data.lead}
          </TextEllipsis>
        </div>
        <div className={styles.footer}>
          <div className={styles.firstRow_footer}>
            {isSecondFooter &&
              data.source &&
              renderSource(data.source, data.sourceUrl)}
            {isSecondFooter && data?.tags && data.source && ` | `}
            {mode !== 'default' && renderTags(data.tags)}
          </div>
          <div className={styles.secondRow_footer}>
            {mode === 'default' && (
              <span className="fake_element_spaceBetween" />
            )}
            {!isSecondFooter &&
              data.source &&
              renderSource(data.source, data.sourceUrl)}
            {mode !== 'default' && (
              <span className={styles.date}>
                {checkIfToday(data.publishDateTime, { showExtraDate: true })}
              </span>
            )}
          </div>
        </div>
      </div>
    </CustomLink>
  );
};

export default memo(PostCard);
