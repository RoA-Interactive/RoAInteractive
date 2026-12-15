import Link from "next/link";
import { siteConfig } from "@/lib/site-config";

export function BrandLogo() {
  return (
    <Link className="brand-lockup" href="/" aria-label={`${siteConfig.name} home`}>
      <span className="brand-symbol" aria-hidden="true">
        <span>R</span>
        <i />
      </span>
      <span className="brand-name">
        <strong>RoA</strong>
        <span>Interactive</span>
      </span>
    </Link>
  );
}
