"use client";

import { motion, Variants } from "framer-motion";
import { ReactNode } from "react";
import { cn } from "../../lib/utils";
import type { ClassValue } from "clsx";

type AnimateInProps = {
  children: ReactNode;
  variants?: Variants;
  delay?: number;
  as?: keyof typeof motion;
  className?: ClassValue;
};

export const AnimateIn = ({
  children,
  variants,
  delay = 0,
  as = "div",
  className,
}: AnimateInProps) => {
  const MotionTag = motion[as] as typeof motion.div;

  return (
    <MotionTag
      initial='hidden'
      animate='visible'
      variants={variants}
      transition={{ delay }}
      className={cn(className)}
    >
      {children}
    </MotionTag>
  );
};
