import { Spinner } from 'react-kod';
import styles from 'public/styles/app/login.module.scss';
const SsoLogin = () => {
  return (
    <div className={styles.login}>
      <Spinner size={'large'} type="circle" />
    </div>
  );
};

export default SsoLogin;
