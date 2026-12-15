import Link from "next/link";
import { GameArtwork } from "@/components/game-artwork";
import { games } from "@/lib/site-config";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata(
  "Games that bring people together",
  "Meet RoA Interactive, an independent game studio making memorable experiences. Discover our first game, Move Your Butt.",
  "/",
);

export default function Home() {
  const game = games[0];

  return (
    <>
      <section className="hero-section shell">
        <div className="hero-copy">
          <p className="eyebrow hero-eyebrow">
            <span className="status-dot" />
            Independent game studio <span className="eyebrow-divider">/</span>{" "}
            RoA Interactive
          </p>
          <h1 className="hero-title">
            We create
            <br />
            games that
            <br />
            bring us <em>together</em>
            <span className="accent">.</span>
          </h1>
          <p className="hero-summary">
            Independent minds. Creative worlds. Unforgettable experiences.
          </p>
          <div className="hero-actions">
            <Link className="button button-primary" href="/games/">
              Explore our game <span aria-hidden="true">↗</span>
            </Link>
            <Link className="text-link" href="/about/">
              About the studio <span aria-hidden="true">→</span>
            </Link>
          </div>
          <div className="hero-footnote">
            <span>01</span>
            <span>Made for the joy of play</span>
          </div>
        </div>
        <div className="hero-visual">
          <GameArtwork game={game} priority />
          <div className="hero-stamp" aria-label="Move. Play. Repeat.">
            <span>Move</span>
            <span>Play</span>
            <span>Repeat</span>
          </div>
          <span className="hero-visual-index">ROA / 001</span>
        </div>
        <a className="hero-scroll" href="#first-game">
          <span>Scroll to explore</span>
          <span aria-hidden="true">↓</span>
        </a>
      </section>

      <div className="ticker" aria-label="Independent games, made to be shared">
        <div className="ticker-track" aria-hidden="true">
          <span>Independent by nature</span>
          <i />
          <span>Made for together</span>
          <i />
          <span>Play is the point</span>
          <i />
          <span>Independent by nature</span>
          <i />
          <span>Made for together</span>
          <i />
          <span>Play is the point</span>
          <i />
        </div>
      </div>

      <section className="featured-section section-space" id="first-game">
        <div className="shell">
          <div className="section-topline">
            <p className="eyebrow">01 / First game</p>
            <p className="section-note">The beginning of a growing collection</p>
          </div>
          <div className="featured-grid">
            <div className="featured-copy">
              <p className="eyebrow accent-text">{game.genre}</p>
              <h2 className="display-title">
                Make room
                <br />
                for <em>mayhem.</em>
              </h2>
              <p className="body-copy">{game.description}</p>
              <ul className="feature-points">
                <li>Quick rounds, good company</li>
                <li>Our first game, not our last idea</li>
              </ul>
              <Link className="button button-light" href="/games/">
                Meet Move Your Butt <span aria-hidden="true">↗</span>
              </Link>
              <p className="availability-note">{game.availabilityNote}</p>
            </div>
            <div className="featured-aside">
              <span className="vertical-note">A LITTLE LESS SITTING / A LOT MORE PLAYING</span>
              <div className="featured-wordmark" aria-hidden="true">
                <span>MOVE</span>
                <span>YOUR</span>
                <span>BUTT<span className="accent">!</span></span>
              </div>
              <span className="featured-aside-index">MYB — 001</span>
            </div>
          </div>
        </div>
      </section>

      <section className="studio-section section-space">
        <div className="shell studio-layout">
          <div className="studio-heading">
            <p className="eyebrow">A studio for play</p>
            <h2 className="display-title">
              Good games
              <br />
              make <em>good stories.</em>
            </h2>
          </div>
          <div className="studio-copy">
            <p className="body-copy">
              RoA Interactive is an independent game studio focused on
              entertaining, memorable experiences. We bring creativity,
              thoughtful technology, and care for the player to every idea we
              build.
            </p>
            <Link className="text-link" href="/about/">
              Get to know the studio <span aria-hidden="true">→</span>
            </Link>
          </div>
          <div className="principle-row">
            <article className="principle">
              <span className="principle-number">01</span>
              <h3>Play first</h3>
              <p>Start with the feeling we want players to carry with them.</p>
            </article>
            <article className="principle">
              <span className="principle-number">02</span>
              <h3>Make it matter</h3>
              <p>Give every interaction a reason to be there.</p>
            </article>
            <article className="principle">
              <span className="principle-number">03</span>
              <h3>Better together</h3>
              <p>Create room for connection, competition, and shared laughs.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="future-section section-space">
        <div className="shell future-inner">
          <div>
            <p className="eyebrow">A growing shelf</p>
            <h2 className="display-title">
              One game now.
              <br />
              <em>More worlds ahead.</em>
            </h2>
          </div>
          <div className="future-card">
            <span className="future-card-index">ROA / 001</span>
            <span className="future-card-mark" aria-hidden="true">
              +
            </span>
            <p>New ideas get their own space here when they are ready.</p>
          </div>
          <Link className="button button-outline" href="/games/">
            Browse our games <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>

      <section className="contact-banner">
        <div className="shell contact-banner-inner">
          <p className="eyebrow">Players · partners · fellow makers</p>
          <h2 className="display-title">
            Have a good
            <br />
            <em>idea in mind?</em>
          </h2>
          <Link className="button button-primary" href="/contact/">
            Start a conversation <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>
    </>
  );
}
