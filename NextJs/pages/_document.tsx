import isFeatureConfirmed, { featuresEnum } from 'config/isFeatureConfirmed';
import Document, {
  DocumentContext,
  Head,
  Html,
  Main,
  NextScript,
} from 'next/document';
// interface IHtmlProps extends HtmlProps {
//   nonce?: string;
// }
class MyDocument extends Document {
  static async getInitialProps(ctx: DocumentContext) {
    const initialProps = await Document.getInitialProps(ctx);
    // const { req } = ctx;
    // const nonce = req ? req.headers['x-nonce'] : '';

    return { ...initialProps };
  }
  render() {
    // const { nonce } = this.props as IHtmlProps;
    return (
      <Html lang="fa" dir="rtl">
        <Head
        // nonce={nonce}
        ></Head>
        <body>
          {isFeatureConfirmed(featuresEnum.gtag_manager) && (
            <noscript
              dangerouslySetInnerHTML={{
                __html: `<iframe src="https://www.googletagmanager.com/ns.html?id=GTM-TTP5MQF" height="0" width="0"
      style="display:none;visibility:hidden"></iframe>`,
              }}
            ></noscript>
          )}
          <Main />
          <NextScript
          // nonce={nonce}
          />
        </body>
      </Html>
    );
  }
}
export default MyDocument;
