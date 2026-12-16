import type { CSSProperties, ReactNode } from "react";
import { cn } from "../../lib/utils";
import "./marquee.css";

// Horizontal marquee based on https://beui.dev/components/motion/marquee
export function Marquee({
  children,
  speed = 25,
  gap = "1rem",
  className,
}: {
  children: ReactNode;
  speed?: number;
  gap?: string;
  className?: string;
}) {
  return (
    <div
      className={cn("marquee", className)}
      style={{ "--duration": speed + "s", "--gap": gap } as CSSProperties}
    >
      <ul className="marquee-track">{children}</ul>
      <ul
        className="marquee-track"
        aria-hidden="true"
        ref={(copy) => copy?.setAttribute("inert", "")}
      >
        {children}
      </ul>
    </div>
  );
}
