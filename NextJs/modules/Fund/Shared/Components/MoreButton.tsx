import MoreVerticalIcon from 'modules/Shared/Components/Icons/MoreVerticalIcon';
import sharedContext from 'modules/Shared/Context';
import { useContext, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from 'react-kod';

const MoreButton = () => {
  const { t } = useTranslation();
  const { theme } = useContext(sharedContext);
  const [isMenuOpen, openMenu] = useState(false);
  const toggleMenu = () => {
    openMenu(!isMenuOpen);
  };
  return (
    <div id="more-button-top-info">
      <Button variant="link" onClick={toggleMenu} ariaLabel={t('more')}>
        <MoreVerticalIcon size={25} />
      </Button>
      {/* {isMenuOpen ? (
                <ul className="more-menu">
                    <li>
                        menu item
                    </li>
                </ul>
            ):null} */}
    </div>
  );
};

export default MoreButton;
