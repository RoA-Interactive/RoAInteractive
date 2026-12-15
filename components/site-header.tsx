import Link from "next/link";
import { BrandLogo } from "@/components/brand-logo";
import { MobileNavigation } from "@/components/mobile-navigation";

const navigation = [
  { href: "/", label: "Home" },
  { href: "/games/", label: "Games" },
  { href: "/about/", label: "About" },
  { href: "/contact/", label: "Contact" },
];

function NavigationLinks() {
  return (
    <>
      {navigation.map((item) => (
        <Link key={item.href} href={item.href}>
          {item.label}
        </Link>
      ))}
    </>
  );
}

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="shell header-inner">
        <BrandLogo />
        <nav className="desktop-navigation" aria-label="Main navigation">
          <NavigationLinks />
        </nav>
        <Link className="header-contact" href="/contact/">
          Let&apos;s talk <span aria-hidden="true">↗</span>
        </Link>
        <MobileNavigation />
      </div>
    </header>
  );
}
