"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

const navItems = [
  { label: "Home", href: "/" },
  { label: "About us", href: "/about-us" },
  { label: "Gallery", href: "/gallery" },
  { label: "Showcase", href: "/power-bi-showcase" },
  { label: "Videos", href: "/powerbivideos" },
  { label: "Download", href: "/download" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b border-[#eaeaea]">
      <div className="max-w-[1240px] mx-auto px-4 min-h-[80px] flex items-center justify-between gap-4">
        <Link href="/" className="shrink-0 flex items-center">
          <Image
            src="https://powerbi.pk/wp-content/uploads/2023/02/pbi-powerbi-logo-300x68.png"
            alt="pbi-powerbi-logo"
            width={220}
            height={50}
            priority
            className="h-auto w-[175px] md:w-[220px]"
          />
        </Link>

        <nav className="hidden lg:flex items-center justify-center gap-7">
          {navItems.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-[15px] py-2 transition-colors ${
                  isActive
                    ? "text-[#0170B9] font-medium"
                    : "text-[#3a3a3a] hover:text-[#0170B9]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:block shrink-0">
          <h4 className="text-[19px] font-semibold text-[#3a3a3a]">
            <a href="tel:+923333388440" className="hover:text-[#0170B9]">
              Call us:+92 333 3388 440
            </a>
          </h4>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="lg:hidden p-2 text-[#0170B9] focus:outline-none"
          aria-label="Menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-[#eaeaea] px-5 py-4 space-y-2">
          {navItems.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`block py-2 text-[15px] ${
                  isActive
                    ? "text-[#0170B9] font-semibold"
                    : "text-[#3a3a3a] hover:text-[#0170B9]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <div className="pt-3 border-t border-gray-100">
            <a
              href="tel:+923333388440"
              className="text-[15px] font-semibold text-[#3a3a3a]"
            >
              Call us:+92 333 3388 440
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
