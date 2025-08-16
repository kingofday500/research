import { convertToPageUrl, mergeClass } from 'helpers/utils/string';
import { Lock, Star1 } from 'iconsax-react';
import styles from 'public/styles/app/shared/cells/main-cell.module.scss';
import {
  ChangeEvent,
  Dispatch,
  SetStateAction,
  useEffect,
  useMemo,
  useState
} from 'react';
import { useTranslation } from 'react-i18next';
import { Checkbox, Tooltip } from 'react-kod';
import CustomImage from '../CustomImage';
import CustomLink from '../CustomLink';
interface IMainCell {
  className?: string;
  recordId: string;
  mainText: string;
  textInParentheses?: string;
  secondText?: string;
  tooltip?: string;
  href?: string;
  selected?: boolean;
  iconSize?: number;
  iconSrc?: string;
  iconAlt?: string;
  color?: string;
  lockedTitle?: string;
  defaultSearchedText?: string;
  ignoreSecondTextInSearch?: boolean;
  disabled?: boolean;
  star?: {
    isStarred: boolean;
    toggle?: (selected: boolean) => void;
    starredTooltip: string;
    notStarredTooltip: string;
  };
  toggleSelect?: (selected: boolean) => void;
  subscribeForSeacrh?: (
    key: string,
    setter: Dispatch<SetStateAction<string>>
  ) => void;
  removeSubscribeForSearch?: (key: string) => void;
  [key: string]: any;
}
const MainCell = ({
  className,
  recordId,
  mainText,
  textInParentheses,
  secondText,
  tooltip,
  href,
  selected,
  iconSize,
  iconSrc,
  iconAlt,
  color,
  lockedTitle,
  defaultSearchedText,
  ignoreSecondTextInSearch,
  disabled,
  star,
  toggleSelect,
  subscribeForSeacrh,
  removeSubscribeForSearch,
  ...rest
}: IMainCell) => {
  const { t } = useTranslation();
  const [searchedText, setSearchedText] = useState<string>(
    defaultSearchedText ?? ''
  );
  const mainTitle = useMemo(() => {
    const str = `${mainText}${textInParentheses ? ` (${textInParentheses})` : ''}`;
    return searchedText
      ? str.replace(searchedText, `<mark>${searchedText}</mark>`)
      : str;
  }, [searchedText]);
  const secondTitle = useMemo(() => {
    const str =
      ((secondText?.length ?? 0) > 25
        ? secondText?.slice(0, 25)
        : secondText) ?? '';
    return searchedText && !ignoreSecondTextInSearch
      ? str.replace(searchedText, `<mark>${searchedText}</mark>`)
      : str;
  }, [secondText, searchedText]);
  const handleSelect = (e: ChangeEvent<HTMLInputElement>) => {
    let { checked } = e.target;
    toggleSelect?.(checked);
  };
  const handleStar = () => {
    star?.toggle?.(!star.isStarred);
  };
  useEffect(() => {
    subscribeForSeacrh?.(recordId, setSearchedText);
    return () => {
      removeSubscribeForSearch?.(recordId);
    };
  }, []);
  return (
    <div
      className={mergeClass(styles.mainCell, className, [
        !toggleSelect,
        styles.withoutSelect,
      ])}
      {...rest}
    >
      {toggleSelect && (
        <div className={mergeClass('center', styles.compareChbWrapper)}>
          <Checkbox
            disabled={disabled}
            onChange={handleSelect}
            checked={selected}
          />
        </div>
      )}
      {star && (
        <Tooltip
          title={star.isStarred ? star.notStarredTooltip : star.starredTooltip}
        >
          <a
            role="button"
            aria-label={t('archive')}
            ref={(ref) => {
              if (!ref) return;
              ref.onclick = function (e) {
                e.stopPropagation();
                handleStar?.();
              };
            }}
          >
            {
              <Star1
                size={18}
                className={mergeClass(
                  styles.star,
                  star.isStarred ? styles.isStarred : styles.notStarred
                )}
              />
            }
          </a>
        </Tooltip>
      )}
      {
        <CustomImage
          width={iconSize ?? 38}
          height={iconSize ?? 38}
          src={iconSrc ?? '/img/no-image.webp'}
          avatar
          avatarCharacter={mainTitle}
          alt={iconAlt ?? ''}
        />
      }
      <div className={styles.info}>
        <CustomLink
          href={convertToPageUrl(href as string) ?? '#'}
          target={'_self'}
          className={styles.name}
        >
          <Tooltip title={tooltip}>
            <span
              style={{ color: color }}
              className={styles.name}
              dangerouslySetInnerHTML={{
                __html: mainTitle,
              }}
            ></span>
          </Tooltip>
          {lockedTitle && (
            <span title={lockedTitle} className={styles.lock} data-testid="forbidden-stop">
              <Lock size={12} />
            </span>
          )}
        </CustomLink>
        {secondTitle ? (
          <span
            className={styles.secondTitle}
            title={secondTitle}
            dangerouslySetInnerHTML={{
              __html: secondTitle,
            }}
          ></span>
        ) : null}
      </div>
    </div>
  );
};

export default MainCell;
