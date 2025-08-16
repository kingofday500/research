import config from 'config';
import { apiMaskAddresses } from 'config/api/addresses';
import storageKeys from 'config/storageKeys';
import useApi from 'modules/Shared/Hooks/useApi';
import styles from 'public/styles/app/public-layout/consent-gTagBanner.module.scss';
import { useEffect, useState } from 'react';
import { Button, Switch } from 'react-kod';

const listConsent = [
  {
    label:
      'ذخیره‌سازی امنیت: برای محافظت از داده‌های حساس و اطمینان از دسترسی ایمن.',
    id: 'security_storage',
    defaultStatus: 'denied',
  },
  {
    label:
      'ذخیره‌سازی تبلیغات: برای مدیریت داده‌هایی که مربوط به نمایش یا هدف‌گیری تبلیغات است.',
    id: 'ad_storage',
    defaultStatus: 'denied',
  },
  {
    label: 'شما رضایت خود را برای تبلیغات شخصی‌سازی‌شده تنظیم می‌کنید.',
    id: 'ad_personalization',
    defaultStatus: 'denied',
  },
  {
    label:
      'ذخیره‌سازی تجزیه‌ و تحلیل: برای جمع‌آوری داده‌های آماری و تحلیل رفتار کاربران.',
    id: 'analytics_storage',
    defaultStatus: 'denied',
  },
  {
    label:
      'داده‌های کاربری تبلیغات: داده‌های اختصاصی کاربران برای تبلیغات هدفمند.',
    id: 'ad_user_data',
    defaultStatus: 'denied',
  },
  {
    label:
      'شخصی‌سازی تبلیغات: برای ارائه تبلیغات بر اساس علایق یا رفتار کاربران.',
    id: 'personalization_storage',
    defaultStatus: 'denied',
  },
  {
    label:
      'ذخیره‌سازی شخصی‌سازی: برای ارائه تجربه‌های شخصی‌سازی‌شده به کاربران.',
    id: 'functionality_storage',
    defaultStatus: 'denied',
  },
];

const ConsentGTagBanner = () => {
  const [getUserLocation, loading, userLocation] = useApi<{
    internalUser: boolean;
  }>();
  const [consentAcceptList, setConsentAcceptList] = useState<string[]>([]);
  const [showConsentList, toggleConsentList] = useState(false);
  const [showPopper, setShowPopper] = useState(false);

  const handleChangeConsentAccept = (selectConsent: string) => {
    setConsentAcceptList((prev) => {
      const beforeChecked = prev.some((consent) => consent === selectConsent);
      if (beforeChecked) {
        return prev.filter((consent) => consent !== selectConsent);
      }
      return [...prev, selectConsent];
    });
  };
  const handleAddAllConsent = () => {
    const listAccept = listConsent.reduce(
      (acc, item) => {
        acc[item.id] = 'granted';
        return acc;
      },
      {} as Record<string, string>
    );
    localStorage.setItem(storageKeys.consentGtag, JSON.stringify(listAccept));

    window.gtag?.('consent', 'update', listAccept);

    setShowPopper(false);
  };

  const handleRejectAllConsent = () => {
    const listReject = listConsent.reduce(
      (acc, item) => {
        acc[item.id] = 'denied';
        return acc;
      },
      {} as Record<string, string>
    );
    localStorage.setItem(storageKeys.consentGtag, JSON.stringify(listReject));

    window.gtag?.('consent', 'update', listReject);

    setShowPopper(false);
  };

  const handleAddSelectedConsent = () => {
    const listSelected = consentAcceptList.reduce(
      (acc, item) => {
        acc[item] = 'granted';
        return acc;
      },
      {} as Record<string, string>
    );

    const listFinal = listConsent.reduce(
      (acc, item) => {
        acc[item.id] = listSelected[item.id] || 'denied';
        return acc;
      },
      {} as Record<string, string>
    );

    localStorage.setItem(storageKeys.consentGtag, JSON.stringify(listFinal));
    window.gtag?.('consent', 'update', listFinal);
    setShowPopper(false);
  };
  const getConsentInLocalStorage = () => {
    if (typeof window === 'undefined') return;

    return localStorage.getItem(storageKeys.consentGtag);
  };
  useEffect(() => {
    if (userLocation?.internalUser) {
      handleAddAllConsent();
    } else {
      if (!getConsentInLocalStorage()) {
        setShowPopper(true);
      }
    }
  }, [userLocation?.internalUser]);

  useEffect(() => {
    if (!getConsentInLocalStorage()) {
      getUserLocation.get(
        `${config.outerNextServerUrl}/api${apiMaskAddresses.ipDetector}`
      );
    }
  }, [getConsentInLocalStorage()]);

  return (
    <div className={styles.wrapper}>
      <div
        className={`${styles.popper} ${!loading && Object.keys(userLocation ?? {}).length > 0 && showPopper ? styles.showPopper : ''}`}
      >
        {showConsentList ? (
          <form className={styles.form}>
            <span className={styles.formLabel}>مدیریت کوکی ها:</span>
            {listConsent.map((item) => (
              <Switch
                onChange={() => handleChangeConsentAccept(item.id)}
                checked={consentAcceptList.some(
                  (consent) => consent === item.id
                )}
                key={item.id}
                label={item.label}
              />
            ))}
          </form>
        ) : (
          <p>
            گروه اگاه، به منظور بهبود تجربه کاربران و بهینه‌سازی ارتباط با آنها،
            از کوکی استفاده می‌کند. با زدن دکمه «پذیرش همه» و بستن این پیام، با
            جمع‌آوری کوکی موافقت می‌کنید.
          </p>
        )}
        <div className={styles.wrapperButtons}>
          <Button onClick={handleAddAllConsent}>پذیرش همه</Button>
          <Button variant="secondary" onClick={handleRejectAllConsent}>
            رد کردن
          </Button>
          {showConsentList ? (
            <Button variant="secondary" onClick={handleAddSelectedConsent}>
              ذخیره
            </Button>
          ) : (
            <Button variant="secondary" onClick={() => toggleConsentList(true)}>
              مدیریت کوکی ها
            </Button>
          )}
        </div>
      </div>
      {/* <span
        className={`${styles.overlay} ${showPopper ? styles.showOverlay : ''}`}
      /> */}
    </div>
  );
};

export default ConsentGTagBanner;
