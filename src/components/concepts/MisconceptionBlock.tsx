"use client";

import { motion } from "framer-motion";

interface Misconception {
  myth: string;
  reality: string;
}

interface Props {
  items: Misconception[];
}

export default function MisconceptionBlock({ items }: Props) {
  return (
    <div className="space-y-4">
      {items.map((item, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.1, duration: 0.4 }}
          className="rounded-xl overflow-hidden"
          style={{ border: "1px solid #E5E1D8" }}
        >
          <div className="px-4 py-3" style={{ backgroundColor: "#FEF3C7" }}>
            <p className="text-sm font-medium flex items-start gap-2" style={{ color: "#92400E" }}>
              <span className="mt-0.5">✗</span>
              <span>
                <strong>误区：</strong>
                {item.myth}
              </span>
            </p>
          </div>
          <div className="px-4 py-3" style={{ backgroundColor: "#ECFDF5" }}>
            <p className="text-sm font-medium flex items-start gap-2" style={{ color: "#065F46" }}>
              <span className="mt-0.5">✓</span>
              <span>
                <strong>实际上：</strong>
                {item.reality}
              </span>
            </p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
