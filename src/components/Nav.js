"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  ["Coaching", "/coaching"],
  ["Client Results", "/results"],
  ["About", "/about"],
  ["Sean", "/team/sean"],
  ["Cayleigh", "/team/cayleigh"],
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const menuButton = useRef(null);
  const pathname = usePathname();

  function closeMenu() {
    setOpen(false);
  }

  function handleKeyDown(event) {
    if (open && event.key === "Escape") {
      closeMenu();
      menuButton.current?.focus();
    }
  }

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-800 bg-zinc-950">
      <nav
        aria-label="Main navigation"
        onKeyDown={handleKeyDown}
        className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-2 px-4 sm:gap-x-4 py-3 sm:px-6"
      >
        <Link href="/" prefetch={false} onClick={closeMenu} className="shrink-0">
          <Image
            src="/images/logo.png"
            alt="Iron Forged Physiques home"
            width={311}
            height={100}
            unoptimized
            className="h-auto w-28 sm:w-36"
          />
        </Link>

        <button
          ref={menuButton}
          type="button"
          aria-expanded={open}
          aria-controls="primary-links"
          onClick={() => setOpen(!open)}
          className="button-secondary order-2 ml-auto px-3 sm:px-5 md:hidden"
        >
          {open ? "Close" : "Menu"}
        </button>

        <ul
          id="primary-links"
          className={`${open ? "flex" : "hidden"} order-4 max-h-[calc(100dvh-5rem)] w-full flex-col overflow-y-auto pt-3 md:order-2 md:flex md:w-auto md:flex-row md:items-center md:gap-4 md:overflow-visible md:pt-0 lg:gap-6`}
        >
          {links.map(([label, href]) => (
            <li key={href}>
              <Link
                href={href}
                prefetch={false}
                onClick={closeMenu}
                aria-current={pathname === href ? "page" : undefined}
                className="block rounded-sm px-2 py-3 text-sm font-medium text-zinc-200 transition-colors hover:bg-zinc-900 hover:text-white aria-[current=page]:text-red-300 md:px-0 md:hover:bg-transparent"
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>

        <Link
          href="/apply"
          prefetch={false}
          onClick={closeMenu}
          aria-current={pathname === "/apply" ? "page" : undefined}
          className="button-primary order-3 px-3 sm:px-5"
        >
          Apply
        </Link>
      </nav>
    </header>
  );
}
