import { Row } from 'react-kod';
import FurtherInfoDetails from './FurtherInfoDetails';
import ScaleSection from './ScaleSection';

const FurtherInfo = () => {
  return (
    <Row gutter={[20, 20]} id="further-info">
      <ScaleSection />
      <FurtherInfoDetails />
    </Row>
  );
};
export default FurtherInfo;
