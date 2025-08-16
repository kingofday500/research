const ResultBadge = ({
  searchText,
  searchedData,
  loading,
}: {
  searchText: string;
  searchedData: any;
  loading: boolean;
}) => {
  return searchedData &&
    searchText.length &&
    !loading ? (
    <span className="search-badge">{searchedData.length}</span>
  ) : null;
};
export default ResultBadge;
