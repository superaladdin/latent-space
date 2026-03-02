"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useLearningStore } from "@/store/learningStore";

const navItems = [
  { label: "图谱", href: "/", icon: "◉" },
  { label: "概念", href: "/concepts", icon: "◈" },
  { label: "论文", href: "/papers", icon: "◧" },
  { label: "实验室", href: "/lab", icon: "⬡" },
  { label: "拆解器", href: "/build", icon: "◫" },
  { label: "时间线", href: "/timeline", icon: "◷" },
  { label: "学习", href: "/tracker", icon: "◎" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const masteredCount = useLearningStore(s => s.masteredConcepts.size);
  const TOTAL = 51;

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-shadow duration-300"
      style={{
        backgroundColor: "#1a1a2e",
        boxShadow: scrolled ? "0 2px 20px rgba(0,0,0,0.4)" : "none",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="relative w-8 h-8">
              <svg viewBox="0 0 32 32" className="w-full h-full">
                <circle cx="16" cy="16" r="6" fill="#6366F1" />
                <circle cx="6" cy="8" r="3" fill="#10B981" opacity="0.8" />
                <circle cx="26" cy="8" r="3" fill="#3B82F6" opacity="0.8" />
                <circle cx="6" cy="24" r="3" fill="#8B5CF6" opacity="0.8" />
                <circle cx="26" cy="24" r="3" fill="#F59E0B" opacity="0.8" />
                <line x1="16" y1="16" x2="6" y2="8" stroke="#6366F1" strokeWidth="1" opacity="0.5" />
                <line x1="16" y1="16" x2="26" y2="8" stroke="#6366F1" strokeWidth="1" opacity="0.5" />
                <line x1="16" y1="16" x2="6" y2="24" stroke="#6366F1" strokeWidth="1" opacity="0.5" />
                <line x1="16" y1="16" x2="26" y2="24" stroke="#6366F1" strokeWidth="1" opacity="0.5" />
              </svg>
            </div>
            <span
              className="font-bold text-lg tracking-tight transition-colors"
              style={{
                color: "#f5f0e8",
                fontFamily: "var(--font-space-grotesk)",
              }}
            >
              Latent
              <span style={{ color: "#6366F1" }}>Space</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="relative px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 group flex items-center gap-1"
                  style={{
                    color: isActive ? "#6366F1" : "#f5f0e8",
                    backgroundColor: isActive
                      ? "rgba(99,102,241,0.15)"
                      : "transparent",
                  }}
                >
                  <span className="text-xs opacity-70">{item.icon}</span>
                  {item.label}
                  {item.href === "/tracker" && masteredCount > 0 && (
                    <span
                      className="text-xs px-1.5 py-0.5 rounded-full font-bold"
                      style={{ background: "#6366F1", color: "#fff", fontSize: 10 }}
                    >
                      {Math.round(masteredCount / TOTAL * 100)}%
                    </span>
                  )}
                  {isActive && (
                    <motion.div
                      layoutId="nav-indicator"
                      className="absolute bottom-0 left-0 right-0 h-0.5 rounded-full"
                      style={{ backgroundColor: "#6366F1" }}
                    />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Mobile burger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2 rounded-md transition-colors"
            style={{ color: "#f5f0e8" }}
            aria-label="Toggle menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {menuOpen ? (
                <path d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden overflow-hidden"
            style={{ backgroundColor: "#141428" }}
          >
            <div className="px-4 pb-4 pt-2 space-y-1">
              {navItems.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium"
                    style={{
                      color: isActive ? "#6366F1" : "#f5f0e8",
                      backgroundColor: isActive
                        ? "rgba(99,102,241,0.15)"
                        : "transparent",
                    }}
                  >
                    <span>{item.icon}</span>
                    {item.label}
                  </Link>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
