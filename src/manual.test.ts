import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { closeUp, onStage, placeOf, sizeOf, whole } from "./camera";
import { chapters, roleNames, startFor } from "./content";
import { parseHash, placeOfTopic, places, search } from "./lookup";

const steps = places.flatMap(({ topic }) => (topic.tour ?? []).map((step, i) => ({ topic, step, i })));

describe("o conteúdo", () => {
  it("não repete endereços", () => {
    const ids = places.map((p) => p.topic.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
  it("tem todas as capturas que usa", () => {
    const shots = [...steps.map((s) => s.step.shot), ...chapters.map((c) => c.cover)];
    expect(shots.filter((shot) => !existsSync(`public/ecras/${shot}.webp`))).toEqual([]);
  });
  it("só aponta para sítios que existem dentro da captura", () => {
    const wrong = steps.filter(({ step }) => {
      if (step.at === undefined) return false;
      const box = placeOf(step.shot, step.at);
      const [w, h] = sizeOf(step.shot);
      return !box || box[2] <= 0 || box[3] <= 0 || box[0] < -1 || box[1] < -1 || box[0] + box[2] > w + 1 || box[1] + box[3] > h + 1;
    });
    expect(wrong.map(({ topic, i }) => `${topic.id} ${i + 1}`)).toEqual([]);
  });
  it("só tem ligações para temas que existem", () => {
    const links = [...JSON.stringify(chapters).matchAll(/\[\[([^|\]]+)\|/g)].map((m) => m[1] ?? "");
    expect(links.length).toBeGreaterThan(5);
    expect([...links, ...Object.values(startFor).flat()].filter((id) => !placeOfTopic(id))).toEqual([]);
  });
  it("só manda cada perfil para o que ele pode fazer", () => {
    for (const role of Object.keys(roleNames) as (keyof typeof roleNames)[])
      for (const id of startFor[role]) {
        const roles = placeOfTopic(id)?.topic.roles;
        expect(!roles || roles.includes(role), `${role}: ${id}`).toBe(true);
      }
  });
});

describe("a câmara", () => {
  it("nunca mostra para fora da captura, e tem sempre o que aponta à vista", () => {
    for (const [width, height] of [[640, 400], [340, 213], [1500, 900]] as const)
      for (const { step, topic } of steps) {
        const box = placeOf(step.shot, step.at);
        if (!box) continue;
        const size = sizeOf(step.shot);
        const view = closeUp(size, box, width, height);
        expect(view.scale).toBeGreaterThanOrEqual(whole(size, width, height).scale - 1e-9);
        const [x, y, w, h] = onStage(box, view);
        const name = `${topic.id}: ${step.title}`;
        expect(x, name).toBeGreaterThan(-1);
        expect(y, name).toBeGreaterThan(-1);
        expect(x + w, name).toBeLessThan(width + 1);
        expect(y + h, name).toBeLessThan(height + 1);
      }
  });
});

describe("a pesquisa e os endereços", () => {
  it("encontra sem acentos, e põe primeiro o tema com esse título", () => {
    expect(search("codigo recuperacao").length).toBeGreaterThan(0);
    expect(search("criar um caso")[0]?.place.topic.id).toBe("criar-caso");
    expect(search("disco cheio")[0]?.place.topic.id).toBe("problemas");
    expect(search("zzzz")).toEqual([]);
  });
  it("abre um tema, ou um passo dele", () => {
    expect(parseHash("#criar-caso")).toEqual({ id: "criar-caso", step: 0 });
    expect(parseHash("#criar-caso-passo-3")).toEqual({ id: "criar-caso", step: 2 });
    expect(parseHash("#nao-existe")).toBeUndefined();
    expect(parseHash("")).toBeUndefined();
  });
});
