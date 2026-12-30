import { useEffect, useRef, useState } from "react";
import { placeOf } from "./camera";
import { Icon } from "./Icon";
import { imageOf, Stage, Tent } from "./Stage";
import { Inline } from "./Blocks";
import type { Step } from "./types";

const readingTime = (step: Step) => 2600 + (step.title.length + step.text.length) * 45;

const verb = { click: "Carregar", type: "Escrever", look: "Ver" } as const;

/** A visita guiada de um tema: o palco, os passos e os comandos. */
export function Tour({
  steps,
  at,
  onStep,
  playing,
  onPlaying,
  loop = false,
  keys = true,
}: {
  steps: Step[];
  at: number;
  onStep: (next: number) => void;
  playing: boolean;
  onPlaying: (next: boolean) => void;
  loop?: boolean;
  keys?: boolean;
}) {
  const [near, setNear] = useState(true);
  const [large, setLarge] = useState(false);
  const [all, setAll] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const list = useRef<HTMLOListElement>(null);
  const step = steps[at] ?? steps[0];
  const final = at >= steps.length - 1;

  useEffect(() => {
    if (!playing || !step) return;
    const timer = setTimeout(() => {
      if (!final) onStep(at + 1);
      else if (loop) onStep(0);
      else onPlaying(false);
    }, readingTime(step));
    return () => clearTimeout(timer);
  }, [playing, at, step, final, loop, onStep, onPlaying]);

  // O ecrã seguinte já está em memória quando se avança.
  useEffect(() => {
    const next = steps[at + 1];
    if (next) new Image().src = imageOf(next.shot);
  }, [steps, at]);

  useEffect(() => {
    if (!keys) return;
    const press = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      if (e.altKey || e.ctrlKey || e.metaKey || target.closest("input, select, textarea, dialog:not(.large)")) return;
      if (e.key === "ArrowRight" && at < steps.length - 1) onStep(at + 1);
      else if (e.key === "ArrowLeft" && at > 0) onStep(at - 1);
      else return;
      e.preventDefault();
      onPlaying(false);
    };
    addEventListener("keydown", press);
    return () => removeEventListener("keydown", press);
  }, [keys, at, steps.length, onStep, onPlaying]);

  useEffect(() => {
    if (large) dialog.current?.showModal();
  }, [large]);

  // Mantém o passo atual à vista na lista, sem mexer na página.
  useEffect(() => {
    const box = list.current;
    const item = box?.children[at] as HTMLElement | undefined;
    if (box && item) box.scrollTo({ top: item.offsetTop - box.clientHeight / 3, behavior: "smooth" });
  }, [at]);

  if (!step) return null;
  const go = (next: number) => {
    onPlaying(false);
    onStep(next);
  };
  const start = () => {
    if (!playing && final) onStep(0);
    onPlaying(!playing);
  };

  const controls = (
    <div className="controls">
      <button type="button" className="play" onClick={start}>
        <Icon name={playing ? "pause" : "play"} />
        {playing ? "Parar" : final ? "Rever" : "Reproduzir"}
      </button>
      <button type="button" className="round" onClick={() => go(at - 1)} disabled={at === 0} aria-label="Passo anterior" title="Passo anterior (tecla ←)">
        <Icon name="left" />
      </button>
      <button type="button" className="round" onClick={() => go(at + 1)} disabled={final} aria-label="Passo seguinte" title="Passo seguinte (tecla →)">
        <Icon name="right" />
      </button>
      <span className="spacer" />
      <button type="button" className="round" aria-pressed={!near} onClick={() => setNear(!near)} disabled={!placeOf(step.shot, step.at)} aria-label="Ver o ecrã inteiro" title="Ver o ecrã inteiro">
        <Icon name="fit" />
      </button>
      <button type="button" className="round" onClick={() => (large ? dialog.current?.close() : setLarge(true))} aria-label={large ? "Reduzir" : "Ampliar"} title={large ? "Reduzir (Esc)" : "Ampliar"}>
        <Icon name={large ? "shrink" : "grow"} />
      </button>
    </div>
  );
  const ruler = (
    <div className="ruler" role="group" aria-label="Passos">
      {steps.map((s, i) => (
        <button
          type="button"
          key={i}
          className={i < at ? "done" : i === at ? "now" : ""}
          aria-current={i === at ? "step" : undefined}
          aria-label={`Passo ${i + 1}: ${s.title}`}
          title={s.title}
          onClick={() => go(i)}
        >
          {i === at && playing && <i style={{ animationDuration: `${readingTime(s)}ms` }} />}
          <span>{i + 1}</span>
        </button>
      ))}
    </div>
  );
  const picture = (
    <div className="picture">
      <Stage step={step} number={at + 1} near={near} />
      {ruler}
      {controls}
    </div>
  );

  return (
    <section className={all ? "tour all" : "tour"} aria-label="Passo a passo">
      {large ? <div className="picture away">O passo a passo está ampliado.</div> : picture}
      <ol className="steps" ref={list}>
        {steps.map((s, i) => (
          <li key={i} className={i === at ? "now" : i < at ? "done" : ""}>
            <button type="button" onClick={() => go(i)} aria-current={i === at ? "step" : undefined}>
              <Tent>{i + 1}</Tent>
              <span className="what">
                <strong>{s.title}</strong>
                <span className="more">
                  <span>
                    <Inline text={s.text} />
                    {s.act && s.act !== "look" && <em>{verb[s.act]}</em>}
                  </span>
                </span>
              </span>
            </button>
          </li>
        ))}
      </ol>
      {steps.length > 1 && (
        <button type="button" className="all-steps" aria-expanded={all} onClick={() => setAll(!all)}>
          {all ? "Mostrar só o passo atual" : `Ver os ${steps.length} passos`}
        </button>
      )}
      {large && (
        <dialog ref={dialog} className="large" onClose={() => setLarge(false)} aria-label="Passo a passo ampliado">
          {picture}
          <p className="caption" aria-live="polite">
            <strong>{step.title}.</strong> <Inline text={step.text} />
          </p>
        </dialog>
      )}
    </section>
  );
}
