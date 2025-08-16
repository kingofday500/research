export interface ILinkGroup {
  title: string;
  items: {
    title: string;
    url: string;
  }[];
}
export interface ISocialItem {
  name: string;
  url: string;
  icon: string;
}
export interface IPartnerItem {
  title: string;
  url: string;
  icon: string;
}
// export interface IIntroductions {
//   socialMedia: ILayoutItem;
//   addresses: ILayoutItem;
//   email: ILayoutItem;
// }
// export interface IFooter {
//   introductions: IIntroductions;
//   linksList: ILayoutItem[];
//   copyrights: ILayoutItem;
// }

// export enum EPartnerMedia {
//   'کدال' = 'codal',
//   'شرکت مدیریت فناوری بورس تهران (TSETMC)' = 'tsetmc',
//   'فرابورس ایران' = 'fara',
//   'بورس کالای ایران' = 'kala',
//   'کانون کارگزاران بورس و اوراق بهادار' = 'kanun',
//   'سمات' = 'samat',
//   'سازمان بورس و اوراق بهادار' = 'oraghBahadar',
//   'بورس اوراق بهادار تهران' = 'oraghBahadarTehran',
// }

export interface ILayoutData {
  companyInfo?: {
    email?: string;
    address?: string;
    location?: string;
    socials?: ISocialItem[];
  };
  links: ILinkGroup[];
  copyRigthText: string;
  partners: IPartnerItem[];
}
