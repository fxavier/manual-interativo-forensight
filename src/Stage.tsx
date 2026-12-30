import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { closeUp, onStage, placeOf, sizeOf, whole, type View } from "./camera";
import { calm } from "./store";
import type { Step } from "./types";

export const imageOf = (shot: string) => `./ecras/${shot}.webp`;

interface Layer {
  shot: string;
  view: View;
}

const transformOf = (v: View) => `translate(${v.x}px, ${v.y}px) scale(${v.scale})`;

/** Uma tenda amarela numerada, como as que marcam vestígios. */
export function Tent({ children }: { children: React.ReactNode }) {
  return (
    <span className="tent" aria-hidden="true">
      <svg viewBox="0 0 40 38" focusable="false">
        <path className="tent-side" d="M31 3 39 35 33 37 28 5z" />
        <path className="tent-face" d="M9 3h22l5 34H4z" />
      </svg>
      <b>{children}</b>
    </span>
  );
}

/** Mostra a captura de um passo, aproxima-se do que ele aponta e põe-lhe a tenda com o número. */
export function Stage({ step, number, near }: { step: Step; number: number; near: boolean }) {
  const frame = useRef<HTMLDivElement>(null);
  const [[width, height], setSize] = useState([0, 0]);
  const [arrived, setArrived] = useState<string>();
  const [behind, setBehind] = useState<Layer>();
  const last = useRef<Layer>(undefined);

  useLayoutEffect(() => {
    const node = frame.current;
    if (!node) return;
    const measure = () => setSize([node.clientWidth, node.clientHeight]);
    measure();
    const watcher = new ResizeObserver(measure);
    watcher.observe(node);
    return () => watcher.disconnect();
  }, []);

  // Um ecrã novo vê-se primeiro inteiro, para se saber onde se está. Só depois a câmara se aproxima.
  useEffect(() => {
    if (arrived === step.shot) return;
    if (last.current && last.current.shot !== step.shot) setBehind(last.current);
    const timer = setTimeout(() => setArrived(step.shot), calm() ? 0 : 750);
    return () => clearTimeout(timer);
  }, [step.shot, arrived]);

  const size = sizeOf(step.shot);
  const box = placeOf(step.shot, step.at);
  const ready = arrived === step.shot;
  const view = width === 0 ? undefined : ready && near && box ? closeUp(size, box, width, height) : whole(size, width, height);
  useEffect(() => {
    if (view && ready) last.current = { shot: step.shot, view };
  });

  const spot = view && box && onStage(box, view);
  const pad = 5;
  const act = step.act ?? "look";
  const tent = 40;
  // Num campo, a tenda fica ao lado, para não tapar a etiqueta que está por cima dele.
  const beside = spot !== undefined && step.at?.startsWith("i:") === true && spot[0] - tent - 8 > 0;
  const above = spot !== undefined && spot[1] - tent - 6 > 0;
  return (
    <div className="stage" ref={frame}>
      {behind && behind.shot !== step.shot && (
        <img
          key={`behind-${behind.shot}`}
          className="shot"
          src={imageOf(behind.shot)}
          width={sizeOf(behind.shot)[0]}
          height={sizeOf(behind.shot)[1]}
          style={{ transform: transformOf(behind.view) }}
          alt=""
        />
      )}
      {view && (
        <img
          key={step.shot}
          className="shot front"
          src={imageOf(step.shot)}
          width={size[0]}
          height={size[1]}
          style={{ transform: transformOf(view) }}
          alt={`Ecrã do ForenSight: ${step.title}`}
        />
      )}
      {spot && (
        <>
          <div
            className={ready ? "spot on" : "spot"}
            style={{
              transform: `translate(${spot[0] - pad}px, ${spot[1] - pad}px)`,
              width: spot[2] + pad * 2,
              height: spot[3] + pad * 2,
            }}
          />
          <div
            className={ready ? "marker on" : "marker"}
            style={{
              transform: `translate(${beside ? spot[0] - tent - 8 : Math.max(4, Math.min(width - tent - 4, spot[0] - 12))}px, ${
                beside
                  ? Math.max(4, Math.min(height - tent - 4, spot[1] + spot[3] / 2 - tent / 2))
                  : above
                    ? spot[1] - tent - 4
                    : Math.min(height - tent - 4, spot[1] + spot[3] + 8)
              }px)`,
            }}
          >
            <span key={`${step.shot}-${number}`} className="drop">
              <Tent>{number}</Tent>
            </span>
          </div>
          <div
            className={ready && act !== "look" ? `pointer on ${act}` : "pointer"}
            style={{
              transform: `translate(${spot[0] + Math.min(spot[2] * 0.7, spot[2] - 8)}px, ${spot[1] + Math.min(spot[3] * 0.6, 60)}px)`,
            }}
          >
            {act !== "look" && <i key={`${step.shot}-${number}`} className="ripple" />}
            {act === "type" ? (
              <svg viewBox="0 0 24 24" className="beam">
                <path d="M8 3c2.5 0 4 1 4 2.5v13c0 1.5-1.5 2.5-4 2.5M16 3c-2.5 0-4 1-4 2.5v13c0 1.5 1.5 2.5 4 2.5" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" className="arrow">
                <path d="M4 2v17l4.5-4 3 7 3-1.3-3-6.9h6z" />
              </svg>
            )}
          </div>
        </>
      )}
    </div>
  );
}
