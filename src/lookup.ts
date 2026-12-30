import { chapters, roleNames } from "./content";
import type { Block, Chapter, Topic } from "./types";

export interface Place {
  chapter: Chapter;
  number: number;
  topic: Topic;
}

/** Todos os temas, pela ordem do manual. */
export const places: Place[] = chapters.flatMap((chapter, i) =>
  chapter.topics.map((topic) => ({ chapter, number: i + 1, topic })),
);

export const placeOfTopic = (id: string) => places.find((p) => p.topic.id === id);

/** Um endereço é `#tema` ou `#tema-passo-3`. */
export function parseHash(hash: string): { id: string; step: number } | undefined {
  const [, id, step] = /^#(.+?)(?:-passo-(\d+))?$/.exec(hash) ?? [];
  return id !== undefined && placeOfTopic(id) ? { id, step: Math.max(0, Number(step ?? 1) - 1) } : undefined;
}

export const plain = (text: string) => text.replace(/\[\[[^|\]]+\|([^\]]+)\]\]/g, "$1").replace(/\*\*|`/g, "");

const fold = (text: string) =>
  text
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase();

function textsOf(block: Block): string[] {
  switch (block.kind) {
    case "p":
    case "h":
    case "warn":
    case "code":
      return [block.text];
    case "ul":
    case "ol":
    case "check":
      return block.items;
    case "table":
      return block.rows.map((r) => r.join(": "));
    case "find":
      return block.rows.map((r) => r.join(": "));
    case "utc":
      return ["Converter uma hora UTC para a hora de Maputo"];
    case "roles":
      return ["Permissões de cada perfil: " + Object.values(roleNames).join(", ")];
  }
}

export interface Hit {
  place: Place;
  /** O passo onde está, se for num passo. */
  step?: number;
  text: string;
}

interface Entry extends Hit {
  folded: string;
  weight: number;
}

const index: Entry[] = places.flatMap((place) => {
  const entry = (text: string, weight: number, step?: number): Entry => ({
    place,
    text: plain(text),
    folded: fold(`${place.topic.title} ${plain(text)}`),
    weight,
    ...(step === undefined ? {} : { step }),
  });
  return [
    { ...entry(place.topic.intro, 3), folded: fold(place.topic.title) },
    entry(place.topic.intro, 2),
    ...(place.topic.tour ?? []).map((s, i) => entry(`${s.title}. ${s.text}`, 1, i)),
    ...(place.topic.body ?? []).flatMap(textsOf).map((t) => entry(t, 0)),
  ];
});

/** O que tem todas as palavras, com ou sem acentos: primeiro os temas, depois os passos, e no máximo dois por tema. */
export function search(query: string, limit = 12): Hit[] {
  const words = fold(query).split(/\s+/).filter(Boolean);
  if (words.length === 0) return [];
  const count = new Map<string, number>();
  return index
    .filter((e) => words.every((w) => e.folded.includes(w)))
    .sort((a, b) => b.weight - a.weight)
    .filter((e) => {
      const seen = count.get(e.place.topic.id) ?? 0;
      count.set(e.place.topic.id, seen + 1);
      // A introdução só aparece uma vez, tenha sido encontrada pelo título ou pelo texto.
      return seen === 0 || (seen === 1 && e.weight < 2);
    })
    .slice(0, limit);
}

export const matches = (text: string, query: string) =>
  fold(query)
    .split(/\s+/)
    .every((w) => fold(plain(text)).includes(w));
