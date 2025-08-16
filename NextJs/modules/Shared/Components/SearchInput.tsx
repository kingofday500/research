import { Button, Input } from 'react-kod';

import { CloseCircle } from 'iconsax-react';
import { ChangeEvent, forwardRef, ForwardRefExoticComponent } from 'react';
import { useTranslation } from 'react-i18next';
import SearchIcon from './Icons/SearchIcon';
interface SearchInputProps {
  iconSize?: number;
  value: string | ReadonlyArray<string> | number | undefined;
  onChange?: (value: string) => void;
  className?: string;
  hideSearchIcon?: boolean;
  disabled?: boolean;
  [key: string]: any;
}
const SearchInput: ForwardRefExoticComponent<SearchInputProps> = forwardRef<
  HTMLInputElement,
  SearchInputProps
>(
  (
    {
      value,
      onChange,
      iconSize = 16,
      className,
      disabled,
      hideSearchIcon,
      ...rest
    },
    ref
  ) => {
    const { t } = useTranslation();
    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
      const { value } = e.target;
      onChange?.(value);
    };
    const clear = (e: any) => {
      e.stopPropagation();
      onChange?.('');
    };
    return (
      <Input
        data-testid="search-input"
        ref={ref}
        type="text"
        suffix={
          value ? (
            <Button variant="link" onClick={clear} ariaLabel={t('clear')}>
              <CloseCircle size={iconSize} />
            </Button>
          ) : hideSearchIcon ? null : (
            <SearchIcon size={iconSize} role="img" aria-label="search-icon" />
          )
        }
        placeholder={t('filtersSearch')}
        onChange={handleChange}
        value={value}
        className={`search-input${className ? ` ${className}` : ''}`}
        disabled={disabled}
        {...rest}
      />
    );
  }
);
export default SearchInput;
