import { Dispatch, SetStateAction, useEffect, useRef, useState } from 'react';

interface IntersectionObserverOptions {
  targetElement?: Element | null; // Defines the area where scrolling is tracked
  offset?: string; //Describes the extra space around the scroll area
  visibilityPercentage?: number | number[]; //Explains how much of the element must be visible to trigger
}

type IntersectionObserverCallback = (
  entry: IntersectionObserverEntry,
  observer: IntersectionObserver,
  isVisitedBefore: boolean
) => void;

interface UseIntersectionObserverReturn {
  ref: Dispatch<SetStateAction<Element | null>>;
  isIntersecting: boolean;
}

type IntersectionObserverProps = {
  callback?: IntersectionObserverCallback;
  options?: IntersectionObserverOptions;
  defaultStatus?: boolean;
};

const useIntersectionObserver = ({
  defaultStatus = false,
  callback = () => {},
  options = { visibilityPercentage: 1 },
}: IntersectionObserverProps): UseIntersectionObserverReturn => {
  const isVisitedBefore = useRef(defaultStatus);
  const [isIntersecting, setIsIntersecting] = useState(defaultStatus);
  const [node, setNode] = useState<Element | null>(null);
  const observer = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    if (observer.current) observer.current.disconnect();

    observer.current = new IntersectionObserver(
      ([entry]) => {
        callback(entry, observer.current!, isVisitedBefore.current);
        if (entry.isIntersecting) isVisitedBefore.current = true;
        setIsIntersecting(entry.isIntersecting);
      },
      {
        root: options.targetElement,
        rootMargin: options.offset,
        threshold: options.visibilityPercentage,
      }
    );

    if (node) observer.current?.observe(node);

    return () => {
      if (observer.current) {
        observer.current.disconnect();
      }
    };
  }, [callback, node, options]);

  return { ref: setNode, isIntersecting };
};

export default useIntersectionObserver;
