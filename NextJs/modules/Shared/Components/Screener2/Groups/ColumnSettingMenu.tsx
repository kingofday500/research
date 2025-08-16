import { ScreenerContext } from 'modules/Shared/Context/Screener2';
import useColumnSettings from 'modules/Shared/Hooks/Screener2/useColumnSettings';
import { DataTypeEnum } from 'modules/Shared/Models/Screener2';
import styles from 'public/styles/app/shared/screener/columns-setting.module.scss';
import { forwardRef, useContext } from 'react';
import { useTranslation } from 'react-i18next';
import { Checkbox, Input } from 'react-kod';
import SearchIcon from '../../Icons/SearchIcon';
interface IColumnSettingMenuProps {}
const ColumnSettingMenu = forwardRef<HTMLDivElement, IColumnSettingMenuProps>(
  (_, ref) => {
    const { t } = useTranslation();
    const { columnsInfo, defaultGroups } = useContext(ScreenerContext);
    const {
      searchText,
      selectedColumns,
      onSearch,
      handleCheckBox,
      firstLoadSelectedColumns,
    } = useColumnSettings();

    return (
      <div className={`${styles.columnsMenu} vertical-scroll-bar`} ref={ref} data-testid="setting-screener">
        <Input
          suffix={<SearchIcon size={16} />}
          onChange={onSearch}
          value={searchText}
          placeholder={t('search')}
          data-testid="input-setting"
        />
        <div>
          {!!firstLoadSelectedColumns?.length && (
            <ul data-testid="list-init-setting">
              {firstLoadSelectedColumns
                ?.filter(
                  (x) =>
                    !!x &&
                    x.type !== DataTypeEnum.None &&
                    x.type !== DataTypeEnum.BuyUrl &&
                    // !x.disabled &&
                    (searchText
                      ? ~x.title.indexOf(searchText)
                      : true)
                )
                .map((col) => (
                  <li key={col.id}>
                    <Checkbox
                      onChange={(e) => {
                        handleCheckBox(e, col.id as number);
                      }}
                      disabled={col.isDefault ?? false}
                      name={col.title}
                      checked={col.isDefault || selectedColumns?.includes(col.id)}
                      data-testid={`checkBox-col-${col.id}`}
                    >
                      {col.title} {col.unit}
                    </Checkbox>
                  </li>
                ))}
            </ul>
          )}
          {defaultGroups.map((c) => (
            <ul key={c.id} data-testid="list-category-setting">
              {columnsInfo
                .filter(
                  (x) =>
                    c.columnInfoIds.includes(x.id) &&
                    x.type !== DataTypeEnum.None &&
                    !firstLoadSelectedColumns.some((c) => c.id === x.id) &&
                    (searchText
                      ? ~x.title.indexOf(searchText)
                      : true)
                )
                .map((col) => (
                  <li key={col.id}>
                    <Checkbox
                      onChange={(e) => {
                        handleCheckBox(e, col.id as number);
                      }}
                      disabled={col.isDefault ?? false}
                      name={col.title}
                      data-testid={`checkBox-col-${col.id}`}
                      checked={col.isDefault || selectedColumns?.includes(col.id)}
                    >
                      {col.title} {col.unit}
                    </Checkbox>
                  </li>
                ))}
            </ul>
          ))}
        </div>
      </div>
    );
  }
);

export default ColumnSettingMenu;
