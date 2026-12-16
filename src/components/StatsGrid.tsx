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
      className="mb-8 grid gap-2 min-[375px]:grid-cols-3 sm:gap-3 md:mb-16 md:gap-6"
    >
      {items.map((stat, index) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
          whileHover={{ scale: 1.05 }}
          className="flex items-center gap-2 rounded-xl border border-border/50 bg-background/50 px-3 py-2.5 backdrop-blur-sm transition-all duration-300 hover:shadow-xl min-[375px]:flex-col min-[375px]:gap-1 min-[375px]:px-1 min-[375px]:py-3 min-[375px]:text-center md:block md:rounded-2xl md:p-6"
        >
          <div className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-r from-primary/10 to-purple-500/10 md:mb-3 md:h-12 md:w-12 md:rounded-xl">
            <stat.icon className={cn("h-4 w-4 text-primary md:h-6 md:w-6", stat.color)} />
          </div>
          <div className={cn("text-[13px] font-bold leading-5 text-primary min-[390px]:text-sm sm:text-base md:mb-1 md:text-2xl", valueClassName)}>{stat.value}</div>
          <div className="ml-auto text-[11px] leading-4 text-muted-foreground min-[375px]:ml-0 sm:text-xs md:text-sm">{stat.label}</div>
        </motion.div>
      ))}
    </motion.div>
  );
}
