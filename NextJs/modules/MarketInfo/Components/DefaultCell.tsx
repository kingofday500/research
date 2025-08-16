const DefaultCell = (params: { value: string }) => {
  return <span title={params.value}>{params.value}</span>;
};
export default DefaultCell;
