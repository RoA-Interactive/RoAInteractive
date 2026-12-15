import { createPageMetadata } from "@/lib/metadata";
import { privacyPolicySections } from "@/content/privacy-policy";
import { siteConfig } from "@/lib/site-config";

export const metadata = createPageMetadata(
  "Privacy Policy",
  "Read the RoA Interactive privacy policy for the website and Move Your Butt.",
  "/privacy-policy/",
);

function renderLinkedText(text: string) {
  const parts = text.split(/(https?:\/\/[^\s]+|support@roa\.co\.in)/g);

  return parts.map((part, index) => {
    if (/^https?:\/\//.test(part)) {
      const href = part.replace(/[),.]$/, "");
      return (
        <a key={index} href={href} target="_blank" rel="noreferrer">
          {part}
        </a>
      );
    }
    if (part === "support@roa.co.in") {
      return (
        <a key={index} href="mailto:support@roa.co.in">
          {part}
        </a>
      );
    }
    return part;
  });
}

export default function PrivacyPolicyPage() {
  return (
    <div className="page-shell shell privacy-page">
      <header className="page-hero privacy-hero">
        <p className="eyebrow">Legal / 01</p>
        <h1 className="page-title">
          Privacy
          <br />
          <em>Policy.</em>
        </h1>
        <div className="privacy-meta">
          <div>
            <span className="eyebrow">Last updated</span>
            <span>{siteConfig.privacyPolicyLastUpdated}</span>
          </div>
          <div>
            <span className="eyebrow">Publisher</span>
            <span>{siteConfig.legalEntity}</span>
          </div>
        </div>
      </header>

      <div className="privacy-layout">
        <nav className="privacy-index" aria-label="Privacy policy sections">
          <p className="eyebrow">On this page</p>
          {privacyPolicySections.map((section, index) => (
            <a key={section.title} href={`#section-${index + 1}`}>
              {section.title.replace(/^\d+\.\s*/, "")}
            </a>
          ))}
        </nav>
        <article className="privacy-content">
          <p className="privacy-intro">
            This policy explains the data practices identified in the current
            Move Your Butt implementation and the associated RoA Interactive
            website.
          </p>
          {privacyPolicySections.map((section, index) => (
            <section
              className="policy-section"
              id={`section-${index + 1}`}
              key={section.title}
            >
              <h2>{section.title}</h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph}>{renderLinkedText(paragraph)}</p>
              ))}
              {section.bullets && (
                <ul>
                  {section.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              )}
              {index === privacyPolicySections.length - 1 && (
                <p className="policy-contact">
                  {siteConfig.contactEmail ? (
                    <a href={`mailto:${siteConfig.contactEmail}`}>
                      {siteConfig.contactEmail}
                    </a>
                  ) : (
                    <span>Privacy contact email: to be configured.</span>
                  )}
                </p>
              )}
            </section>
          ))}
        </article>
      </div>
    </div>
  );
}
