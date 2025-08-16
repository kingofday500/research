import sharedContext from 'modules/Shared/Context';
import dynamic from 'next/dynamic';
import { useContext } from 'react';
import Responsive from './Responsive';
const SearchModal = dynamic(() => import('./SearchModal'), {
  ssr: false,
});
const Header = () => {
  const { isSearchModalOpen, toggleSearchModal } = useContext(sharedContext);
  return (
    <>
      <Responsive />
      {isSearchModalOpen ? (
        <SearchModal open={true} onClose={() => toggleSearchModal(false)} />
      ) : null}
    </>
  );
};
export default Header;
