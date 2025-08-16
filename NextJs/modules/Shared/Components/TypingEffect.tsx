import detectingIsMobile from 'helpers/utils/detectingIsMobile';
import { CSSProperties, useEffect, useState } from 'react';
import useIntersectionObserver from '../Hooks/useIntersectionObserver';
import styles from '/public/styles/app/shared/typing-effect.module.scss';
const TypingEffect = ({
  textArray,
  speed = 50,
  eraseSpeed = 20,
  delayForNext = 1000,
  as = 'span',
  className = '',
}: {
  textArray: string[];
  speed?: number;
  eraseSpeed?: number;
  delayForNext?: number;
  className?: string;
  as?: keyof JSX.IntrinsicElements;
}) => {
  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  const [currentString, setCurrentString] = useState(textArray?.[0]);
  const [isTyping, setIsTyping] = useState(true);
  const { ref, isIntersecting } = useIntersectionObserver({
    options: {
      visibilityPercentage: 0.1,
    },
    defaultStatus: true,
  });
  const Element = as;

  useEffect(() => {
    if (detectingIsMobile() || !isIntersecting) return;
    const switchToNextText = () => {
      const nextIndex = (currentTextIndex + 1) % textArray.length;
      setCurrentTextIndex(nextIndex);
    };
    const typeWriter = () => {
      if (
        isTyping &&
        currentString.length < textArray[currentTextIndex].length
      ) {
        setCurrentString(
          (prevString) =>
            prevString + textArray[currentTextIndex][prevString.length]
        );
      } else if (!isTyping && currentString.length > 0) {
        setCurrentString((prevString) => prevString.slice(0, -1));
      } else {
        setTimeout(() => {
          setIsTyping(!isTyping);
          if (!isTyping) {
            switchToNextText();
          }
        }, delayForNext);
      }
    };
    const typingInterval = setInterval(
      typeWriter,
      isTyping ? speed : eraseSpeed
    );

    return () => {
      clearInterval(typingInterval);
    };
  }, [
    currentString,
    currentTextIndex,
    isTyping,
    textArray,
    speed,
    eraseSpeed,
    delayForNext,
    isIntersecting,
  ]);

  return (
    <>
      <div className={`${styles.wrapper} ${className}`} ref={ref}>
        <Element className={styles.main_element}>{currentString}</Element>
        <span
          className={styles.cursor}
          style={{ '--duration': `${speed * 20}ms` } as CSSProperties}
        >
          |
        </span>
      </div>
      <Element className={styles.main_element_mobile}>{textArray?.[0]}</Element>
    </>
  );
};

export default TypingEffect;
