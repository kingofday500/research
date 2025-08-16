import useIntersectionObserver from 'modules/Shared/Hooks/useIntersectionObserver';
import TopInfoStatic from './TopInfoStatic';
import TopInfoSticky from './TopInfoSticky';
import { useRef } from 'react';

const TopInfo = () => {
    const firstRender = useRef(true);

const { ref, isIntersecting } = useIntersectionObserver({
  options: {
    visibilityPercentage: 1,
    offset: '-10px 0px 0px 0px',
  },
  defaultStatus: true,
  callback(entry, observer) {
    if (entry.isIntersecting === false) {
      firstRender.current = false;
    }
  },
});
  return (
    <>
      <TopInfoSticky
        firstRenderRef={firstRender.current}
        isIntersecting={isIntersecting}
      />
      <TopInfoStatic innerRef={ref} />
    </>
  );
};

export default TopInfo;
