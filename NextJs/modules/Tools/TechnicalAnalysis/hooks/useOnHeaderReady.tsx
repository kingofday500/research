import addreses from 'config/api/addresses';
import colors from 'config/colors';
import storageKeys from 'config/storageKeys';
import copyToClipboard from 'helpers/utils/copyToClipboard';
import { deleteData, getData, storeData } from 'helpers/utils/localStorage';
import {
  default as context,
  default as sharedContext,
} from 'modules/Shared/Context';
import useApi from 'modules/Shared/Hooks/useApi';
import { useRouter } from 'next/router';
import {
  IChartingLibraryWidget,
  IDropdownApi,
} from 'public/static/charting_library/charting_library';
import {
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { useTranslation } from 'react-i18next';
import { useToast } from 'react-kod';
import { TTradingViewContent } from '../model';
import config from 'config';
const useOnHeaderReady = () => {
  const ctx = useContext(context);
  const loggedIn = useRef(!!ctx.auth);
  const router = useRouter();
  const initialIsin = useMemo(
    () => (router.query.symbol as string | undefined) ?? config.defaultSymbol,
    []
  );
  const [symbol, setSeymbol] = useState(initialIsin);
  const ts = useRef<NodeJS.Timeout>();
  const { t } = useTranslation();
  const shareBtnRef = useRef<HTMLElement>();
  const saveBtnRef = useRef<HTMLElement>();
  const ddRef = useRef<IDropdownApi>();
  const currentContent = useRef<TTradingViewContent | null>(null);
  const isFirstLoad = useRef<boolean>(true);
  const contents = useRef<TTradingViewContent[]>([]);
  const [saveModalIsOpen, toggleSaveModal] = useState(false);
  const [contentToDelete, setContentToDelete] =
    useState<TTradingViewContent | null>(null);
  const tvWidget = useRef<IChartingLibraryWidget>();
  const currentSymbol = useRef<string>(initialIsin);
  const { theme } = useContext(sharedContext);
  const { setAuthModalInfo } = useContext(sharedContext);
  const toast = useToast();
  const [save, saving] = useApi({
    onSuccess: (contentId, params) => {
      afterAdd({
        contentId: contentId as number,
        name: params?.name,
        content: params.content,
      });
    },
    isSso: true,
  });
  const [update, updating] = useApi({
    isSso: true,
  });
  const reset = useCallback(() => {
    currentContent.current = null;
    tvWidget.current?.activeChart().removeAllShapes();
    tvWidget.current?.activeChart().removeAllStudies();
    ddRef.current?.applyOptions({
      title: '',
      items: [newAnalysisOption],
    });
  }, []);
  const handleSymbolChange = useCallback(
    function () {
      if (isFirstLoad.current && ctx.auth) {
        isFirstLoad.current = false;
        return;
      }
      const newSymbol = tvWidget.current?.activeChart().symbol() ?? initialIsin;
      console.log(
        `Symbol changed from: ${currentSymbol.current} to ${newSymbol}`
      );
      setSeymbol(newSymbol);
      if (newSymbol === currentSymbol.current) {
        return;
      } else {
        currentSymbol.current = newSymbol;
        reset();
      }
    },
    [ctx.auth]
  );
  const [load, loading, savedData] = useApi<TTradingViewContent[]>({
    isSso: true,
  });
  const [share, sharing] = useApi<string>({
    isSso: true,
    onSuccess: (id) => {
      if (shareBtnRef.current)
        shareBtnRef.current.style.color = colors[theme].text;
      const url = `${window.location.href.split('?')[0]}?contentId=${id}`;
      copyToClipboard(url);
      toast.success({
        title: t('sharedLinkCopiedToClipboard'),
      });
    },
    onFailed: () => {
      if (shareBtnRef.current)
        shareBtnRef.current.style.color = colors[theme].text;
    },
  });

  const newAnalysisOption = useMemo(
    () => ({
      title: t('newAnalysis'),
      onSelect: () => {
        if (!loggedIn.current) {
          tvWidget.current?.save(function (data) {
            storeData(storageKeys.newTradingAnalysis, data);
          });
          setAuthModalInfo({
            isOpen: true,
          });
          return;
        }
        if (updating) return;
        toggleSaveModal(true);
      },
    }),
    []
  );
  const deleteOption = useMemo(
    () => ({
      title: t('remove'),
      onSelect: () => {
        setContentToDelete(currentContent.current ?? null);
      },
    }),
    []
  );
  const autoSaveOnEvents = () => {
    const saveData = () => {
      if (ts.current) clearInterval(ts.current);
      ts.current = setTimeout(() => {
        tvWidget.current?.save(function (data) {
          update.post(addreses.userTradingviewAddOrUpdate, {
            contentId: currentContent.current?.contentId ?? null,
            name: currentContent.current?.name,
            content: JSON.stringify(data),
            isin: currentSymbol.current,
          });
        });
      }, 1500);
    };
    tvWidget.current?.subscribe('layout_changed', () => {
      console.log('on layout');
      saveData();
    });
    tvWidget.current?.subscribe('add_compare', () => {
      console.log('on add_compare');
      saveData();
    });
    tvWidget.current?.subscribe('drawing_event', (e) => {
      console.log('on drawing_event');
      saveData();
    });
    tvWidget.current?.subscribe('study_event', (e) => {
      console.log('on study_event');
      saveData();
    });
    tvWidget.current?.subscribe('study_properties_changed', (e) => {
      console.log('on study event');
      saveData();
    });
    tvWidget.current
      ?.activeChart()
      .onIntervalChanged()
      .subscribe(null, (e) => {
        console.log('on interval changed');
        saveData();
      });
    tvWidget.current
      ?.activeChart()
      .onChartTypeChanged()
      .subscribe(null, (e) => {
        console.log('on type changed');
        saveData();
      });
  };
  const onHeaderReady = useCallback(
    (widget: IChartingLibraryWidget) => {
      tvWidget.current = widget;
      autoSaveOnEvents();
      widget.chart().onSymbolChanged().subscribe(null, handleSymbolChange);
      // currentSymbol.current = widget.activeChart().symbol();
      // setSeymbol(currentSymbol.current);
      const shareBtn = widget.createButton();
      shareBtn.textContent = t('share');
      shareBtn.style.color = colors[theme].text;
      shareBtn.addEventListener('click', function () {
        if (!loggedIn.current) {
          setAuthModalInfo({
            isOpen: true,
          });
          return;
        }
        if (sharing) return;
        shareBtn.style.color = colors[theme].hover;
        widget.save(function (data) {
          share.post(addreses.userTradingviewAddShareContent, {
            //contentId: currentContent.current?.contentId ?? null,
            name: 'shared-' + Date.now(),
            content: JSON.stringify(data),
          });
        });
      });
      //=== Save
      const saveBtn = tvWidget.current.createButton();
      saveBtn.setAttribute('title', t('save'));
      saveBtn.innerHTML = `<span id="save-analysis-btn">
      <svg width="25" height="25" viewBox="0 0 25 25" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M8.81279 12.35C5.99279 12.55 6.00279 16.65 8.81279 16.85H15.4828C16.2928 16.86 17.0728 16.55 17.6728 16.01C19.6528 14.28 18.5928 10.81 15.9928 10.48C15.0628 4.84001 6.91282 6.98 8.84282 12.35" stroke="#323E54" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M2.70276 15.5C2.70276 19.37 5.83276 22.5 9.70276 22.5L8.65277 20.75" stroke="#323E54" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M22.7028 9.5C22.7028 5.63 19.5728 2.5 15.7028 2.5L16.7527 4.25" stroke="#323E54" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
      <span>${t('save')}</span>
      </span>`;
      saveBtn.addEventListener('click', function () {
        if (!loggedIn.current) {
          tvWidget.current?.save(function (data) {
            storeData(storageKeys.newTradingAnalysis, data);
          });
          setAuthModalInfo({
            isOpen: true,
          });
          return;
        } else if (currentContent.current) {
          tvWidget.current?.save(function (data) {
            save.post(addreses.userTradingviewAddOrUpdate, {
              contentId: currentContent.current?.contentId ?? null,
              name: currentContent.current?.name,
              content: JSON.stringify(data),
              isin: currentSymbol.current,
            });
          });
        } else {
          tvWidget.current?.save(function (data) {
            save.post(addreses.userTradingviewAddOrUpdate, {
              contentId: null,
              name: 'تحلیل 1',
              content: JSON.stringify(data),
              isin: currentSymbol.current,
            });
          });
        }
        saveBtn.innerHTML = `<span id="save-analysis-btn">
        <svg width="25" height="25" viewBox="0 0 25 25" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M6.24267 11.62C1.56267 11.95 1.56267 18.76 6.24267 19.09H8.16271" stroke="#323E54" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M6.29267 11.62C3.08267 2.68999 16.6226 -0.880007 18.1726 8.49999C22.5026 9.04999 24.2527 14.82 20.9727 17.69C19.9727 18.6 18.6826 19.1 17.3326 19.09H17.2426" stroke="#323E54" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M17.7028 17.03C17.7028 17.77 17.5427 18.47 17.2427 19.09C17.1627 19.27 17.0728 19.44 16.9728 19.6C16.1128 21.05 14.5228 22.03 12.7028 22.03C10.8828 22.03 9.29274 21.05 8.43274 19.6C8.33274 19.44 8.24278 19.27 8.16278 19.09C7.86278 18.47 7.70276 17.77 7.70276 17.03C7.70276 14.27 9.94276 12.03 12.7028 12.03C15.4628 12.03 17.7028 14.27 17.7028 17.03Z" stroke="#323E54" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M11.1428 17.03L12.1328 18.02L14.2628 16.05" stroke="#323E54" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>        
        <span>${t('save')}</span>
        </span>`;
      });
      saveBtnRef.current = saveBtn;
      //=== Share
      shareBtnRef.current = shareBtn;
      tvWidget.current
        .createDropdown({
          title: '',
          icon: `<span style="display:inline-block;padding-top:10px;padding-left:5px;padding-right:8px;"><svg width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0.5 0.75L5 5.25L9.5 0.75" stroke="#787B86" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            </span>`,
          items: [
            ...contents.current.map((x) => ({
              title: x.name,
              onSelect: () => {
                handleSelect(x);
              },
            })),
            newAnalysisOption,
          ],
        })
        .then((dd) => {
          ddRef.current = dd;
        });
    },
    [ctx.auth]
  );
  const handleSelect = useCallback(
    (x: TTradingViewContent) => {
      currentContent.current = x;
      if (tvWidget.current) {
        tvWidget.current.load(JSON.parse(x.content));
      }
      ddRef.current?.applyOptions({
        title: x.name,
        items: [
          ...contents.current.map((x) => ({
            title: x.name,
            onSelect: () => {
              handleSelect(x);
            },
          })),
          newAnalysisOption,
          deleteOption,
        ],
      });
    },
    [savedData]
  );
  const afterAdd = useCallback((newContent: TTradingViewContent) => {
    toggleSaveModal(false);
    currentContent.current = newContent;
    const exist = contents.current.find(
      (x) => x.contentId === newContent.contentId
    );
    if (!exist) contents.current = [newContent, ...contents.current];
    else exist.content = newContent.content;
    ddRef.current?.applyOptions({
      title: newContent.name,
      items: [
        ...contents.current.map((x) => ({
          title: x.name,
          onSelect: () => {},
        })),
        newAnalysisOption,
        deleteOption,
      ],
    });
    if (saveBtnRef.current) {
      saveBtnRef.current.innerHTML = `<span id="save-analysis-btn">
        <svg width="25" height="25" viewBox="0 0 25 25" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M6.24267 11.62C1.56267 11.95 1.56267 18.76 6.24267 19.09H8.16271" stroke="#323E54" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M6.29267 11.62C3.08267 2.68999 16.6226 -0.880007 18.1726 8.49999C22.5026 9.04999 24.2527 14.82 20.9727 17.69C19.9727 18.6 18.6826 19.1 17.3326 19.09H17.2426" stroke="#323E54" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M17.7028 17.03C17.7028 17.77 17.5427 18.47 17.2427 19.09C17.1627 19.27 17.0728 19.44 16.9728 19.6C16.1128 21.05 14.5228 22.03 12.7028 22.03C10.8828 22.03 9.29274 21.05 8.43274 19.6C8.33274 19.44 8.24278 19.27 8.16278 19.09C7.86278 18.47 7.70276 17.77 7.70276 17.03C7.70276 14.27 9.94276 12.03 12.7028 12.03C15.4628 12.03 17.7028 14.27 17.7028 17.03Z" stroke="#323E54" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M11.1428 17.03L12.1328 18.02L14.2628 16.05" stroke="#323E54" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>        
        <span>${t('save')}</span>
        </span>`;
    }
    toast.success({
      title: t('successfulySaved'),
      message: t('autoSaveEnabled'),
    });
  }, []);
  const afterDelete = useCallback(() => {
    currentContent.current = null;
    contents.current = contents.current.filter(
      (x) => x.contentId !== contentToDelete?.contentId
    );
    setContentToDelete(null);
    ddRef.current?.applyOptions({
      title: '',
      items: [
        ...contents.current.map((x) => ({
          title: x.name,
          onSelect: () => {},
        })),
        newAnalysisOption,
      ],
    });
  }, [contentToDelete]);
  useEffect(() => {
    loggedIn.current = !!ctx.auth;
    if (!ctx.auth) {
      if (ts.current) {
        clearInterval(ts.current as NodeJS.Timeout);
        ts.current = undefined;
      }
      return;
    }
    if (ts.current || !currentContent.current) return;
    //const timeout = 30 * 1000;
    // const st = setTimeout(() => {
    //   ts.current = setInterval(() => {
    //     tvWidget.current?.save(function (data) {
    //       update.post(addreses.userTradingviewAddOrUpdate, {
    //         contentId: currentContent.current?.contentId ?? null,
    //         name: currentContent.current?.name,
    //         content: JSON.stringify(data),
    //         isin: currentSymbol.current,
    //       });
    //     });
    //   }, timeout);
    // }, timeout);
    return () => {
      //clearTimeout(st);
      if (ts.current) {
        clearInterval(ts.current as NodeJS.Timeout);
      }
      if (!ctx.auth) {
        ddRef.current?.remove();
        tvWidget.current
          ?.chart()
          .onSymbolChanged()
          ?.unsubscribe(null, handleSymbolChange);
      }
    };
  }, [ctx.auth, currentContent.current]);
  useEffect(() => {
    if (loggedIn.current && !router.query.contentId) {
      load.get(`${addreses.userTradingviewContents}?isin=${symbol}`);
    }
  }, [tvWidget.current, symbol]);
  useEffect(() => {
    if (!ctx.auth || !tvWidget.current || !savedData) {
      return;
    }
    try {
      let tempData = getData(storageKeys.newTradingAnalysis);

      if (!router.query.contentId) {
        if (tempData) {
          tvWidget.current.load(tempData);
          deleteData(storageKeys.newTradingAnalysis);
        }
      }
      contents.current = savedData;
      if (tempData) return;
      if (savedData.length) {
        const lastItem = savedData.reverse()[0];
        ddRef.current?.applyOptions({
          title: lastItem.name,
          items: [
            ...contents.current.map((x) => ({
              title: x.name,
              onSelect: () => {
                handleSelect(x);
              },
            })),
            newAnalysisOption,
            deleteOption,
          ],
        });
        tvWidget.current.load(JSON.parse(lastItem.content));
        currentContent.current = lastItem;
      }
    } catch (err) {
      console.log(err);
    }
  }, [savedData, ddRef.current]);
  return {
    onHeaderReady,
    isin: symbol,
    contentToDelete,
    setContentToDelete,
    saveModalIsOpen,
    toggleSaveModal,
    afterAdd,
    afterDelete,
  };
};
export default useOnHeaderReady;
