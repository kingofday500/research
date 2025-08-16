

import Lottie, { LottieComponentProps } from "lottie-react";

type Props = {
  animationData: object;
  loop?: boolean;
  id?: string;
  autoplay?: boolean;
  width?: string;
  height?: string;
};

const LottiePlayer = ({
  loop = true,
  width,
  height,
  ...rest
}: LottieComponentProps & Props) => {
  return <Lottie loop={loop} style={{ width, height }} {...rest} />;
};

export default LottiePlayer;
// import Lottie from 'lottie-web/build/player/lottie_light';
// import { useEffect, useRef } from 'react';

// type Props = {
//   animationData: object;
//   loop?: boolean;
//   autoplay?: boolean;
//   width?: string;
//   height?: string;
//   id: string;
// };

// const LottiePlayer = ({
//   animationData,
//   loop = true,
//   autoplay = true,
//   width = '100%',
//   height = '100%',
//   id,
// }: Props) => {
//   const containerRef = useRef<HTMLDivElement | null>(null);

//   useEffect(() => {
//     if (containerRef.current) {
//       Lottie.loadAnimation({
//         container: containerRef.current,
//         animationData,
//         loop,
//         autoplay,
//         renderer: 'svg',
//       });
//     }

//     return () => {
//       if (containerRef.current) {
//         Lottie.destroy();
//       }
//     };
//   }, [animationData, loop, autoplay]);

//   return <div id={id} ref={containerRef} style={{ width, height }} />;
// };

// export default LottiePlayer;