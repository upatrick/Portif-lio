import React from "react";
import { isMotionValue, isValidMotionProp, motion, type HTMLMotionProps } from "framer-motion";
import useLiteEffects from "../../lib/useLiteEffects";

// Content renders directly on touch devices. Interactive controls keep their
// own motion components, including menu transitions and loading indicators.
function staticElement<Tag extends "div" | "span" | "h1" | "p" | "a" | "li">(tag: Tag) {
  return function StaticContent(props: HTMLMotionProps<Tag>) {
    const { children, style, animate, whileInView, initial } = props;
    const target = typeof whileInView === "object" ? whileInView : animate;
    const finalStyle: Record<string, unknown> = { ...style };
    if (target && typeof target === "object") {
      for (const property of ["opacity", "width", "height"] as const) {
        if (property in target) {
          const value: unknown = Reflect.get(target, property);
          finalStyle[property] = Array.isArray(value) ? value[value.length - 1] : value;
        }
      }
    } else if (initial && typeof initial === "object" && "opacity" in initial) {
      // Hover-only overlays stay hidden until an interactive device is used.
      finalStyle.opacity = initial.opacity;
    }
    const domProps = Object.fromEntries(
      Object.entries(props).filter(([name]) => !isValidMotionProp(name)),
    );
    return React.createElement(
      tag,
      { ...domProps, style: finalStyle },
      isMotionValue(children) ? children.get() : children,
    );
  };
}

const staticMotion = {
  div: staticElement("div"),
  span: staticElement("span"),
  h1: staticElement("h1"),
  p: staticElement("p"),
  a: staticElement("a"),
  li: staticElement("li"),
};

export default function useContentMotion() {
  return useLiteEffects() ? staticMotion : motion;
}
