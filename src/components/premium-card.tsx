"use client";

import { motion } from "framer-motion";

export function PremiumCard({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <motion.div
      whileHover={{
        y: -8,
        scale: 1.02,
      }}
      transition={{
        duration: 0.25,
      }}
      className="
        relative
        overflow-hidden
        rounded-2xl
        border
        border-white/10
        bg-white/[0.02]
        p-6
        backdrop-blur-sm
      "
    >
      <div
        className="
          absolute
          inset-0
          bg-gradient-to-br
          from-[#c7a45f]/10
          via-transparent
          to-transparent
          opacity-0
          transition-opacity
          duration-300
          hover:opacity-100
        "
      />

      <div className="relative z-10">
        {children}
      </div>
    </motion.div>
  );
}