import { useEffect, useState, type RefObject } from "react";

/*
 * The section being read, for the sidebar to highlight: the first, in order,
 * that's in the band just under the sticky header. `end` is an element after
 * the last section: once it's in view the page is at its foot, and the last
 * section counts as read even if it's too short to reach the band.
 */
export function useActiveSection(ids: string[], end: RefObject<HTMLElement | null>) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const inBand = new Set<string>();
    let atEnd = false;
    const pick = () => {
      if (atEnd) return setActive(ids[ids.length - 1]);
      const first = ids.find((id) => inBand.has(id));
      if (first) setActive(first);
    };

    /* The band runs from just under the 64px header to 40% of the way down the window. */
    const sections = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) inBand.add(e.target.id);
          else inBand.delete(e.target.id);
        }
        pick();
      },
      { rootMargin: "-72px 0px -60% 0px" },
    );
    for (const id of ids) {
      const el = document.getElementById(id);
      if (el) sections.observe(el);
    }

    const foot = new IntersectionObserver(([e]) => {
      atEnd = e.isIntersecting;
      pick();
    });
    if (end.current) foot.observe(end.current);

    return () => {
      sections.disconnect();
      foot.disconnect();
    };
  }, [ids, end]);
  return active;
}
