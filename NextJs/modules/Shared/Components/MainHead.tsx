import config from 'config';
import isFeatureConfirmed, { featuresEnum } from 'config/isFeatureConfirmed';
import storageKeys from 'config/storageKeys';
import Head from 'next/head';
import { Auth } from '../Models/Auth';

const MainHead = ({
  auth,
  // nonce,
  authenticating,
}: {
  auth: Auth | null;
  // nonce?: string;
  authenticating: boolean;
}) => {
  return (
    <Head>
      <meta name="robots" content="index, follow" />
      <meta httpEquiv="Content-Language" content="fa" />
      <meta property="og:locale" content="fa_IR" />
      <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
      <meta
        name="viewport"
        content="width=device-width, initial-scale=1 user-scalable=no"
      ></meta>
      <link rel="icon" href="/favicon.ico" type="image/x-icon"></link>
      <meta httpEquiv="Content-Type" content="text/html; charset=utf-8" />
      <link rel="apple-touch-icon" href="/favicon.ico" />
      <link rel="preload" as="image" imageSrcSet="/_next/image?url=%2Fimg%2Fagah-logo.avif&amp;w=96&amp;q=75 1x, /_next/image?url=%2Fimg%2Fagah-logo.avif&amp;w=256&amp;q=75 2x" fetchPriority="high"/>
      {config.preconnectUrls.map((l, idx) => (
        <link key={idx} rel="preconnect" href={l} />
      ))}
      {isFeatureConfirmed(featuresEnum.gtag_manager) && (
        <>
          <script
            // nonce={nonce}
            type="text/javascript"
            dangerouslySetInnerHTML={{
              __html: `
                (function() {
                  window.dataLayer = window.dataLayer || [];
                  function gtag() { dataLayer.push(arguments); }

                  const previousConsentData = localStorage.getItem("${storageKeys.consentGtag}");
                  var renderConditionalConsent = previousConsentData !== null ? JSON.parse(previousConsentData) : {
                    security_storage: 'denied',
                    ad_personalization: "denied",
                    functionality_storage: 'denied',
                    personalization_storage: 'denied',
                    analytics_storage: 'denied',
                    ad_storage: 'denied',
                    ad_user_data: 'denied'
                  };

                  gtag('consent', 'default', renderConditionalConsent);
                })();
              `,
            }}
          ></script>

          <script
            // nonce={nonce}
            type="text/javascript"
            dangerouslySetInnerHTML={{
              __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
                      new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
                      j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
                      'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
                      })(window,document,'script','dataLayer','GTM-TTP5MQF');`,
            }}
          ></script>
        </>
      )}
      {isFeatureConfirmed(featuresEnum.goftino) && !authenticating && (
        <script
          type="text/javascript"
          // nonce={nonce}
          defer
          dangerouslySetInnerHTML={
            auth
              ? {
                  __html: `!function(){var i="aefB4u",a=window,d=document;function g(){var g=d.createElement("script"),s="${config.goftinoBaseUrl}/widget/"+i,l=localStorage.getItem("goftino_"+i);g.async=!0,g.src=l?s+"?o="+l:s;d.getElementsByTagName("head")[0].appendChild(g);}"complete"===d.readyState?g():a.attachEvent?a.attachEvent("onload",g):a.addEventListener("load",g,!1);}();`,
                }
              : {
                  __html: `!function(){var i="ELasn5",a=window,d=document;function g(){var g=d.createElement("script"),s="${config.goftinoBaseUrl}/widget/"+i,l=localStorage.getItem("goftino_"+i);g.async=!0,g.src=l?s+"?o="+l:s;d.getElementsByTagName("head")[0].appendChild(g);}"complete"===d.readyState?g():a.attachEvent?a.attachEvent("onload",g):a.addEventListener("load",g,!1);}();`,
                }
          }
        ></script>
      )}
    </Head>
  );
};
export default MainHead;
