import { useEffect, useMemo, useRef, useState } from "react";
import { search, type Hit } from "./lookup";

const addressOf = (hit: Hit) => `#${hit.place.topic.id}${hit.step === undefined ? "" : `-passo-${hit.step + 1}`}`;

export function Search({ onClose }: { onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState("");
  const [chosen, setChosen] = useState(0);
  const hits = useMemo(() => search(query), [query]);
  useEffect(() => dialog.current?.showModal(), []);
  useEffect(() => document.getElementById(`hit-${chosen}`)?.scrollIntoView({ block: "nearest" }), [chosen]);

  const press = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") setChosen(Math.min(hits.length - 1, chosen + 1));
    else if (e.key === "ArrowUp") setChosen(Math.max(0, chosen - 1));
    else if (e.key === "Enter") {
      const hit = hits[chosen];
      if (!hit) return;
      location.hash = addressOf(hit);
      dialog.current?.close();
    } else return;
    e.preventDefault();
  };

  return (
    <dialog
      ref={dialog}
      className="search"
      aria-label="Procurar no manual"
      onClose={onClose}
      onClick={(e) => e.target === dialog.current && dialog.current.close()}
    >
      <div>
        <input
          type="search"
          role="combobox"
          aria-expanded={hits.length > 0}
          aria-controls="hits"
          aria-activedescendant={hits.length > 0 ? `hit-${chosen}` : undefined}
          aria-label="Procurar no manual"
          placeholder="O que quer fazer?"
          value={query}
          autoFocus
          onKeyDown={press}
          onChange={(e) => {
            setQuery(e.target.value);
            setChosen(0);
          }}
        />
        <ul id="hits" role="listbox" aria-label="Resultados">
          {hits.map((hit, i) => (
            <li key={i} id={`hit-${i}`} role="option" aria-selected={i === chosen}>
              <a href={addressOf(hit)} tabIndex={-1} onClick={() => dialog.current?.close()} onMouseMove={() => setChosen(i)}>
                <strong>{hit.place.topic.title}</strong>
                {hit.step !== undefined && <span className="step-number">Passo {hit.step + 1}</span>}
                <span className="line">{hit.text}</span>
              </a>
            </li>
          ))}
        </ul>
        {hits.length === 0 && (
          <p>{query.trim() ? "Nada com essas palavras. Experimente uma só." : "Por exemplo: WhatsApp, código de recuperação, disco cheio."}</p>
        )}
      </div>
    </dialog>
  );
}
