"use client";

import { useState } from "react";
import { Menu, X, Moon, Sun } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useTheme } from "@/hooks/useTheme";

const navLinks = [
  { name: "Fitur", href: "#features" },
  { name: "Cara Kerja", href: "#how-it-works" },
  { name: "Harga", href: "#pricing" },
  { name: "FAQ", href: "#faq" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { toggleTheme } = useTheme();

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="
        fixed inset-x-0 top-0 z-50
        border-b border-neutral-200
        bg-white/80 backdrop-blur
        dark:border-neutral-800
        dark:bg-neutral-950/80
      "
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2">
            <div
              className="
                flex h-8 w-8 items-center justify-center rounded-lg
                bg-emerald-600 text-white
                dark:bg-emerald-500 dark:text-neutral-950
              "
            >
              <span className="text-lg font-bold">F</span>
            </div>
            <span className="text-xl font-semibold text-neutral-900 dark:text-neutral-100">
              FlowTask
            </span>
          </a>

          {/* Desktop navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link, i) => (
              <motion.a
                key={link.name}
                href={link.href}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.08 * i }}
                className="
                  text-sm font-medium
                  text-neutral-600 hover:text-emerald-600
                  dark:text-neutral-400 dark:hover:text-emerald-400
                  transition-colors
                "
              >
                {link.name}
              </motion.a>
            ))}
          </div>

          {/* Desktop actions */}
          <div className="hidden md:flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              className="relative rounded-full"
            >
              <Sun className="h-5 w-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
              <Moon className="absolute h-5 w-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
            </Button>

            <Button variant="ghost">Masuk</Button>

            <Button
              className="
                bg-emerald-600 text-white
                hover:bg-emerald-700
                dark:bg-emerald-500 dark:text-neutral-950
                dark:hover:bg-emerald-600
              "
            >
              Mulai Sekarang
            </Button>
          </div>

          {/* Mobile controls */}
          <div className="flex md:hidden items-center gap-2">
            <Button variant="ghost" size="icon" onClick={toggleTheme}>
              <Sun className="h-5 w-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
              <Moon className="absolute h-5 w-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
            </Button>

            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsOpen((v) => !v)}
            >
              {isOpen ? <X /> : <Menu />}
            </Button>
          </div>
        </div>

        {/* Mobile navigation */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="
                overflow-hidden border-t border-neutral-200
                dark:border-neutral-800 md:hidden
              "
            >
              <div className="flex flex-col gap-4 py-4">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="
                      px-2 text-sm font-medium
                      text-neutral-600 hover:text-emerald-600
                      dark:text-neutral-400 dark:hover:text-emerald-400
                    "
                  >
                    {link.name}
                  </a>
                ))}

                <div className="flex flex-col gap-2 border-t border-neutral-200 pt-4 dark:border-neutral-800">
                  <Button variant="ghost" className="justify-start">
                    Masuk
                  </Button>

                  <Button
                    className="
                      bg-emerald-600 text-white
                      hover:bg-emerald-700
                      dark:bg-emerald-500 dark:text-neutral-950
                      dark:hover:bg-emerald-600
                    "
                  >
                    Mulai Sekarang
                  </Button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
}
