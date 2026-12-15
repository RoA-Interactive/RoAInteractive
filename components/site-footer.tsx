import Link from "next/link";
import { BrandLogo } from "@/components/brand-logo";
import { siteConfig } from "@/lib/site-config";

const footerNavigation = [
  { href: "/games/", label: "Our games" },
  { href: "/about/", label: "The studio" },
  { href: "/contact/", label: "Contact" },
  { href: "/privacy-policy/", label: "Privacy policy" },
];

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell">
        <div className="footer-main">
          <div className="footer-brand">
            <BrandLogo />
            <p>
              Independent minds. Creative worlds. Unforgettable experiences.
            </p>
          </div>
          <div className="footer-navigation">
            <p className="eyebrow">Find your way</p>
            <nav aria-label="Footer navigation">
              {footerNavigation.map((item) => (
                <Link key={item.href} href={item.href}>
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
          <div className="footer-connect">
            <p className="eyebrow">Make something together</p>
            <Link className="footer-email-link" href="/contact/">
              Get in touch <span aria-hidden="true">↗</span>
            </Link>
            {siteConfig.socials.length > 0 && (
              <div className="footer-socials" aria-label="Social media">
                {siteConfig.socials.map((social) => (
                  <a
                    key={social.href}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {social.label}
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} {siteConfig.name}
          </span>
          <span>Made for the joy of play.</span>
          <a href="#top">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
