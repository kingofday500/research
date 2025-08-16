import { ColDef } from 'ag-grid-community';
const BotRecords = ({
  columns,
  records,
  recordIdProp,
}: {
  columns: ColDef[];
  records: any[];
  recordIdProp: string;
}) => {
  return (
    <div
      id="screener"
      className="ag-theme-alpine"
      style={{ maxWidth: '100%', overflow: 'auto' }}
    >
      <table>
        <thead>
          <tr>
            {columns.map((c) => (
              <th
                key={c.headerComponentParams.id}
                className="custom-header"
                data-col-name={c.field}
              >
                {c.headerName}
              </th>
            ))}
          </tr>
        </thead>
        <tbody id="records">
          {records
            .filter((r) => !!r[recordIdProp])
            .reduce(
              (acc, r) =>
                acc.some((a: any) => a[recordIdProp] === r[recordIdProp])
                  ? acc
                  : [...acc, r],
              []
            )
            .map((r: any, idx: number) => (
              <tr key={idx} className="ag-row">
                {columns.map((c) => (
                  <td
                    key={`${c.headerComponentParams.id}-${r[recordIdProp]}`}
                    className="custom-cell"
                  >
                    <c.cellRenderer data={r} value={r[c.field!]} colDef={c} />
                  </td>
                ))}
              </tr>
            ))}
        </tbody>
      </table>
    </div>
  );
};
export default BotRecords;
