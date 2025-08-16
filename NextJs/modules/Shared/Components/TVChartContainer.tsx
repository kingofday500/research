import colors from 'config/colors';
import sharedContext from 'modules/Shared/Context';
import { useRouter } from 'next/router';
import {
  AvailableSaveloadVersions,
  ChartingLibraryFeatureset,
  ChartingLibraryWidgetOptions,
  IChartingLibraryWidget,
  IDropdownApi,
  LanguageCode,
  TimeFrameItem,
  version,
  widget,
} from 'public/static/charting_library';
import { ResolutionString } from 'public/static/charting_library/datafeed-api';
import { useCallback, useContext, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import pkg from '../../../package.json';
import useTVTranslator from '../Hooks/useTVTranslator';
import config from 'config';
interface TVChartContainerProps {
  symbol?: string;
  interval?: ResolutionString;
  datafeedUrl?: string;
  chartsStorageUrl?: string;
  fullscreen?: false;
  autosize?: true;
  className?: string;
  locale?: LanguageCode;
  disabledFeatures?: ChartingLibraryFeatureset[];
  enabledFeatures?: ChartingLibraryFeatureset[];
  storageUrl?: string;
  clientId?: string;
  userId?: string;
  adjustment?: boolean;
  addSymbolToQS?: boolean;
  onReady?: (widget: IChartingLibraryWidget) => void;
  onHeaderReady?: (widget: IChartingLibraryWidget) => void;
}
const TVChartContainer = ({
  className,
  symbol = 'AAPL',
  interval = 'D' as ResolutionString,
  datafeedUrl,
  storageUrl = 'https://saveload.tradingview.com',
  clientId = 'tradingview.com',
  userId = 'researc_user',
  enabledFeatures,
  disabledFeatures,
  fullscreen = false,
  autosize = true,
  locale = 'fa',
  adjustment = true,
  addSymbolToQS = true,
  onReady,
  onHeaderReady,
}: TVChartContainerProps) => {
  const { t } = useTranslation();
  const router = useRouter();
  const { theme, auth, setAuthModalInfo } = useContext(sharedContext);
  const themeRef = useRef(theme);
  const ref = useRef<HTMLDivElement>(null);
  const timer = useRef<NodeJS.Timeout>();
  const ddRef = useRef<IDropdownApi>();
  const adjustmentDisabled = useRef<boolean>(false);
  const widgetRef = useRef<IChartingLibraryWidget | null>(null);
  const currentIntervalRef = useRef(interval);
  const loaded = useRef(false);
  const translator = useTVTranslator();
  const handleSelectAdjustment = (key: '0' | '1' | '2', title: string) => {
    if (!auth) {
      setAuthModalInfo({
        isOpen: true,
      });
      return;
    }
    setSymbol(key);
    adjustmentDisabled.current = true;
    ddRef.current?.applyOptions({
      title,
    });
  };
  const setSymbol = useCallback((id: string) => {
    try {
      const symbolInfo = widgetRef.current?.activeChart().symbolExt();
      if (symbolInfo) {
        let s = symbolInfo['pro_name' as keyof typeof symbolInfo].split('-')[0];
        widgetRef.current?.activeChart().setSymbol(s + '-' + id);
      }
    } catch (e) {
      timer.current = setTimeout(function () {
        clearTimeout(timer.current);
        setSymbol(id);
      }, 100);
    }
  }, []);
  useEffect(() => {
    console.log(version());
    const baseUrl = window.location.origin;
    //return;
    const widgetOptions: ChartingLibraryWidgetOptions = {
      symbol: symbol,
      datafeed: new (window as any).Datafeeds.UDFCompatibleDatafeed(
        datafeedUrl??(`${baseUrl}${config.backendApiAddressPrefix}/tradingview`)
      ),
      interval: interval as ChartingLibraryWidgetOptions['interval'],
      container: ref.current ?? '',
      library_path: '/static/charting_library/',
      theme: theme === 'dark' ? 'Dark' : 'Light',
      locale: locale,
      disabled_features: disabledFeatures,
      enabled_features: enabledFeatures, //['study_templates'],
      charts_storage_url: storageUrl,
      charts_storage_api_version: '1.1' as AvailableSaveloadVersions,
      client_id: clientId,
      user_id: userId,
      fullscreen: fullscreen,
      autosize: autosize,
      studies_overrides: {},
      custom_css_url: `/styles/custom-tv.css?version=${pkg.version}`,
      overrides: {
        'paneProperties.background': colors[theme].bg,
      },
    };
    const timeFromatter = new Intl.DateTimeFormat('fa-IR', {
      hour: 'numeric',
      minute: 'numeric',
    });
    const dateFromatter = (options?: Intl.DateTimeFormatOptions) =>
      new Intl.DateTimeFormat('fa-IR', options);
    const tvWidget = new widget({
      ...widgetOptions,
      custom_formatters: {
        timeFormatter: {
          formatLocal: (date) => {
            return timeFromatter.format(date);
          },
          format: (date) => {
            return timeFromatter.format(date);
          },
        },
        dateFormatter: {
          formatLocal: (date) => {
            return dateFromatter(
              ['D', 'W', 'M'].some((i) =>
                currentIntervalRef.current.includes(i)
              )
                ? {
                    year: 'numeric',
                    month: 'numeric',
                  }
                : undefined
            ).format(date);
          },
          format: (date) => {
            return dateFromatter(
              ['D', 'W', 'M'].some((i) =>
                currentIntervalRef.current.includes(i)
              )
                ? {
                    year: 'numeric',
                    month: 'numeric',
                  }
                : undefined
            ).format(date);
          },
        },
        tickMarkFormatter: (date, tickMarkType) => {
          return new Intl.DateTimeFormat('fa-IR', {
            year: 'numeric',
            month: 'numeric',
          }).format(date);
        },
      },
      custom_translate_function: translator,
      time_frames: [
        {
          text: '5y',
          resolution: '1W',
          description: `5 ${t('year')}`,
          title: `5 ${t('year')}`,
        },
        {
          text: '1y',
          resolution: '1D',
          description: `1 ${t('year')}`,
          title: `1 ${t('year')}`,
        },
        {
          text: '3m',
          resolution: '60',
          description: `3 ${t('month')}`,
          title: `3 ${t('month')}`,
        },
        {
          text: '1m',
          resolution: '30',
          description: `1 ${t('month')}`,
          title: `1 ${t('month')}`,
        },
        {
          text: '5d',
          resolution: '5',
          description: `5 ${t('day')}`,
          title: `5 ${t('day')}`,
        },
        {
          text: '1d',
          resolution: '5',
          description: `1 ${t('day')}`,
          title: `1 ${t('day')}`,
        },
      ] as TimeFrameItem[],
    });
    widgetRef.current = tvWidget;
    tvWidget.onChartReady(() => {
      onReady?.(tvWidget);
      tvWidget.headerReady().then(() => {
        loaded.current = true;
        if (adjustment)
          tvWidget
            .createDropdown({
              title: t('withoutAjustment'),
              items: [
                {
                  title: t('withoutAjustment'),
                  onSelect() {
                    handleSelectAdjustment('0', t('withoutAjustment'));
                  },
                },
                {
                  title: t('capitalIncrease'),
                  onSelect() {
                    handleSelectAdjustment('1', t('capitalIncrease'));
                  },
                },
                {
                  title: t('capitalIncreaseAndCashProfit'),
                  onSelect() {
                    handleSelectAdjustment(
                      '2',
                      t('capitalIncreaseAndCashProfit')
                    );
                  },
                },
              ],
              icon: `<span style="display:inline-block;padding-top:10px;padding-left:5px;padding-right:5px;"><svg width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M0.5 0.75L5 5.25L9.5 0.75" stroke="#787B86" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    </span>`,
              align: 'right',
            })
            .then((dd) => {
              ddRef.current = dd;
            });
        onHeaderReady?.(tvWidget);
      });
      tvWidget
        .chart()
        .onSymbolChanged()
        .subscribe(null, () => {
          if (adjustmentDisabled.current) {
            adjustmentDisabled.current = false;
          } else {
            ddRef.current?.applyOptions({
              title: t('withoutAjustment'),
            });
          }
          if (addSymbolToQS) {
            router.replace(
              {
                query: {
                  ...router.query,
                  symbol: tvWidget.activeChart().symbol(),
                },
              },
              undefined,
              { shallow: true }
            );
          }
          //log("symbol changed  is", tvWidget.activeChart().symbolExt());
        });
      tvWidget
        .activeChart()
        .onIntervalChanged()
        .subscribe(null, (newInterval: ResolutionString) => {
          currentIntervalRef.current = newInterval;
        });
      tvWidget.applyOverrides({
        'paneProperties.background': colors[theme].bg,
      });
    });
  }, []);
  useEffect(() => {
    //console.log(widgetRef.current?.getTheme())
    if (themeRef.current !== theme) window.location.reload();
  }, [theme]);
  return <div ref={ref} className={className} />;
};
export default TVChartContainer;
