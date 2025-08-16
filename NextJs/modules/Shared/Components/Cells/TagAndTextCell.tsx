interface ITagAndText {
  id?: string;
  className?: string;
  hexColor: string;
  tagText: string;
  secondaryText?: string;
  [key: string]: any;
}
import styles from 'public/styles/app/shared/cells/tag-text.module.scss';
import { Tag } from 'react-kod';
import { mergeClass } from 'helpers/utils/string';
const TagAndText = ({
  id,
  className,
  hexColor,
  tagText,
  secondaryText,
  ...rest
}: ITagAndText) => {
  return (
    <div
      className={mergeClass(styles.tagTextCell, className)}
      id={id}
      {...rest}
    >
      <Tag
        style={{
          color: hexColor,
          borderWidth: 0,
          backgroundColor: `${hexColor}15`,
        }}
      >
        {tagText}
      </Tag>
      {secondaryText && <span>{secondaryText}</span>}
    </div>
  );
};
export default TagAndText;
