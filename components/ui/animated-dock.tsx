"use client"

import * as React from "react"
import { useRef } from "react";
import {
  MotionValue,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "motion/react";

import clsx from "clsx";
import { twMerge } from "tailwind-merge";

import Link from "next/link";
import { usePathname } from "next/navigation";

const cn = (...args: any[]) => twMerge(clsx(args));

export interface AnimatedDockProps {
  className?: string;
  items: DockItemData[];
}

export interface DockItemData {
  link: string;
  label: string;
  Icon?: React.ReactNode;
  target?: string;
  highlight?: boolean;
}

export const AnimatedDock = ({ className, items }: AnimatedDockProps) => {
  const mouseX = useMotionValue(Infinity);
  const pathname = usePathname();
  const isEcommerce = pathname?.startsWith('/ecommerce');

  return (
    <motion.div
      onMouseMove={(e) => mouseX.set(e.pageX)}
      onMouseLeave={() => mouseX.set(Infinity)}
      className={cn("flex h-12 items-end gap-1 rounded-2xl px-1 pb-1.5", className)}
    >
      {items.map((item, index) => (
        <DockItem key={index} mouseX={mouseX} item={item} isEcommerce={isEcommerce} />
      ))}
    </motion.div>
  );
};

interface DockItemProps {
  mouseX: MotionValue<number>;
  item: DockItemData;
  isEcommerce: boolean;
}

export const DockItem = ({ mouseX, item, isEcommerce }: DockItemProps) => {
  const ref = useRef<HTMLDivElement>(null);

  const distance = useTransform(mouseX, (val) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - bounds.x - bounds.width / 2;
  });

  const scaleSync = useTransform(distance, [-140, 0, 140], [1, 1.22, 1]);
  const scale = useSpring(scaleSync, { mass: 0.1, stiffness: 180, damping: 14 });

  return (
    <motion.div
      ref={ref}
      style={{ scale }}
      className="origin-bottom"
    >
      <Link
        href={item.link}
        target={item.target}
        className={cn(
          "relative flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-sm font-medium transition-colors whitespace-nowrap select-none",
          item.highlight
            ? "text-[#FF7A45] font-bold bg-[#FF7A45]/10 border border-[#FF7A45]/25 hover:bg-[#FF7A45]/20"
            : isEcommerce
              ? "text-gray-200 hover:text-white hover:bg-white/8"
              : "text-gray-600 hover:text-gray-900 hover:bg-black/5"
        )}
      >
        {item.Icon && <span className="w-4 h-4 flex-shrink-0">{item.Icon}</span>}
        {item.label}
      </Link>
    </motion.div>
  );
};
