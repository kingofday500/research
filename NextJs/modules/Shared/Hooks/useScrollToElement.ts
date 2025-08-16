import { useEffect, useState } from 'react';

type ElementSelector = React.RefObject<HTMLElement> | string;

interface ScrollOptions {
  element?: ElementSelector;
  offset?: number;
  behavior?: ScrollBehavior;
  customTop?: number;
  startElement?: ElementSelector;
}

const useScrollToElement = () => {
  const [scrollToElement, setScrollToElement] = useState<ScrollOptions>({});

  useEffect(() => {
    const {
      element,
      offset = 0,
      behavior = 'smooth',
      customTop,
      startElement,
    } = scrollToElement;

    if (!element && !startElement) return;

    let targetElement: HTMLElement | null = null;
    let startingElement: HTMLElement | null = null;
    if (typeof element === 'string') {
      targetElement = document.getElementById(element);
    } else if (element?.current) {
      targetElement = element.current;
    }
    if (typeof startElement === 'string') {
      startingElement = document.getElementById(startElement);
    } else if (startElement?.current) {
      startingElement = startElement.current;
    }
    if (!targetElement && !startingElement) return;
    const topOffset = (targetElement?.getBoundingClientRect().top ?? 0) - offset;
    if (!startingElement) {
      window.scrollTo({
        top: customTop ?? topOffset,
        behavior: behavior,
      });
    } else {
      startingElement.scrollTo({
        top: customTop ?? topOffset,
        behavior: behavior,
      });
    }
    setScrollToElement({});
  }, [scrollToElement]);

  return (options: ScrollOptions) => setScrollToElement(options);
};

export default useScrollToElement;
