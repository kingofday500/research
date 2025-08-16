import { ScreenerContext } from 'modules/Shared/Context/Screener';
import useColumnSettings from 'modules/Shared/Hooks/Screener/useColumnSettings';
import { DataTypeEnum } from 'modules/Shared/Models/Screener';
import styles from 'public/styles/app/shared/screener/columns-setting.module.scss';
import { forwardRef, useContext } from 'react';
import { useTranslation } from 'react-i18next';
import { Checkbox, Input } from 'react-kod';
import SearchIcon from '../../Icons/SearchIcon';
interface IColumnSettingMenuProps {}
const ColumnSettingMenu = forwardRef<HTMLDivElement, IColumnSettingMenuProps>(
  (_, ref) => {
    const { t } = useTranslation();
    const { categories, columns } = useContext(ScreenerContext);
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
                    x.dataType !== DataTypeEnum.None &&
                    x.dataType !== DataTypeEnum.BuyUrl &&
                    // !x.disabled &&
                    (searchText
                      ? ~`${x.title} ${x.subTitle}`.indexOf(searchText)
                      : true)
                )
                .map((col) => (
                  <li key={col.id}>
                    <Checkbox
                      onChange={(e) => {
                        handleCheckBox(e, col.id as number);
                      }}
                      disabled={col.isFixed ?? false}
                      name={col.name}
                      checked={col.isFixed || selectedColumns?.includes(col.id)}
                      data-testid={`checkBox-col-${col.id}`}
                    >
                      {col.title} {col.unit}
                    </Checkbox>
                  </li>
                ))}
            </ul>
          )}
          {categories.map((c) => (
            <ul key={c.id} data-testid="list-category-setting">
              {columns
                .filter(
                  (x) =>
                    x.categoryId === c.id &&
                    x.dataType !== DataTypeEnum.None &&
                    !firstLoadSelectedColumns
                      ?.map((c) => c.id)
                      .includes(x.id) &&
                    (searchText
                      ? ~`${x.title} ${x.subTitle}`.indexOf(searchText)
                      : true)
                )
                .map((col) => (
                  <li key={col.id}>
                    <Checkbox
                      onChange={(e) => {
                        handleCheckBox(e, col.id as number);
                      }}
                      disabled={col.isFixed ?? false}
                      name={col.name}
                      data-testid={`checkBox-col-${col.id}`}
                      checked={col.isFixed || selectedColumns?.includes(col.id)}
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
