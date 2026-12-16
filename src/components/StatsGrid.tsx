import { motion } from "framer-motion";
import type { Icon } from "@tabler/icons-react";
import { cn } from "../lib/utils";

interface StatsGridProps {
  items: { icon: Icon; label: string; value: string; color?: string }[];
  valueClassName?: string;
}

export default function StatsGrid({ items, valueClassName }: StatsGridProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: 0.2 }}
      className="mb-8 grid grid-cols-3 gap-1.5 min-[360px]:gap-2 sm:gap-3 md:mb-16 md:gap-6"
    >
      {items.map((stat, index) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
          whileHover={{ scale: 1.05 }}
          className="flex min-w-0 flex-col items-center gap-1 rounded-xl border border-border/50 bg-background/50 px-1 py-3 text-center backdrop-blur-sm transition-all duration-300 hover:shadow-xl md:block md:rounded-2xl md:p-6"
        >
          <div className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-r from-primary/10 to-purple-500/10 md:mb-3 md:h-12 md:w-12 md:rounded-xl">
            <stat.icon className={cn("h-4 w-4 text-primary md:h-6 md:w-6", stat.color)} />
          </div>
          <div className={cn("text-[clamp(11px,3.35vw,14px)] font-bold leading-5 tracking-tight text-primary sm:text-base md:mb-1 md:text-2xl md:tracking-normal", valueClassName)}>{stat.value}</div>
          <div className="max-w-full text-[clamp(10px,3vw,11px)] leading-4 text-muted-foreground [overflow-wrap:anywhere] sm:text-xs md:text-sm">{stat.label}</div>
        </motion.div>
      ))}
    </motion.div>
  );
}
