import CustomImage from 'modules/Shared/Components/CustomImage';
import { descriptionConstant } from '../Constant';

const EmptyNotes = () => {
  return (
    <div className="center column empty-notes">
      <CustomImage
        src="/img/empty.png"
        width={164}
        height={160}
        alt="empty-notes"
      />
      <span>{descriptionConstant.noNotes}</span>
    </div>
  );
};

export default EmptyNotes;
