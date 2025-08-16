import { KeenSliderPlugin, useKeenSlider } from "keen-slider/react";
import styles from "public/styles/app/shared/vertical-slider.module.scss";
import { ReactNode, useRef, useState } from "react";
import useIntersectionObserver from "../Hooks/useIntersectionObserver";
const WheelControls: KeenSliderPlugin = (slider) => {
  let touchTimeout: ReturnType<typeof setTimeout>;
  let position: { x: number; y: number };
  let wheelActive: boolean = false;

  function dispatch(e: WheelEvent, name: string) {
    position.x -= e.deltaX;
    position.y -= e.deltaY;
    slider.container.dispatchEvent(
      new CustomEvent(name, {
        detail: { x: position.x, y: position.y },
      })
    );
  }

  function wheelStart(e: WheelEvent) {
    position = { x: e.pageX, y: e.pageY };
    dispatch(e, "ksDragStart");
  }

  function wheel(e: WheelEvent) {
    dispatch(e, "ksDrag");
  }

  function wheelEnd(e: WheelEvent) {
    dispatch(e, "ksDragEnd");
  }

  function eventWheel(e: WheelEvent) {
    e.preventDefault();
    if (!wheelActive) {
      wheelStart(e);
      wheelActive = true;
    }
    wheel(e);
    clearTimeout(touchTimeout);
    touchTimeout = setTimeout(() => {
      wheelActive = false;
      wheelEnd(e);
    }, 50);
  }

  slider.on("created", () => {
    slider.container.addEventListener("wheel", eventWheel, {
      passive: false,
    });
  });
};

const VerticalSlider = ({
  RenderList,
  duration = 2000,
  delay = 2000,
  height,
}: {
  RenderList: ReactNode[];
  duration?: number;
  delay?: number;
  height: string;
}) => {
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isPaused = useRef(false);
  const [currentSlide, setCurrentSlide] = useState(0);

  let animation = { duration, easing: (t: number) => t };
  const { ref } = useIntersectionObserver({
    options: {
      visibilityPercentage: 0.1,
    },
    callback(entry) {
      isPaused.current = !entry.isIntersecting;
    },
  });

  const clearExistingTimeout = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
  };

  const handleMouseEnter = () => {
    isPaused.current = true;
    clearExistingTimeout();
  };

  const handleMouseLeave = (slider: any) => {
    isPaused.current = false;
    timeoutRef.current = setTimeout(() => {
      slider.current?.moveToIdx(
        slider.current.track?.details.abs + 1,
        true,
        animation
      );
    }, delay);
  };

  const [sliderRef, slider] = useKeenSlider<HTMLDivElement>(
    {
      loop: true,
      rubberband: false,
      vertical: true,
      slides: RenderList.length,
      created(s) {
        clearExistingTimeout();
        timeoutRef.current = setTimeout(() => {
          s.moveToIdx(1, true, animation);
        }, delay);
      },
      updated(s) {
        if (!isPaused.current) {
          clearExistingTimeout();
          timeoutRef.current = setTimeout(() => {
            s.moveToIdx(s.track.details.abs + 1, true, animation);
          }, delay);
        }
      },
      slideChanged(s) {
        setCurrentSlide(s.track.details.rel);
        if (!isPaused.current) {
          clearExistingTimeout();
          timeoutRef.current = setTimeout(() => {
            s.moveToIdx(s.track.details.abs + 1, true, animation);
          }, delay);
        }
      },
      animationEnded(s) {
        if (!isPaused.current) {
          clearExistingTimeout();
          timeoutRef.current = setTimeout(() => {
            s.moveToIdx(s.track.details.abs + 1, true, animation);
          }, delay);
        }
      },
    },
    [WheelControls]
  );
  return (
    <div ref={ref} className={styles.sliderContainer} style={{
      "--delay": `${delay}ms`,
    } as React.CSSProperties}>
      <div
        ref={sliderRef}
        className="keen-slider"
        style={{ height, flexWrap: "wrap" }}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={() => handleMouseLeave(slider)}
      >
        {RenderList?.map((item, index) => (
          <div
            key={index}
            className="keen-slider__slide"
            style={{ padding: "4px" }}
          >
            {item}
          </div>
        ))}
      </div>
      <div className={styles["bullet-container"]}>
        {RenderList.map((_, idx) => (
          <button
            key={idx}
            className={`${styles.bullet} ${currentSlide === idx ? styles.active : ""}`}
            onClick={() => slider.current?.moveToIdx(idx)}
          >
            <div className={`${styles.progressBar} ${currentSlide === idx ? styles.progressActive : ""}`} />
          </button>
        ))}
      </div>
    </div>
  );
};

export default VerticalSlider;
