import { useRouter } from 'next/router';
import { useEffect } from 'react';

interface ScrollOptions {
  offset?: number;
  behavior?: ScrollBehavior;
  customTop?: number;
}

const useNavigateByScrollToElement = (options?: ScrollOptions) => {
  const { query, pathname, replace } = useRouter();
  const { offset = 240, behavior = 'smooth', customTop } = options ?? {};
  const idElement = query.scrollTo;
  useEffect(() => {
    if (!query.scrollTo) {
      return;
    }
    if (!idElement) return;
    let targetElement: HTMLElement | null = null;

    if (typeof idElement === 'string') {
      targetElement = document.getElementById(idElement);
    }

    const topOffset =
      (targetElement?.getBoundingClientRect().top ?? 0) - offset;

    window.scrollTo({
      top: customTop ?? topOffset,
      behavior,
    });

    delete query.scrollTo;
    replace(
      {
        pathname: pathname,
        query,
      },
      undefined,
      { shallow: true }
    );
    if (targetElement) {
      targetElement.classList.add('scale_animation');
    }
  }, []);
};

export default useNavigateByScrollToElement;
