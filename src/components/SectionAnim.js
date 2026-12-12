import React, {
  createContext,
  forwardRef,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { useReducedMotion } from "./Reveal";

// Section-entry animation.
//
// AnimatedSection watches the section itself. Once any part of it is inside
// the viewport it adds .is-in, and every AnimItem inside it animates in with a
// short stagger: the heading first (index 0), then the content after it.
//
// The animation lives in style.css and only touches opacity and transform, so
// it stays on the compositor. Under prefers-reduced-motion everything is
// already in place: this component reports "shown" from the first render and
// the CSS forces the end state.
const SectionInView = createContext(null);

export function AnimatedSection({
  as: Tag = "section",
  className = "",
  children,
  ...rest
}) {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const [inView, setInView] = useState(false);

  useEffect(() => {
    if (reduced) return undefined;

    const element = ref.current;
    if (!element || typeof IntersectionObserver === "undefined") {
      setInView(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        setInView(true);
        observer.disconnect();
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0 }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [reduced]);

  const shown = reduced || inView;

  return (
    <SectionInView.Provider value={shown}>
      <Tag
        ref={ref}
        className={["anim-section", shown ? "is-in" : "", className]
          .filter(Boolean)
          .join(" ")}
        {...rest}
      >
        {children}
      </Tag>
    </SectionInView.Provider>
  );
}

export const AnimItem = forwardRef(function AnimItem(
  { as: Tag = "div", index = 0, step = 90, className = "", style, children, ...rest },
  ref
) {
  const shown = useContext(SectionInView);
  // Outside an AnimatedSection there is no stagger to wait for.
  const visible = shown !== false;

  return (
    <Tag
      ref={ref}
      className={["anim-item", visible ? "is-in" : "", className]
        .filter(Boolean)
        .join(" ")}
      style={{ "--anim-delay": `${Math.round(index * step)}ms`, ...style }}
      {...rest}
    >
      {children}
    </Tag>
  );
});

export default AnimatedSection;
