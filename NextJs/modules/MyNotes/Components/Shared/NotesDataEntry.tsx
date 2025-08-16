import { Notification } from 'iconsax-react';
import styles from 'public/styles/app/shared/notes-dataEntry.module.scss';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Checkbox, Switch } from 'react-kod';
type TypeProps = {
  value: string;
  handleGetDataEntry: (e: string) => void;
};

const NotesDataEntry = ({ value, handleGetDataEntry }: TypeProps) => {
  const [checked, setChecked] = useState(false);
  const { t } = useTranslation();
  const handleSwitch = (e: boolean) => {
    setChecked(e);
  };
  return (
    <div className={styles.note_dataEntry}>
      <textarea
        className={`${styles.text_area} horizontal-scroll-bar`}
        onChange={(e) => handleGetDataEntry(e.target.value)}
        value={value}
      />
      <div className={styles.note_reminder}>
        <div className={styles.reminder_header}>
          <div className={styles.reminder_header_label}>
            <Notification size={18} />
            <span>{t('noteReminder')}</span>
          </div>
          <Switch disabled onChange={handleSwitch} checked={checked} />
        </div>
        {checked && (
          <div className={styles.reminder_body}>
            <div className={styles.label_inputs}>{t('title')}</div>
            <div>
            </div>
            <div className={styles.type_reminder}>
              <div className={styles.label_inputs}>{t('howToSend')}</div>
              <div className={styles.checkBox_parent}>
                <span className={styles.checkBox_Wrapper}>
                  <Checkbox value={'0'} onChange={(v) => console.log(v)} />
                  <label>{t('email')}</label>
                </span>
                <span className={styles.checkBox_Wrapper}>
                  <Checkbox value={'0'} onChange={(v) => console.log(v)} />
                  <label>{t('sms')}</label>
                </span>
                <span className={styles.checkBox_Wrapper}>
                  <Checkbox value={'0'} onChange={(v) => console.log(v)} />
                  <label>{t('systemMessage')}</label>
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default NotesDataEntry;
