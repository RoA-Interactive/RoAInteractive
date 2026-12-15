import { createPageMetadata } from "@/lib/metadata";
import { siteConfig } from "@/lib/site-config";

export const metadata = createPageMetadata(
  "Delete Your Move Your Butt Account",
  "Request deletion of your Move Your Butt anonymous account and associated account data.",
  "/delete-account/",
);

const subject = encodeURIComponent("Move Your Butt - Account Deletion Request");
const body = encodeURIComponent(
  "Please delete my Move Your Butt account.\n\n" +
    "Unity Authentication Player ID:\n" +
    "Approximate account/device creation date:\n" +
    "Device or platform:\n" +
    "Additional account details:\n",
);

export default function DeleteAccountPage() {
  const emailHref = `mailto:${siteConfig.contactEmail}?subject=${subject}&body=${body}`;

  return (
    <div className="page-shell shell deletion-page">
      <header className="page-hero privacy-hero">
        <p className="eyebrow">Move Your Butt / Account deletion</p>
        <h1 className="page-title">
          Delete
          <br />
          <em>your account.</em>
        </h1>
      </header>

      <article className="deletion-content">
        <p className="privacy-intro">
          RoA Interactive provides this public, email-based account deletion
          request process for Move Your Butt. No game installation or login is
          required to use this page.
        </p>

        <section className="policy-section">
          <h2>Before you request deletion</h2>
          <p>
            Move Your Butt uses Unity Authentication and automatically creates
            an anonymous player account. To verify your request, locate the Unity
            Authentication Player ID in the game:
          </p>
          <ol>
            <li>Open Move Your Butt.</li>
            <li>Open the Profile screen.</li>
            <li>Find and copy the Player ID shown in the profile.</li>
          </ol>
        </section>

        <section className="policy-section">
          <h2>Submit a deletion request</h2>
          <p>Send an email to <a href={`mailto:${siteConfig.contactEmail}`}>{siteConfig.contactEmail}</a> and include:</p>
          <ul>
            <li>Your Unity Authentication Player ID.</li>
            <li>The approximate date or period in which the account was created.</li>
            <li>The device or platform used to play.</li>
            <li>An email address for us to contact you about verification or completion.</li>
            <li>Any relevant previous display name or account details.</li>
          </ul>
          <a className="button button-primary deletion-button" href={emailHref}>
            Open email request <span aria-hidden="true">→</span>
          </a>
        </section>

        <section className="policy-section">
          <h2>What will be deleted</h2>
          <p>
            Subject to verification, RoA Interactive will remove or request
            removal of account data controlled by the publisher, including an
            associated public display name and linked friend or Cloud Save
            records where these can be identified. Unity Authentication,
            Photon, and Vivox retain provider-controlled data under their own
            account, network, and legal-retention processes.
          </p>
        </section>

        <section className="policy-section">
          <h2>Processing and exceptions</h2>
          <p>
            No fixed deletion completion timeframe is currently confirmed
            because the in-game deletion backend and each third-party deletion
            workflow have not been separately verified. We will provide a
            timeframe or status in our response after assessing the request.
          </p>
          <p>
            Limited information may be retained where required for fraud
            prevention, abuse response, dispute resolution, legal compliance,
            or security. Retained information will be limited and handled
            according to applicable requirements.
          </p>
        </section>

        <p className="deletion-back">
          <a className="text-link" href="/privacy-policy/">
            Read the full Privacy Policy <span aria-hidden="true">→</span>
          </a>
        </p>
      </article>
    </div>
  );
}
