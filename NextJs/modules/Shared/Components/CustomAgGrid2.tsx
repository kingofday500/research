import { BodyScrollEvent } from 'ag-grid-community';
import { AgGridReact, AgGridReactProps } from 'ag-grid-react';
import styles from 'public/styles/app/shared/custom-aggrid2.module.scss';
import { CSSProperties, useCallback } from 'react';
import AuthOverlay from './AuthOverlay';
interface ICustomAgGrid2 extends AgGridReactProps {
  style?: CSSProperties;
  disableAuthOverlay?: boolean;
}
const CustomAgGrid2 = ({
  className,
  style,
  disableAuthOverlay,
  onBodyScroll,
  onFirstDataRendered,
  ...props
}: ICustomAgGrid2) => {
  const handleBodyScroll = useCallback((data: BodyScrollEvent) => {
    const $wrapper = document.querySelector('.ag-theme-alpine');
    const $header = document.querySelector('.ag-pinned-right-header');
    const $body = document.querySelector('.ag-pinned-right-cols-container');
    if (data.left > 2) {
      $wrapper?.classList.add('h-scrolled');
      $header?.classList.add('with-shadow');
      $body?.classList.add('with-shadow');
    } else {
      $wrapper?.classList.remove('h-scrolled');
      $header?.classList.remove('with-shadow');
      $body?.classList.remove('with-shadow');
    }
    onBodyScroll?.(data);
  }, []);
  return (
    <div className={`${styles.customAgGrid} ${className}`} style={style}>
      {/* {!disableAuthOverlay && <AuthOverlay styles={{ zIndex: 900,top:"50px" }} />} */}
      <AgGridReact
        className="ag-theme-alpine"
        maintainColumnOrder={false}
        defaultColDef={{
          width: 125,
          filter: true,
          resizable: true,
        }}
        noRowsOverlayComponent={() =>
          props.noRowsOverlayComponent ?? <span></span>
        }
        getRowHeight={() => 45}
        icons={{
          sortAscending:
            "<svg width='10' height='7' viewBox='0 0 10 7' fill='none' xmlns='http://www.w3.org/2000/svg'><path d='M1 6L5 2L9 6' stroke='var(--icon)' opacity='.75' stroke-width='2'/></svg>",
          sortDescending:
            "<svg width='10' height='7' viewBox='0 0 10 7' fill='none' xmlns='http://www.w3.org/2000/svg'><path d='M1 1L5 5L9 1' stroke='var(--icon)' opacity='.75' stroke-width='2'/></svg>",
        }}
        enableRtl={true}
        onBodyScroll={handleBodyScroll}
        overlayLoadingTemplate="<span></span>"
        {...props}
      />
    </div>
  );
};
export default CustomAgGrid2;
