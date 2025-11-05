"use client";
import React, { useState, useRef } from "react";
import Image from "next/image";
import { ChevronDown } from "lucide-react";
import navData from "@/data/links.json";
import type { NavItem } from "@/types/types";
import Link from "next/link";

const Header: React.FC = () => {
  const NAVLINKS: NavItem[] = navData.NAVLINKS;

  // State to track which top‑level dropdown is open
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  // Ref to hold the closing timer
  const closeTimer = useRef<number>(0);

  const onEnter = (i: number) => {
    // cancel any pending close
    window.clearTimeout(closeTimer.current);
    // open this menu immediately
    setOpenIndex(i);
  };

  const onLeave = () => {
    // schedule close in 500ms
    closeTimer.current = window.setTimeout(() => {
      setOpenIndex(null);
    }, 500);
  };

  return (
    <header className="flex px-20 h-30 justify-between items-center  backdrop-blur-[3px] fixed w-full">
      <Link href="/" className="hover:cursor-pointer relative h-25 w-25">
        <Image
          src="/logo.svg"
          alt="Psychology Passport Logo"
          fill
          priority
          className="border "
        />
      </Link>

      <nav className="flex gap-2 items-center">
        {NAVLINKS.map((item, i) => (
          <div
            key={i}
            className="relative"
            onMouseEnter={() => onEnter(i)}
            onMouseLeave={onLeave}
          >
            <button
              type="button"
              className="flex items-center px-4 py-2 rounded hover:bg-primary/10 hover:cursor-pointer font-semibold text-primary"
            >
              {item.link ? (
                <Link href={item.link}>{item.title}</Link>
              ) : (
                <>
                  {item.title}
                  {item.children && <ChevronDown className="w-4 h-4 ml-1" />}
                </>
              )}
            </button>

            {item.children && (
              <div
                className={`
                  absolute top-full left-0 mt-1
                  transition-opacity duration-200 hover:cursor-pointer
                  ${
                    openIndex === i
                      ? "opacity-100 visible pointer-events-auto"
                      : "opacity-0 invisible pointer-events-none"
                  }
                  bg-background shadow-lg rounded-md p-2 z-10 min-w-max

                `}
              >
                <ul className="space-y-1">
                  {item.children.map((child, j) => (
                    <li key={j} className="relative group">
                      {child.children ? (
                        <button
                          type="button"
                          className="flex items-center w-full px-4 py-2 rounded hover:bg-primary/10 hover:cursor-pointer "
                        >
                          {child.link ? (
                            <Link href={child.link}>{child.title}</Link>
                          ) : (
                            <>{child.title}</>
                          )}

                          <ChevronDown className="w-4 h-4 ml-1" />
                        </button>
                      ) : (
                        <Link
                          href={child.link!}
                          className="block px-4 py-2 rounded hover:bg-primary/10 hover:cursor-pointer "
                        >
                          {child.title}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        ))}
      </nav>
    </header>
  );
};
export default Header;
