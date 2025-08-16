import config from 'config';
import Page from 'modules/Login/Components';
import CustomHead from 'modules/Shared/Components/CustomHead';
import type { ReactElement } from 'react';
export default function Login() {
  return (
    <div>
      <CustomHead
        title="صفحه ورود | آگاه ریسرچ"
        description="برای ثبت نام و ورود به سایت ریسرچ کارگزاری آگاه می توانید  وارد صفحه شود"
        canonicalUrl={`${config.outerNextServerUrl}/login`}
      />
      <Page />
    </div>
  );
}

Login.getLayout = function getLayout(page: ReactElement) {
  return <div className="no-layout">{page}</div>;
};
