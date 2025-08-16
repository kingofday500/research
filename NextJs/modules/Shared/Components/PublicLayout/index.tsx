import isFeatureConfirmed, { featuresEnum } from 'config/isFeatureConfirmed';
import sharedContext from 'modules/Shared/Context';
import dynamic from 'next/dynamic';
import { useContext } from 'react';
import ConsentGTagBanner from './ConsentGTagBanner';
import Footer from './Footer';
import FooterMenu from './FooterMenu';
import Header from './Header';

const ReleaseNoteModal = dynamic(
  () => import('modules/ReleaseNote/Components/ReleaseNoteModal')
);

interface Props {
  children?: React.ReactNode;
}
const PublicLayout = (props: Props) => {
  const { lastReleaseNote } = useContext(sharedContext);
  return (
    <>
      <Header />
      {props.children}
      <div className="only-desktop">
        <Footer />
      </div>
      <div className="only-mobile">
        <FooterMenu />
      </div>
      {lastReleaseNote && <ReleaseNoteModal />}
      {isFeatureConfirmed(featuresEnum.gtag_manager) && <ConsentGTagBanner />}
    </>
  );
};
export default PublicLayout;
