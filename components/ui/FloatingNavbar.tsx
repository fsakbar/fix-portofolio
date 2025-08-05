"use client";
import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation"; // 👈 ini dia
import { motion } from "framer-motion";
import { navItems } from "@/data";

const FloatingNavbar = () => {
  const pathname = usePathname(); // ⬅️ ini otomatis update saat navigasi

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 0.8 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="flex max-w-fit fixed z-[5000] top-10 inset-x-0 mx-auto px-1 py-1 rounded-3xl text-neutral-300 border border-white items-center justify-center space-x-1 bg-white/20 bg-gradient-to-white/10 backdrop-blur-md"
      >
        {navItems.map((item, index) => {
          const isActive = pathname === item.link || pathname === "/" + item.link.replace("#", "");

          return (
            <Link
              key={index}
              href={item.link}
              className={`font-medium px-4 py-2 rounded-3xl transition-all duration-200
              ${isActive ? "bg-white/30 text-white shadow-md" : "hover:text-neutral-100"}`}
            >
              {item.name}
            </Link>
          );
        })}
      </motion.nav>
    </>
  );
};

export default FloatingNavbar;
