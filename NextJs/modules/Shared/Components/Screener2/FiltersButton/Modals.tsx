import { ScreenerContext } from 'modules/Shared/Context/Screener2';
import dynamic from 'next/dynamic';
import { useContext, useState } from 'react';
const FiltersModal = dynamic(() => import('./FiltersModal'), { ssr: false });
const SaveFiltersModal = dynamic(() => import('./SaveFiltersModal'), {
  ssr: false,
});
interface IModalsProps {
  filtersModalIsOpen: boolean;
  saveFiltersModalIsOpen: boolean;
  toggleFiltersModal: (isOpen: boolean) => void;
  toggleSaveFiltersModal: (isOpen: boolean) => void;
}
const Modals = (props: IModalsProps) => {
  const { filters: confirmedFilters, userStrategiesApiAddress } =
    useContext(ScreenerContext);
  const [filters, setFilters] = useState(confirmedFilters);
  return (
    <>
      {props.filtersModalIsOpen && (
        <FiltersModal
          filters={filters}
          setFilters={setFilters}
          back={() => props.toggleFiltersModal(false)}
          openSaveFiltersModal={() => props.toggleSaveFiltersModal(true)}
        />
      )}
      {props.saveFiltersModalIsOpen && userStrategiesApiAddress && (
        <SaveFiltersModal
          open={true}
          saveUrl={userStrategiesApiAddress}
          onClose={() => props.toggleSaveFiltersModal(false)}
          filters={filters}
        />
      )}
    </>
  );
};
export default Modals;
