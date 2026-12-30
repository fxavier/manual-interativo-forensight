import recortes from "./recortes.json";

/** Um retângulo: esquerda, topo, largura e altura. */
export type Box = readonly [number, number, number, number];
/** Como se vê uma captura no palco: onde fica o canto dela e a que escala. */
export interface View {
  x: number;
  y: number;
  scale: number;
}

const sizes = recortes.sizes as unknown as Record<string, [number, number]>;
const places = recortes.places as unknown as Record<string, Box>;

export const sizeOf = (shot: string): [number, number] => sizes[shot] ?? [1280, 800];
export const placeOf = (shot: string, at: string | undefined): Box | undefined =>
  at === undefined ? undefined : places[`${shot}|${at}`];

/** A captura inteira, ao meio do palco. */
export function whole([w, h]: readonly [number, number], width: number, height: number): View {
  const scale = Math.min(width / w, height / h);
  return { x: (width - w * scale) / 2, y: (height - h * scale) / 2, scale };
}

/** Perto do que se aponta, sem sair da captura e sem a ampliar mais do que ela aguenta. */
export function closeUp(size: readonly [number, number], box: Box, width: number, height: number): View {
  const [w, h] = size;
  const [x, y, bw, bh] = box;
  const least = whole(size, width, height).scale;
  const wanted = Math.min((width * 0.84) / bw, (height * 0.68) / bh);
  const scale = Math.max(least, Math.min(wanted, Math.max(least * 1.9, 1.15)));
  const slide = (stage: number, full: number, middle: number) =>
    full <= stage ? (stage - full) / 2 : Math.min(0, Math.max(stage - full, stage / 2 - middle));
  return {
    x: slide(width, w * scale, (x + bw / 2) * scale),
    y: slide(height, h * scale, (y + bh / 2) * scale),
    scale,
  };
}

/** Onde o que se aponta fica no palco. */
export const onStage = ([x, y, w, h]: Box, view: View): Box => [
  view.x + x * view.scale,
  view.y + y * view.scale,
  w * view.scale,
  h * view.scale,
];
