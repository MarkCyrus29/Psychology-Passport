"use client";
import { useState } from "react";
import Image from "next/image";
import { Menu, X, ChevronDown, ChevronRight } from "lucide-react";
import navData from "@/data/links.json";
import type { NavItem } from "@/types/types";
import Link from "next/link";

export default function MobileHeader() {
  const NAVLINKS: NavItem[] = navData.NAVLINKS;
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openSubmenu, setOpenSubmenu] = useState<string | null>(null);
  const [openSubSubmenu, setOpenSubSubmenu] = useState<string | null>(null);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
    if (!isMenuOpen) {
      setOpenSubmenu(null);
      setOpenSubSubmenu(null);
    }
  };

  const toggleSubmenu = (title: string) => {
    setOpenSubmenu(openSubmenu === title ? null : title);
    setOpenSubSubmenu(null);
  };

  const toggleSubSubmenu = (title: string) => {
    setOpenSubSubmenu(openSubSubmenu === title ? null : title);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
    setOpenSubmenu(null);
    setOpenSubSubmenu(null);
  };

  return (
    <header className="lg:hidden flex px-4 h-20 justify-between items-center border-b border-b-gray/30 sticky top-0 z-40 bg-background/95 backdrop-blur-[3px] shadow-sm">
      <span />
      <Link href="/" className="hover:cursor-pointer" onClick={closeMenu}>
        <Image
          src="/logo.svg"
          alt="Wilmington Medical Care Logo"
          width={200}
          height={100}
          priority
          className="h-12 w-auto scale-90"
        />
      </Link>
      <div className="flex items-center gap-3">
        {/* Hamburger Menu Button */}
        <button
          type="button"
          onClick={toggleMenu}
          className="p-2 rounded-lg hover:bg-primary/10 hover:cursor-pointer"
          aria-label="Toggle menu"
        >
          {isMenuOpen ? (
            <X size={24} className="text-primary" />
          ) : (
            <Menu size={24} className="text-primary" />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      <nav
        className={`
          fixed top-20 right-0 h-[calc(100vh-80px)] w-80 max-w-[85vw]
          bg-white shadow-xl transition-opacity duration-100 ease-in-out z-40
          overflow-y-auto 
          ${!isMenuOpen && "opacity-0 pointer-events-none"}
        `}
      >
        <div className="p-4">
          {/* Search Bar in Mobile Menu */}
          <h4>Search Bar</h4>

          {/* Navigation Links */}
          <ul className="space-y-2 ">
            {NAVLINKS.map((item, i) => (
              <li key={i}>
                {item.children ? (
                  <div>
                    <button
                      type="button"
                      onClick={() => toggleSubmenu(item.title)}
                      className="flex items-center justify-between w-full px-4 py-3 rounded-lg hover:bg-primary/10 text-left rounded-b-none border-b border-b-primary/20 transition-all active:bg-primary/10"
                    >
                      <span className="font-medium">{item.title}</span>
                      <ChevronDown
                        className={`w-5 h-5 transition-transform duration-200 ${
                          openSubmenu === item.title ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    {/* Submenu */}
                    <div
                      className={`
                        transition-all duration-300 ease-in-out overflow-auto 
                        ${
                          openSubmenu === item.title
                            ? "max-h-96 opacity-100"
                            : "max-h-0 opacity-0"
                        }
                      `}
                    >
                      <ul className="ml-4 mt-2 space-y-1 border-l-2 border-primary/20 pl-4">
                        {item.children.map((child, j) => (
                          <li key={j}>
                            {child.children ? (
                              <div>
                                <button
                                  type="button"
                                  onClick={() => toggleSubSubmenu(child.title)}
                                  className="flex items-center justify-between w-full px-3 py-2 rounded hover:bg-primary/10 text-left  rounded-b-none border-b border-b-primary/20 transition-all active:bg-primary/10"
                                >
                                  {child.link ? (
                                    <Link href={child.link} onClick={closeMenu}>
                                      {child.title}
                                    </Link>
                                  ) : (
                                    <span>{child.title}</span>
                                  )}
                                  <ChevronRight
                                    className={`w-5 h-5 transition-transform duration-200 ${
                                      openSubSubmenu === child.title
                                        ? "rotate-90"
                                        : ""
                                    }`}
                                  />
                                </button>

                                {/* Sub-submenu */}
                                <div
                                  className={`
                                    overflow-hidden transition-all duration-300 ease-in-out
                                    ${
                                      openSubSubmenu === child.title
                                        ? "max-h-64 opacity-100"
                                        : "max-h-0 opacity-0"
                                    }
                                  `}
                                >
                                  <ul className="ml-4 mt-1 space-y-1">
                                    {child.children.map((sub, k) => (
                                      <li key={k}>
                                        <Link
                                          href={sub.link!}
                                          onClick={closeMenu}
                                          className="block px-3 py-2 rounded hover:bg-primary/10 text-base transition-all active:bg-primary/10"
                                        >
                                          {sub.title}
                                        </Link>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              </div>
                            )  : (
                              <Link
                                href={child.link!}
                                onClick={closeMenu}
                                className="block px-3 py-2 rounded hover:bg-primary/10 rounded-b-none border-b border-b-primary/20 transition-all active:bg-primary/10"
                              >
                                {child.title}
                              </Link>
                            )}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ) : (
                  <Link
                    href={item.link!}
                    onClick={closeMenu}
                    className="block px-4 py-3 rounded-lg hover:bg-primary/10 font-medium"
                  >
                    {item.title}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </header>
  );
}
