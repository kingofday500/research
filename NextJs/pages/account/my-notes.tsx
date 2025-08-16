import CustomHead from 'modules/Shared/Components/CustomHead';
import Page from '../../modules/MyNotes/Components';
import HeaderWithBack from 'modules/Shared/Components/HeaderWithBack.mobile';
import { useTranslation } from 'react-i18next';

const MyNotes = () => {
  const { t } = useTranslation();
  return (
    <>
      <CustomHead
        title="یادداشت های من | آگاه ریسرچ "
        description="صفحه یادداشت های انتشار برای مشاهده یادداشت های برداشته شده توسط هر کاربر در سامانه آگاه ریسرچ "
        canonicalUrl="https://research.agah.com/account/my-notes"
      />
      <HeaderWithBack title={t('myNotes')} />
      <Page />
    </>
  );
};

export default MyNotes;
// export const getServerSideProps: GetServerSideProps = async (context) => {
//   return await SSRRequestHandler(context.res, {
//     cache: {
//       maxAge: 240,
//       revalidate: 300,
//     },
//     origin: navigateTo.myNotes,
//     callback: async () =>
//       await ssoAxios.get<Response<{ total: number; data: ListNote[] }>>(
//         addreses.note,
//         {
//           headers: {
//             Cookie: context.req.headers.cookie,
//           },
//         }
//       ),
//   });
// };
