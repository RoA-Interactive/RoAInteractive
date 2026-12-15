import Link from "next/link";
import { GameArtwork } from "@/components/game-artwork";
import { games } from "@/lib/site-config";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata(
  "Our games",
  "Explore games from RoA Interactive, starting with Move Your Butt, our multiplayer party game.",
  "/games/",
);

export default function GamesPage() {
  return (
    <div className="page-shell shell">
      <header className="page-hero">
        <p className="eyebrow">The RoA collection / 01</p>
        <h1 className="page-title">
          Games to get
          <br />
          <em>everyone playing.</em>
        </h1>
        <p className="page-intro">
          We make interactive experiences with people at the center. Here&apos;s
          our first one.
        </p>
      </header>

      {games.map((game, index) => (
        <section className="game-detail" id={game.slug} key={game.slug}>
          <div className="game-detail-art">
            <GameArtwork game={game} index={index} priority={index === 0} />
          </div>
          <div className="game-detail-copy">
            <p className="eyebrow accent-text">
              {String(index + 1).padStart(2, "0")} /{" "}
              {index === 0 ? "First game" : "RoA game"}
            </p>
            <h2 className="display-title">{game.title}</h2>
            <p className="game-tagline">{game.tagline}</p>
            <p className="body-copy">{game.description}</p>
            <dl className="game-facts">
              <div>
                <dt>Genre</dt>
                <dd>{game.genre}</dd>
              </div>
              <div>
                <dt>Platforms</dt>
                <dd>
                  {game.platforms.length > 0
                    ? game.platforms.join(", ")
                    : "To be confirmed"}
                </dd>
              </div>
            </dl>
            <div className="store-links">
              {game.storeLinks.length > 0 ? (
                game.storeLinks.map((store) => (
                  <a
                    className="button button-primary"
                    href={store.href}
                    key={store.href}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {store.label} <span aria-hidden="true">↗</span>
                  </a>
                ))
              ) : (
                <p className="availability-note">{game.availabilityNote}</p>
              )}
            </div>
            <Link className="text-link" href="/contact/">
              Talk to us about the game <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>
      ))}

      <section className="games-note">
        <span className="games-note-mark" aria-hidden="true">
          +
        </span>
        <div>
          <p className="eyebrow">The collection keeps growing</p>
          <h2>Every game gets its own story.</h2>
          <p className="body-copy">
            This page is made to grow with RoA Interactive. Future releases will
            have a place here when they are ready to share.
          </p>
        </div>
      </section>
    </div>
  );
}
