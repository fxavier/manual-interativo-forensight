import { useCallback, useEffect, useState } from "react";
import { flushSync } from "react-dom";
import { Blocks, Inline } from "./Blocks";
import { chapters, roleNames, startFor } from "./content";
import { Icon } from "./Icon";
import logo from "./logo-dark.png";
import { parseHash, placeOfTopic, places, type Place } from "./lookup";
import { Search } from "./Search";
import { imageOf, Tent } from "./Stage";
import { calm, useStored } from "./store";
import { Tour } from "./Tour";
import type { Role, Topic } from "./types";

const roles = Object.keys(roleNames) as Role[];
const forRole = (topic: Topic, role: Role | undefined) => !role || !topic.roles || topic.roles.includes(role);

/** Troca de página com uma transição, se o navegador a souber fazer e a pessoa não a tiver desligado. */
function swap(change: () => void) {
  if (calm() || !("startViewTransition" in document)) change();
  else document.startViewTransition(() => flushSync(change));
}

export function App() {
  const [route, setRoute] = useState(() => parseHash(location.hash));
  const [role, setRole] = useStored<Role | "">("perfil", "");
  const [seen, setSeen] = useStored<string[]>("vistos", []);
  const [searching, setSearching] = useState(false);
  const [menu, setMenu] = useState(false);
  const mine = role === "" ? undefined : role;
  const place = route && placeOfTopic(route.id);

  useEffect(() => {
    const change = () => {
      const next = parseHash(location.hash);
      swap(() => {
        setRoute(next);
        setMenu(false);
        scrollTo(0, 0);
      });
    };
    const press = (e: KeyboardEvent) => {
      const typing = (e.target as HTMLElement).closest("input, select, textarea");
      if ((e.key.toLowerCase() === "k" && (e.ctrlKey || e.metaKey)) || (e.key === "/" && !typing)) {
        e.preventDefault();
        setSearching(true);
      } else if (e.key === "Escape") setMenu(false);
    };
    addEventListener("hashchange", change);
    addEventListener("keydown", press);
    return () => {
      removeEventListener("hashchange", change);
      removeEventListener("keydown", press);
    };
  }, []);

  const markSeen = useCallback((id: string) => setSeen((now) => (now.includes(id) ? now : [...now, id])), [setSeen]);

  return (
    <div className={menu ? "app menu-open" : "app"}>
      <a className="skip" href="#conteudo" onClick={(e) => { e.preventDefault(); document.getElementById("conteudo")?.focus(); }}>
        Saltar para o conteúdo
      </a>
      <header className="top">
        <button type="button" className="round" onClick={() => setMenu(!menu)} aria-expanded={menu} aria-label="Índice">
          <Icon name={menu ? "close" : "menu"} />
        </button>
        <a href="#" aria-label="Início do manual">
          <img src={logo} alt="ForenSight" width="118" height="36" />
        </a>
        <button type="button" className="round" onClick={() => setSearching(true)} aria-label="Procurar no manual">
          <Icon name="search" />
        </button>
      </header>
      <Sidebar place={place} role={mine} onRole={setRole} seen={seen} onSearch={() => setSearching(true)} />
      <div className="veil" onClick={() => setMenu(false)} />
      <main id="conteudo" tabIndex={-1}>
        {place && route ? (
          <TopicPage key={`${route.id}-${route.step}`} place={place} first={route.step} role={mine} onSeen={markSeen} />
        ) : (
          <Home role={mine} onRole={setRole} />
        )}
        <footer className="copy">© {new Date().getFullYear()} Todos os direitos reservados: Xavier Francisco Nhagumbe</footer>
      </main>
      {searching && <Search onClose={() => setSearching(false)} />}
    </div>
  );
}

function Sidebar({
  place,
  role,
  onRole,
  seen,
  onSearch,
}: {
  place: Place | undefined;
  role: Role | undefined;
  onRole: (role: Role | "") => void;
  seen: string[];
  onSearch: () => void;
}) {
  const [open, setOpen] = useState(place?.chapter.id);
  const current = place?.chapter.id;
  useEffect(() => setOpen(current), [current]);
  const mine = places.filter((p) => forRole(p.topic, role));
  const count = mine.filter((p) => seen.includes(p.topic.id)).length;
  return (
    <nav className="side" aria-label="Índice do manual">
      <a className="brand" href="#" aria-label="Início do manual">
        <img src={logo} alt="ForenSight" width="180" height="55" />
        <span>Manual do utilizador</span>
      </a>
      <button type="button" className="find" onClick={onSearch}>
        <Icon name="search" />
        Procurar
        <kbd>/</kbd>
      </button>
      <label className="role">
        O seu perfil
        <select value={role ?? ""} onChange={(e) => onRole(e.target.value as Role | "")}>
          <option value="">Todos</option>
          {roles.map((r) => (
            <option key={r} value={r}>
              {roleNames[r]}
            </option>
          ))}
        </select>
      </label>
      <ul className="chapters">
        {chapters.map((chapter, i) => (
          <li key={chapter.id} className={open === chapter.id ? "open" : ""}>
            <button
              type="button"
              aria-expanded={open === chapter.id}
              onClick={() => setOpen(open === chapter.id ? undefined : chapter.id)}
            >
              <span className="number">{i + 1}</span>
              {chapter.title}
              <Icon name="right" />
            </button>
            <div className="fold">
              <ul inert={open !== chapter.id}>
                {chapter.topics.map((topic) => (
                  <li key={topic.id}>
                    <a
                      href={`#${topic.id}`}
                      className={forRole(topic, role) ? "" : "other"}
                      aria-current={place?.topic.id === topic.id ? "page" : undefined}
                    >
                      {topic.title}
                      {seen.includes(topic.id) && (
                        <>
                          <Icon name="tick" />
                          <span className="hidden">, visto</span>
                        </>
                      )}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ul>
      <div className="progress">
        <progress max={mine.length} value={count} aria-label="Temas vistos" />
        <span>
          {count} de {mine.length} temas vistos
        </span>
      </div>
    </nav>
  );
}

function Home({ role, onRole }: { role: Role | undefined; onRole: (role: Role | "") => void }) {
  const tour = placeOfTopic("janela")?.topic.tour ?? [];
  const [at, setAt] = useState(0);
  const [playing, setPlaying] = useState(() => !calm());
  return (
    <div className="home">
      <header>
        <h1>Aprenda o ForenSight, ecrã a ecrã</h1>
        <p>Cada tema mostra onde carregar, no ecrã verdadeiro. As pessoas, os números e os casos que vai ver são inventados.</p>
      </header>
      <Tour steps={tour} at={at} onStep={setAt} playing={playing} onPlaying={setPlaying} loop />
      <section className="start">
        <h2>Qual é o seu perfil?</h2>
        <div className="picks">
          {roles.map((r) => (
            <button type="button" key={r} aria-pressed={role === r} onClick={() => onRole(role === r ? "" : r)}>
              {roleNames[r]}
            </button>
          ))}
        </div>
        <div className="path" aria-live="polite">
          {role ? (
            <ol key={role}>
              {startFor[role].map((id, i) => {
                const topic = placeOfTopic(id)?.topic;
                return (
                  topic && (
                    <li key={id} style={{ animationDelay: `${i * 70}ms` }}>
                      <a href={`#${id}`}>
                        <strong>{topic.title}</strong>
                        <span>{topic.intro}</span>
                      </a>
                    </li>
                  )
                );
              })}
            </ol>
          ) : (
            <p>Escolha um, para saber por onde começar.</p>
          )}
        </div>
      </section>
      <section className="sheet" aria-labelledby="todos">
        <h2 id="todos">Todos os temas</h2>
        <ul>
          {chapters.map((chapter, i) => (
            <li key={chapter.id}>
              <a className="photo" href={`#${chapter.topics[0]?.id}`} tabIndex={-1} aria-hidden="true">
                <img src={imageOf(chapter.cover)} alt="" loading="lazy" />
                <Tent>{i + 1}</Tent>
              </a>
              <h3>{chapter.title}</h3>
              <ul>
                {chapter.topics.map((topic) => (
                  <li key={topic.id}>
                    <a href={`#${topic.id}`} className={forRole(topic, role) ? "" : "other"}>
                      {topic.title}
                    </a>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

const listNames = new Intl.ListFormat("pt", { type: "conjunction" });

function TopicPage({
  place: { chapter, topic, number },
  first,
  role,
  onSeen,
}: {
  place: Place;
  first: number;
  role: Role | undefined;
  onSeen: (id: string) => void;
}) {
  const steps = topic.tour ?? [];
  const [at, setAt] = useState(() => Math.min(first, Math.max(0, steps.length - 1)));
  const [playing, setPlaying] = useState(false);
  const here = places.findIndex((p) => p.topic.id === topic.id);
  const before = places[here - 1]?.topic;
  const after = places[here + 1]?.topic;
  const done = at >= steps.length - 1;
  useEffect(() => {
    if (done) onSeen(topic.id);
  }, [done, topic.id, onSeen]);
  useEffect(() => {
    document.title = `${topic.title}, manual do ForenSight`;
    return () => {
      document.title = "Manual do ForenSight";
    };
  }, [topic.title]);
  return (
    <article>
      <header>
        <p className="where">
          Capítulo {number}: {chapter.title}
        </p>
        <h1>{topic.title}</h1>
        <p className="intro">
          <Inline text={topic.intro} />
        </p>
        {topic.roles && (
          <p className={forRole(topic, role) ? "who" : "who not"}>
            {forRole(topic, role) ? "Quem o faz: " : "O seu perfil não faz isto. Quem o faz: "}
            <strong>{listNames.format(topic.roles.map((r) => roleNames[r]))}</strong>
          </p>
        )}
      </header>
      {steps.length > 0 && <Tour steps={steps} at={at} onStep={setAt} playing={playing} onPlaying={setPlaying} />}
      {topic.body && <Blocks blocks={topic.body} role={role} />}
      <nav className="around" aria-label="Outros temas">
        {before && (
          <a className="before" href={`#${before.id}`}>
            <Icon name="left" />
            <span>
              Anterior<strong>{before.title}</strong>
            </span>
          </a>
        )}
        {after && (
          <a className="after" href={`#${after.id}`}>
            <span>
              Seguinte<strong>{after.title}</strong>
            </span>
            <Icon name="right" />
          </a>
        )}
      </nav>
    </article>
  );
}
