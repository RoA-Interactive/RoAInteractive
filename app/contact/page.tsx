import { createPageMetadata } from "@/lib/metadata";
import { siteConfig } from "@/lib/site-config";

export const metadata = createPageMetadata(
  "Contact",
  "Contact RoA Interactive about general inquiries, partnerships, collaboration, or support.",
  "/contact/",
);

const inquiryTypes = [
  {
    label: "General inquiries",
    subject: "General inquiry",
    description: "A question about RoA Interactive or our work.",
  },
  {
    label: "Partnerships & collaborations",
    subject: "Partnership or collaboration",
    description: "Have an idea for making something together?",
  },
  {
    label: "Player support",
    subject: "Player support",
    description: "Need help with one of our games?",
  },
];

function mailtoHref(subject: string) {
  const recipient = siteConfig.contactEmail
    ? encodeURIComponent(siteConfig.contactEmail)
    : "";
  return `mailto:${recipient}?subject=${encodeURIComponent(`${subject} — RoA Interactive`)}`;
}

export default function ContactPage() {
  return (
    <div className="page-shell shell">
      <header className="page-hero contact-hero">
        <p className="eyebrow">Say hello / 01</p>
        <h1 className="page-title">
          Good things
          <br />
          <em>start with hello.</em>
        </h1>
        <p className="page-intro">
          Players, fellow makers, publishers, and curious people are all
          welcome here.
        </p>
      </header>

      {!siteConfig.contactEmail && (
        <p className="contact-setup-note">
          The studio email address has not been configured yet. These links open
          your email app with a subject ready; add the recipient in the app, or
          set <code>contactEmail</code> in <code>lib/site-config.ts</code> to
          prefill it.
        </p>
      )}

      <section className="contact-options" aria-label="Ways to get in touch">
        {inquiryTypes.map((inquiry, index) => (
          <article className="contact-option" key={inquiry.subject}>
            <span className="principle-number">
              0{index + 1} <span aria-hidden="true">↗</span>
            </span>
            <h2>{inquiry.label}</h2>
            <p>{inquiry.description}</p>
            <a className="text-link" href={mailtoHref(inquiry.subject)}>
              Open an email <span aria-hidden="true">→</span>
            </a>
          </article>
        ))}
      </section>

      <section className="contact-bottom">
        <p className="eyebrow">A quick note</p>
        <p className="body-copy">
          We don&apos;t use a pretend submission form. Each option above opens
          your email app so you can write directly to the studio.
        </p>
      </section>
    </div>
  );
}
