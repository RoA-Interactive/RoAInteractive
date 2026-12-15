"use client";

import { useState } from "react";
import Link from "next/link";

const navigation = [
  { href: "/", label: "Home" },
  { href: "/games/", label: "Games" },
  { href: "/about/", label: "About" },
  { href: "/contact/", label: "Contact" },
  { href: "/privacy-policy/", label: "Privacy policy" },
];

export function MobileNavigation() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className={`mobile-navigation${isOpen ? " is-open" : ""}`}>
      <button
        className="mobile-menu-toggle"
        type="button"
        aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={isOpen}
        aria-controls="mobile-menu-panel"
        onClick={() => setIsOpen((open) => !open)}
      >
        <span className="menu-icon" aria-hidden="true">
          <i />
          <i />
        </span>
      </button>
      <nav
        className="mobile-menu-panel"
        id="mobile-menu-panel"
        aria-label="Mobile navigation"
        hidden={!isOpen}
      >
        {navigation.map((item) => (
          <Link
            href={item.href}
            key={item.href}
            onClick={() => setIsOpen(false)}
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </div>
  );
}
