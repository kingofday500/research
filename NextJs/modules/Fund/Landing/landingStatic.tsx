import MiniDonutChart from 'modules/Shared/Components/Charts/MiniDonutChart';
import CustomImage from 'modules/Shared/Components/CustomImage';
import styles from 'public/styles/app/fund/landing/index.module.scss';
import ColumnMiniChart from './Components/Compare/ColumnMiniChart';
import InvestmentFunds from './Components/Compare/InvestmentFunds';
import ProfitMiniChart from './Components/Compare/ProfitMiniChart';
import ReturnsMiniChart from './Components/Compare/ReturnsMiniChart';

export const landingStatic = {
  introduction: {
    subTitle: 'صـفـر تـا صـــد',
    title: 'تصمیم‌یار انتخاب صنــدوق‌هــای\n ســـرمایه‌گـــذاری',
    imgSrc: '/img/fund/landing/charts.svg',
    titleLinkBeginner: 'اطلاعات کافی برای انتخاب صندوق‌های سرمایه‌گذاری ندارم',
    href: 'https://research.agah.com/fund/beginner',
  },
  introductionScreener: {
    title: 'دیده بان\n (غربالگر) \n صــنــدوق‌هــا',
    titleLinkScreener: 'دیده بان صندوق‌ها',
    href: 'https://research.agah.com/fund/screener',
    items: [
      {
        title: 'داده و اطلاعات دقیق',
        description:
          'ارائه دقیق‌ترین و قابل اتکاترین داده‌ها و اطلاعات صندوق‌ها در بین محصولات بازار سرمایه از طریق بررسی و پایش مستمر آنها توسط کارشناسان حرفه‌ای و مجرب آگاه.',
        img: {
          src: '/img/fund/landing/chartDevice.png',
          width: 153,
          height: 100,
        },
      },
      {
        title: 'محاسبه بازدهی مرکب',
        description:
          'ارائه بازدهی مرکب برای اولین بار در ایران؛ جهت مقایسه بازده قابل اتکا بین صندوق‌ها به منظور جلوگیری از خطای ناشی از مقایسه براساس بازده ساده.',
        img: {
          src: '/img/fund/landing/calculate.png',
          width: 94,
          height: 100,
        },
      },
      {
        title: 'شخصی‌سازی و ذخیره فیلترها',
        description:
          'امکان فیلترگذاری در دیده بان صندوق از ساده تا پیشرفته برحسب نیاز و همچنین امکان ذخیره فیلترها در قالب دسته فیلترها یا فیلترهای شخصی.',
        img: {
          src: '/img/fund/landing/noteList.png',
          width: 118,
          height: 100,
        },
      },
    ],
  },
  strategy: {
    subTitle: 'معرفی صندوق‌های سرمایه‌گذاری با استفاده از',
    title: 'استراتژی‌های پرکاربرد',
    imgSrc: '/img/fund/landing/chartCompare.svg',
  },
  informationBanner: [
    {
      title: '300+ صندوق',
      subTitle: 'پوشش صندوق‌های فعال در بازار سرمایه',
      icon: 'archive',
    },
    {
      title: 'یادداشت و هشدار',
      subTitle: 'قابلیت تنظیم برای هر صندوق',
      icon: 'notification',
    },
    {
      title: 'معامله صندوق‌ها',
      subTitle: 'امکان معامله مستقیم صندوق‌های ETF',
      icon: 'trade',
    },
  ],
  Compare: {
    title: 'مقایسه\n صــنــدوق‌هــا',
    titleBtnCompare: 'مقایسه',
    href: null,
    items: [
      {
        label: 'عملکرد صندوق',
        fontSize: '.875rem',
        zIndex: 1,
        isTransparent: false,
        top: 480,
        hoveredTop: 469,
        left: 614,
        hoveredLeft: 630,
        render: () => (
          <CustomImage
            src="/img/fund/landing/operation.png"
            alt="عملکرد صندوق"
            width={146.63}
            height={73.03}
          />
        ),
      },
      {
        label: 'حباب',
        fontSize: '1.0882rem',
        zIndex: 0,
        isTransparent: false,
        top: 477,
        hoveredTop: 490,
        left: 359,
        hoveredLeft: 355,
        render: () => <ColumnMiniChart />,
      },
      {
        label: 'صندوق‌های سرمایه‌گذاری',
        fontSize: '.875rem',
        zIndex: 0,
        isTransparent: false,
        top: 190,
        hoveredTop: 220,
        left: 653,
        hoveredLeft: 640,
        render: () => <InvestmentFunds />,
      },
      {
        label: 'پورتفو',
        fontSize: '1rem',
        zIndex: 0,
        isTransparent: true,
        top: 480,
        hoveredTop: 527,
        left: 280,
        hoveredLeft: 222,
        render: () => (
          <span className={`${styles.arrow_container} ${styles.portfo}`}>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="39"
              height="35"
              viewBox="0 0 39 35"
              fill="none"
            >
              <path
                d="M37.6715 32.3067C38.2047 32.4504 38.5205 32.9992 38.3767 33.5325C38.233 34.0657 37.6842 34.3815 37.1509 34.2377L37.6715 32.3067ZM5.01341 1.05368C5.29734 0.579965 5.91153 0.426124 6.38524 0.710056L14.1048 5.33702C14.5785 5.62095 14.7323 6.23514 14.4484 6.70886C14.1645 7.18256 13.5503 7.33641 13.0766 7.05247L6.21475 2.93962L2.10189 9.80142C1.81796 10.2751 1.20377 10.429 0.730059 10.145C0.256352 9.86111 0.102506 9.24692 0.386441 8.77321L5.01341 1.05368ZM37.1509 34.2377C27.1928 31.5532 20.3149 28.4008 15.3244 23.3715C10.3315 18.3398 7.33831 11.5409 4.9011 1.81076L6.84116 1.32481C9.24536 10.9231 12.1256 17.3084 16.7441 21.9628C21.365 26.6196 27.8364 29.6553 37.6715 32.3067L37.1509 34.2377Z"
                fill="#143366"
              />
            </svg>
          </span>
        ),
      },
      {
        label: 'ترکیب دارایی',
        fontSize: '.75rem',
        zIndex: 0,
        isTransparent: false,
        top: 293,
        hoveredTop: 328,
        left: 158,
        hoveredLeft: 100,
        render: () => (
          <MiniDonutChart
            data={[8, 40, 25, 27]}
            id="asset-mini-chart"
            height={90}
            width={90}
            labelXPosition={-9}
            labelYPosition={0}
          />
        ),
      },
      {
        label: 'روند بازدهی',
        fontSize: '.875rem',
        zIndex: 0,
        isTransparent: false,
        top: 243,
        hoveredTop: 0,
        left: 320,
        hoveredLeft: 260,
        noSidePadding: true,
        render: () => <ReturnsMiniChart />,
      },
      {
        label: 'تقسیم سود',
        fontSize: '.75rem',
        zIndex: 0,
        isTransparent: false,
        top: 117,
        hoveredTop: 80,
        left: 228,
        hoveredLeft: 100,
        render: () => <ProfitMiniChart />,
      },
      {
        label: '',
        fontSize: '',
        zIndex: 1,
        isTransparent: false,
        top: 55,
        hoveredTop: 46,
        left: 378,
        hoveredLeft: 600,
        render: () => (
          <CustomImage
            src="/img/compare.webp"
            alt="مقایسه صندوق"
            width={218.97}
            height={123.17}
          />
        ),
      },
      {
        label: 'مقایسه',
        fontSize: '1rem',
        zIndex: 0,
        isTransparent: true,
        top: 95,
        hoveredTop: 99,
        left: 686,
        hoveredLeft: 900,
        render: () => (
          <span className={`${styles.arrow_container} ${styles.compare}`}>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="46"
              height="24"
              viewBox="0 0 46 24"
              fill="none"
            >
              <path
                d="M43.3104 0.797005C43.6788 0.385513 44.311 0.350551 44.7224 0.718916C45.1339 1.08728 45.1689 1.71948 44.8005 2.13097L43.3104 0.797005ZM0.703498 15.8951C0.408259 15.4284 0.547299 14.8107 1.01404 14.5154L8.62015 9.70427C9.08689 9.40903 9.7046 9.54807 9.99984 10.0148C10.2951 10.4816 10.156 11.0993 9.68929 11.3945L2.92831 15.6711L7.2049 22.4321C7.50013 22.8988 7.3611 23.5165 6.89435 23.8118C6.4276 24.107 5.80989 23.968 5.51465 23.5012L0.703498 15.8951ZM44.8005 2.13097C37.9215 9.81535 32.0111 14.5386 25.2739 16.7317C18.5334 18.9258 11.1149 18.5388 1.32903 16.3361L1.76821 14.385C11.4215 16.5578 18.4199 16.8594 24.6548 14.8299C30.893 12.7992 36.5164 8.38647 43.3104 0.797005L44.8005 2.13097Z"
                fill="#143366"
              />
            </svg>
          </span>
        ),
      },
      // {
      //     "label": "ترکیب دارایی",
      //     "img": {
      //         "src": "/img/fund/landing/bag.png",
      //         "width": 51.5,
      //         "height": 50
      //     }
      // },
      // {
      //     "label": "حباب قیمت",
      //     "img": {
      //         "src": "/img/fund/landing/priceBubble.png",
      //         "width": 55.5,
      //         "height": 60
      //     }
      // },
      // {
      //     "label": "صنایع برتر",
      //     "img": {
      //         "src": "/img/fund/landing/gear.png",
      //         "width": 60,
      //         "height": 60
      //     }
      // },
      // {
      //     "label": "تقسیم سود",
      //     "img": {
      //         "src": "/img/fund/landing/dollarCoins.png",
      //         "width": 39,
      //         "height": 60
      //     }
      // },
      // {
      //     "label": "ضریب اهرم",
      //     "img": {
      //         "src": "/img/fund/landing/leverageFactor.png",
      //         "width": 50.8,
      //         "height": 60
      //     }
      // },
      // {
      //     "label": "بازدهی",
      //     "img": {
      //         "src": "/img/fund/landing/rocket.png",
      //         "width": 64,
      //         "height": 60
      //     }
      // },
      // {
      //     "label": "ترکیب پرتفو",
      //     "img": {
      //         "src": "/img/fund/landing/pieChart.png",
      //         "width": 68.2,
      //         "height": 50
      //     }
      // }
    ],
  },
  Overview: {
    title: 'نمای\n صــنــدوق‌هــا ',
    titleBtnOverview: 'نمای صندوق',
  },
  bestFunds: [
    {
      label: 'بهترین صندوق‌های طلا',
      imgSrc: '/img/fund/best/gold/fund-gold.png',
      enumHref: 0,
    },
    {
      label: 'بهترین صندوق‌های با درآمد ثابت',
      imgSrc: '/img/fund/best/fixed-income/fund-fixed-income.png',
      enumHref: 1,
    },
  ],
};
