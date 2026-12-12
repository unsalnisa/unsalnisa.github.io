import { memo, type ReactElement } from "react";
import data from "../data/bitloreSprites.json";

// Original BitLore sprites: each letter is a colour from the game's palette, '.' is empty.
const palette = data.palette as Record<string, string>;
const sprites = data.sprites as Record<string, string[]>;
export type SpriteName = keyof typeof data.sprites;

function PixelSprite({ name, scale = 4, className = "", title, flip = false }: { name: SpriteName; scale?: number; className?: string; title?: string; flip?: boolean }) {
  const rows = sprites[name];
  const w = rows[0].length;
  const h = rows.length;
  const rects: ReactElement[] = [];
  rows.forEach((row, y) => {
    let x = 0;
    while (x < w) {
      const c = row[x];
      if (c === ".") { x++; continue; }
      let run = 1;
      while (x + run < w && row[x + run] === c) run++;
      rects.push(<rect key={`${x}-${y}`} x={x} y={y} width={run} height={1} fill={palette[c] ?? "#000"} />);
      x += run;
    }
  });
  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      width={w * scale}
      height={h * scale}
      shapeRendering="crispEdges"
      className={className}
      style={flip ? { transform: "scaleX(-1)" } : undefined}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      {rects}
    </svg>
  );
}

export default memo(PixelSprite);
