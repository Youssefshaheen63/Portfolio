"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";
import HomeIndicator from "./HomeIndicator";
import { usePhone } from "./PhoneContext";

type Props = {
  onClose: () => void;
  children: ReactNode;
  overlay?: ReactNode;
};

export default function AppShell({ onClose, children, overlay }: Props) {
  const phone = usePhone();
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="absolute inset-0 z-40 overflow-hidden bg-ink-900 text-ink-100"
    >
      <div
        className={`h-full overflow-y-auto pt-14 ${phone ? "px-5 pb-24" : "px-10 pb-20"}`}
      >
        {children}
      </div>
      {overlay}
      <HomeIndicator onClose={onClose} />
    </motion.div>
  );
}
