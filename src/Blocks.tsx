import { Fragment, useId, useState, type ReactNode } from "react";
import { permissions, roleNames } from "./content";
import { Icon } from "./Icon";
import { matches } from "./lookup";
import { useStored } from "./store";
import type { Block, Role } from "./types";

/** Texto com `**negrito**`, `` `código` `` e `[[tema|ligação]]`. */
export function Inline({ text }: { text: string }) {
  const parts: ReactNode[] = text.split(/(\*\*[^*]+\*\*|`[^`]+`|\[\[[^\]]+\]\])/).map((part, i) => {
    if (part.startsWith("**")) return <strong key={i}>{part.slice(2, -2)}</strong>;
    if (part.startsWith("`")) return <code key={i}>{part.slice(1, -1)}</code>;
    if (part.startsWith("[[")) {
      const [id = "", label] = part.slice(2, -2).split("|");
      return (
        <a key={i} href={`#${id}`}>
          {label}
        </a>
      );
    }
    return <Fragment key={i}>{part}</Fragment>;
  });
  return <>{parts}</>;
}

function Checklist({ id, items }: { id: string; items: string[] }) {
  const [done, setDone] = useStored<number[]>(`lista-${id}`, []);
  return (
    <ul className="checklist">
      {items.map((item, i) => (
        <li key={i}>
          <label>
            <input
              type="checkbox"
              checked={done.includes(i)}
              onChange={() => setDone((now) => (now.includes(i) ? now.filter((n) => n !== i) : [...now, i]))}
            />
            <span>{item}</span>
          </label>
        </li>
      ))}
    </ul>
  );
}

function Finder({ label, rows }: { label: string; rows: [string, string][] }) {
  const [query, setQuery] = useState("");
  const id = useId();
  const found = rows.filter((r) => matches(r.join(" "), query));
  return (
    <div className="finder">
      <label htmlFor={id}>{label}</label>
      <input id={id} type="search" value={query} onChange={(e) => setQuery(e.target.value)} />
      <div aria-live="polite">
        {found.length === 0 && <p>Nada com essas palavras. Experimente uma só, ou parte dela.</p>}
      </div>
      <dl>
        {found.map(([term, text]) => (
          <div key={term}>
            <dt>{term}</dt>
            <dd>
              <Inline text={text} />
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function UtcClock() {
  const [time, setTime] = useState("22:30");
  const id = useId();
  const [hours = NaN, minutes = NaN] = time.split(":").map(Number);
  const known = Number.isFinite(hours) && Number.isFinite(minutes);
  const local = `${String((hours + 2) % 24).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;
  return (
    <div className="utc">
      <label htmlFor={id}>Hora no ecrã, em UTC</label>
      <input id={id} type="time" value={time} onChange={(e) => setTime(e.target.value)} />
      <output htmlFor={id}>
        {known ? (
          <>
            <b>{local}</b> em Maputo{hours + 2 >= 24 && ", já no dia seguinte"}
          </>
        ) : (
          "Escreva uma hora."
        )}
      </output>
    </div>
  );
}

function Permissions({ role }: { role: Role | undefined }) {
  const roles = Object.keys(roleNames) as Role[];
  return (
    <div className="wide">
      <table className="permissions">
        <thead>
          <tr>
            <th scope="col">Ação</th>
            {roles.map((r) => (
              <th scope="col" key={r} className={r === role ? "mine" : ""}>
                {roleNames[r]}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {permissions.map(([action, who]) => (
            <tr key={action}>
              <th scope="row">{action}</th>
              {roles.map((r) => (
                <td key={r} className={r === role ? "mine" : ""}>
                  {who.includes(r) ? (
                    <>
                      <Icon name="tick" />
                      <span className="hidden">Sim</span>
                    </>
                  ) : (
                    <span className="hidden">Não</span>
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function One({ block, role }: { block: Block; role: Role | undefined }) {
  switch (block.kind) {
    case "p":
      return (
        <p>
          <Inline text={block.text} />
        </p>
      );
    case "h":
      return <h2>{block.text}</h2>;
    case "ul":
    case "ol": {
      const List = block.kind;
      return (
        <List>
          {block.items.map((item, i) => (
            <li key={i}>
              <Inline text={item} />
            </li>
          ))}
        </List>
      );
    }
    case "warn":
      return (
        <div className="warn" role="note">
          <Icon name="warn" />
          <p>
            <Inline text={block.text} />
          </p>
        </div>
      );
    case "table":
      return (
        <div className="wide">
          <table>
            <thead>
              <tr>
                {block.head.map((cell) => (
                  <th scope="col" key={cell}>
                    {cell}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, i) => (
                <tr key={i}>
                  {row.map((cell, j) => (
                    <td key={j}>
                      <Inline text={cell} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "code":
      return <pre tabIndex={0}>{block.text}</pre>;
    case "check":
      return <Checklist id={block.id} items={block.items} />;
    case "find":
      return <Finder label={block.label} rows={block.rows} />;
    case "utc":
      return <UtcClock />;
    case "roles":
      return <Permissions role={role} />;
  }
}

export function Blocks({ blocks, role }: { blocks: Block[]; role: Role | undefined }) {
  return (
    <div className="prose">
      {blocks.map((block, i) => (
        <One key={i} block={block} role={role} />
      ))}
    </div>
  );
}
