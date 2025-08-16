import config from 'config';
import { mergeClass } from 'helpers/utils/string';
import ChevronDownIcon from 'modules/Shared/Components/Icons/ChevronDownIcon';
import ChevronUpIcon from 'modules/Shared/Components/Icons/ChevronUpIcon';
import SharedContext from 'modules/Shared/Context';
import { ScreenerContext } from 'modules/Shared/Context/Screener2';
import styles from 'public/styles/app/shared/screener/agah-group-row.module.scss';
import { useContext, useMemo, useState } from 'react';
const GroupRowRenderer = (params: any) => {
  const { label, value } = params.data;
  const [isOpen, toggle] = useState(false);
  const { auth } = useContext(SharedContext);
  const { rowGroupCounts, gridApi } = useContext(ScreenerContext);
  const disabled = useMemo(() => value && !auth, [auth]);
  const handleToggle = async (e: any) => {
    e.stopPropagation();
    e.preventDefault();
    if (disabled) return;
    toggle((s) => !s);
    var filterIns = await gridApi?.current?.getColumnFilterInstance(
      config.fundscreenerColumns.forAgah
    );
    if (filterIns) {
      const model = filterIns.getModel();
      if (!model) {
        filterIns?.setModel({
          condition1: {
            type: 'equals',
            filter: (!value).toString(),
          },
          operator: 'OR',
          condition2: {
            type: 'equals',
            filter: 'none',
          },
        });
      } else if (!!model.conditions) {
        if (model.condition1.filter === (!value).toString()) {
          gridApi?.current?.destroyFilter(config.fundscreenerColumns.forAgah);
        } else {
          filterIns?.setModel({
            type: 'equals',
            filter: 'none',
          });
        }
      } else {
        filterIns?.setModel({
          condition1: {
            type: 'equals',
            filter: value.toString(),
          },
          operator: 'OR',
          condition2: {
            type: 'equals',
            filter: 'none',
          },
        });
      }
      gridApi?.current?.onFilterChanged();
    }
  };
  return (
    <div
      className={mergeClass(styles.agahGroupRow, [disabled, styles.disabled])}
    >
      <a
        role="button"
        aria-label={label}
        ref={(ref) => {
          if (!ref) return;
          ref.onclick = handleToggle;
        }}
      >
        <span>
          {label.replace(
            /\((\d+)\)/,
            `(${rowGroupCounts?.current?.[value] ?? 0})`
          )}
        </span>
        {!value &&
          (isOpen ? (
            <ChevronDownIcon size={15} />
          ) : (
            <ChevronUpIcon size={15} />
          ))}
      </a>
    </div>
  );
};
export default GroupRowRenderer;
