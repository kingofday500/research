import { IHeaderParams } from "ag-grid-community";
import ChevronDownIcon from "modules/Shared/Components/Icons/ChevronDownIcon";
import ChevronUpIcon from "modules/Shared/Components/Icons/ChevronUpIcon";
import InfoIcon from "modules/Shared/Components/Icons/InfoIcon";
import styles from "public/styles/app/market-info/header-byInfo.module.scss";
import { useEffect, useState } from "react";
import { Tooltip } from "react-kod";

const HeaderByInfo = (props: IHeaderParams) => {
  const {
    displayName,
    enableSorting,
    enableMenu,
    setSort,
    showColumnMenu,
    column,
  } = props;

  const [sort, setSortState] = useState<'asc' | 'desc' | null>(null);
  const tooltipText = (props as any).tooltipText;

  const onSortChanged = () => {
    if (column.isSortAscending()) {
      setSortState('asc');
    } else if (column.isSortDescending()) {
      setSortState('desc');
    } else {
      setSortState(null);
    }
  };

  const handleSort = () => {
    if (!enableSorting) return;
    
    // Cycle through sorting states: desc → asc → none
    switch (sort) {
      case 'desc':
        setSort('asc');
        break;
      case 'asc':
        setSort(null);
        break;
      default:
        setSort('desc');
        break;
    }
  };

  useEffect(() => {
    if (!enableSorting) return;
    
    // Listen to sort changes from the column
    column.addEventListener('sortChanged', onSortChanged);
    onSortChanged(); // Set initial sort state
    
    return () => {
      column.removeEventListener('sortChanged', onSortChanged);
    };
  }, [column, enableSorting]);

  return (
    <div className={styles.wrapper}>
      {/* Clickable title for sorting */}
      <span
        onClick={handleSort}
        style={{ 
          cursor: enableSorting ? "pointer" : "default",
          display: "flex",
          alignItems: "center",
          gap: "4px"
        }}
        title={tooltipText}
      >
        {displayName}
        
        {/* Sort indicator */}
        {enableSorting && sort && (
          <span className={styles.sortIcon}>
            {sort === 'asc' ? (
              <ChevronUpIcon size={12} />
            ) : (
              <ChevronDownIcon size={12} />
            )}
          </span>
        )}
      </span>

      {/* Tooltip icon */}
      {tooltipText && (
        <Tooltip title={tooltipText}>
          <InfoIcon
            size={16}
            style={{ 
              fontSize: 14, 
              marginLeft: 8,
              color: 'var(--text)',
              opacity: 0.7,
              cursor: 'help'
            }}
          />
        </Tooltip>
      )}

      {/* Optional menu button */}
      {enableMenu && (
        <span
          style={{ marginLeft: "auto", cursor: "pointer" }}
          onClick={(e) => showColumnMenu(e.currentTarget)}
        >
          ☰
        </span>
      )}
    </div>
  );
};

export default HeaderByInfo;
