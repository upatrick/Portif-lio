import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Button, type ButtonProps } from "./button";

export default function AnimatedIconButton({
  children,
  rotateIcon = true,
  ...props
}: Omit<ButtonProps, "asChild" | "size" | "variant"> & { rotateIcon?: boolean }) {
  const reduceMotion = useReducedMotion();

  return (
    <Button
      variant="ghost"
      size="icon"
      className="relative isolate overflow-hidden transition-colors"
      {...props}
      asChild
    >
      <motion.button
        initial="rest"
        animate="rest"
        whileHover="hover"
        whileFocus="hover"
        variants={{
          rest: { y: 0, scale: 1, boxShadow: "0 0 0 rgba(109, 62, 185, 0)" },
          hover: {
            y: reduceMotion ? 0 : -6,
            scale: reduceMotion ? 1 : 1.04,
            boxShadow: "0 14px 30px rgba(109, 62, 185, 0.22)",
          },
        }}
        transition={{ type: "spring", stiffness: 380, damping: 26 }}
      >
        <motion.span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] border border-violet-500/50 bg-gradient-to-br from-violet-500/20 via-purple-500/5 to-transparent"
          variants={{ rest: { opacity: 0 }, hover: { opacity: 1 } }}
          transition={{ duration: reduceMotion ? 0 : 0.2 }}
        />
        <motion.span
          className="relative grid h-7 w-7 place-items-center rounded-md"
          variants={{
            rest: { rotate: 0, scale: 1, backgroundColor: "rgba(139, 92, 246, 0)" },
            hover: {
              rotate: reduceMotion || !rotateIcon ? 0 : -12,
              scale: reduceMotion ? 1 : 1.18,
              backgroundColor: "rgba(139, 92, 246, 0.22)",
            },
          }}
          transition={{ type: "spring", stiffness: 430, damping: 18 }}
        >
          {children}
        </motion.span>
      </motion.button>
    </Button>
  );
}
