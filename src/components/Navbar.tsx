
"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import logo from "./../assets/Images/N-logo.png";

const navItems = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Projects", id: "projects" },
  { label: "Experience", id: "experience" },
  { label: "Contact", id: "contact" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMenu = () => setIsOpen(false);

  return (
    <>
      <header className="fixed top-4 left-0 z-50 w-full px-4">
        <div
          className={`mx-auto flex h-[72px] w-full max-w-6xl items-center justify-between px-6 transition-all duration-300 ${
            scrolled
              ? "rounded-full border border-white/40 bg-white/60 shadow-lg backdrop-blur-xl"
              : "rounded-full border border-white/20 bg-white/80 backdrop-blur-md"
          }`}
        >
          {/* Logo */}
          <Link
            href="#home"
            onClick={closeMenu}
            className="flex items-center gap-3"
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
              className="flex items-center gap-2"
            >
              <Image
                src={logo}
                alt="Nikhitha Logo"
                width={36}
                height={36}
                className="rounded-full"
              />
              <span className="hidden font-bold text-gray-900 sm:block">
                Portfolio
              </span>
            </motion.div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center space-x-8 md:flex">
            {navItems.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                whileHover={{ scale: 1.05 }}
              >
                <Link
                  href={`#${item.id}`}
                  className="text-sm font-bold text-gray-900 transition-colors hover:text-cyan-700"
                >
                  {item.label}
                </Link>
              </motion.div>
            ))}
          </nav>

          {/* Contact CTA */}
          <Link
            href="#contact"
            className="hidden rounded-full bg-cyan-700 px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-cyan-800 md:inline-flex"
          >
            Let&apos;s Talk
          </Link>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="flex items-center text-gray-900 md:hidden"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
          >
            {isOpen ? <X size={25} /> : <Menu size={25} />}
          </button>
        </div>
      </header>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-navigation"
            className="fixed inset-0 z-[60] bg-white/95 px-8 pt-28 backdrop-blur-2xl md:hidden dark:bg-slate-950/95"
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
          >
            <div className="flex flex-col gap-8">
              {navItems.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.08 }}
                >
                  <Link
                    href={`#${item.id}`}
                    onClick={closeMenu}
                    className="text-2xl font-bold text-gray-900 transition-colors hover:text-cyan-700 dark:text-white"
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}

              <Link
                href="#contact"
                onClick={closeMenu}
                className="mt-4 w-fit rounded-full bg-cyan-700 px-6 py-3 font-semibold text-white"
              >
                Let&apos;s Talk
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export { Navbar };
