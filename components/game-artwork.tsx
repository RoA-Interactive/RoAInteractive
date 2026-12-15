import Image from "next/image";
import { games } from "@/lib/site-config";
import type { Game } from "@/lib/site-config";

type GameArtworkProps = {
  game: Game;
  index?: number;
  priority?: boolean;
};

export function GameArtwork({
  game,
  index = 0,
  priority = false,
}: GameArtworkProps) {
  return (
    <div className="game-artwork">
      <Image
        className="game-artwork-image"
        src={game.artwork}
        alt={game.artworkAlt}
        fill
        priority={priority}
        sizes="(max-width: 760px) 100vw, 55vw"
      />
      <div className="artwork-topline">
        <span>RoA Interactive presents</span>
        <span>
          {String(index + 1).padStart(2, "0")} /{" "}
          {String(games.length).padStart(2, "0")}
        </span>
      </div>
      <div className="artwork-caption">
        <span className="artwork-caption-kicker">
          {index === 0 ? "First game" : `Game ${index + 1}`}
        </span>
        <span className="artwork-caption-title">{game.title}</span>
      </div>
      <span className="artwork-placeholder-note">Concept artwork · placeholder</span>
    </div>
  );
}
