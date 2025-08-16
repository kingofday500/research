import config from 'config';
import isFeatureConfirmed, { featuresEnum } from 'config/isFeatureConfirmed';
import { navigateTo } from 'config/routes';
import { convertToPageUrl } from 'helpers/utils/string';
import Head from 'next/head';
import { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import packageJson from '../../../package.json';

interface HeadProps {
  title: string;
  description: string;
  keywords?: string;
  canonicalUrl?: string;
  image?: string;
  children?: ReactNode;
  pageStyle?: string;
  breadcrumbJsonLd?: object;
  noIndex?: boolean;
}

const CustomHead = (props: HeadProps) => {
  const { t } = useTranslation();
  const version = packageJson.version;
  return (
    <Head>
      {props.noIndex && <meta name="robots" content="noindex" />}
      <title>{props.title}</title>
      <meta name="title" content={props.title} />
      {props.pageStyle && (
        <>
          <link
            rel="preload"
            href={`${props.pageStyle}?version=${version}`}
            as="style"
          />
          <link
            rel="stylesheet"
            href={`${props.pageStyle}?version=${version}`}
          />
        </>
      )}
      <meta name="description" content={props.description} />
      <meta name="keywords" content={props.keywords} />
      <link
        rel="canonical"
        key="canonical"
        href={encodeURI(convertToPageUrl(props.canonicalUrl ?? ''))}
      />
      {/* <link rel="preconnect" href="https://goftino.agah.com" /> */}
      <meta property="og:type" content="website" />
      <meta property="og:title" content={props.title} />
      <meta property="og:description" content={props.description} />
      <meta
        property="og:image"
        content={props.image ?? 'https://research.agah.com/img/site-image.png'}
      />
      <meta property="og:image:width" content="83" />
      <meta property="og:image:height" content="42" />
      <meta property="og:locale" content="fa-IR" />
      <meta property="og:site_name" content={t('appName')} />
      <meta
        property="og:url"
        content={encodeURI(convertToPageUrl(props.canonicalUrl ?? ''))}
      />
      <meta name="twitter:card" content={t('appName')} />
      <meta name="twitter:site" content="" />
      <meta name="twitter:creator" content="" />
      <meta name="twitter:description" content={props.description} />
      <meta name="twitter:domain" content="research.agah.com" />
      <meta
        name="twitter:image:src"
        content={props.image ?? 'https://research.agah.com/img/site-image.png'}
      />
      <meta name="twitter:title" content={props.title} />
      <meta
        name="twitter:url"
        content={encodeURI(convertToPageUrl(props.canonicalUrl ?? ''))}
      />
      {props.breadcrumbJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(props.breadcrumbJsonLd),
          }}
        />
      )}
      <script
        type="  "
        dangerouslySetInnerHTML={{
          __html: `{"prefetch": [{"where": {"href_matches": "${config.outerNextServerUrl}${navigateTo.marketMap}"}}]}`,
        }}
      />
      {isFeatureConfirmed(featuresEnum.abilityToInstallApp) && (
        <link rel="manifest" href="/manifest.json" />
      )}
      {/* <script
        type="speculationrules"
        dangerouslySetInnerHTML={{
          __html: `
              {
                "prerender": [
                  {
                    "where": {
                      "and": [
                        { "href_matches": "${config.outerNextServerUrl}${navigateTo.marketMap}" },
                        { "not": { "selector_matches": ".no-prerender" } },
                        { "not": { "selector_matches": "[rel~=nofollow]" } }
                      ]
                    },
                    "eagerness":"immediate"
                  }
                ]
              }
            `,
        }}
      /> */}
      {props.children}
    </Head>
  );
};

export default CustomHead;
