import Link from "next/link";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata(
  "About the studio",
  "Learn about RoA Interactive, an independent studio creating entertaining, memorable interactive experiences.",
  "/about/",
);

export default function AboutPage() {
  return (
    <div className="page-shell shell">
      <header className="page-hero about-hero">
        <p className="eyebrow">A little about us / 01</p>
        <h1 className="page-title">
          We believe play
          <br />
          <em>brings us closer.</em>
        </h1>
        <p className="page-intro">
          RoA Interactive is an independent game studio making entertaining,
          memorable experiences for people who love to play.
        </p>
      </header>

      <section className="about-statement">
        <p className="eyebrow">Who we are</p>
        <div>
          <h2 className="display-title">
            Curious minds.
            <br />
            Player-first <em>always.</em>
          </h2>
          <p className="body-copy">
            We bring creativity and technology together to make interactive
            experiences that feel considered, welcoming, and genuinely fun.
            Move Your Butt is our first game; it is one chapter in a studio built
            to make more.
          </p>
        </div>
      </section>

      <section className="approach-section">
        <div className="section-topline">
          <p className="eyebrow">How we approach the work</p>
          <span className="section-note">Principles, not promises</span>
        </div>
        <div className="approach-grid">
          <article>
            <span className="principle-number">01</span>
            <h3>Start with the player</h3>
            <p>
              Every choice begins with what someone will feel, discover, or
              share while playing.
            </p>
          </article>
          <article>
            <span className="principle-number">02</span>
            <h3>Make ideas tangible</h3>
            <p>
              We use thoughtful craft and technology to turn playful ideas into
              experiences people can step into.
            </p>
          </article>
          <article>
            <span className="principle-number">03</span>
            <h3>Leave room to grow</h3>
            <p>
              We are building a studio for different worlds, genres, and ways to
              play over time.
            </p>
          </article>
        </div>
      </section>

      <section className="about-outro">
        <p className="eyebrow">The road ahead</p>
        <h2 className="display-title">
          More play.
          <br />
          <em>More possibility.</em>
        </h2>
        <p className="body-copy">
          We&apos;re here to make games that give people a reason to gather,
          laugh, and come back for another round.
        </p>
        <Link className="button button-primary" href="/games/">
          See what we&apos;re making <span aria-hidden="true">↗</span>
        </Link>
      </section>
    </div>
  );
}
