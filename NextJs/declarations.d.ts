declare namespace JSX {
  interface IntrinsicElements {
    'lottie-player': any;
  }
}
declare global {
  interface Window {
    gtag: (...args: any[]) => void;
    Goftino: any;
  }
}
export {};