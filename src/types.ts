/** Um perfil da aplicação. */
export type Role = "ADMIN" | "LAB_MANAGER" | "OPERATOR" | "EXAMINER" | "REVIEWER";

/** O que se faz num passo: carregar, escrever ou só olhar. */
export type Action = "click" | "type" | "look";

export interface Step {
  /** Nome da captura, em `public/ecras`. */
  shot: string;
  /** O que se aponta na captura. Sem ele, vê-se o ecrã inteiro. A gramática está em `scripts/recortes.py`. */
  at?: string;
  title: string;
  text: string;
  act?: Action;
}

/** Texto simples, com `**negrito**`, `` `código` `` e `[[tema|texto]]` para outro tema. */
export type Block =
  | { kind: "p"; text: string }
  | { kind: "h"; text: string }
  | { kind: "ul" | "ol"; items: string[] }
  | { kind: "warn"; text: string }
  | { kind: "table"; head: string[]; rows: string[][] }
  | { kind: "code"; text: string }
  | { kind: "check"; id: string; items: string[] }
  | { kind: "find"; label: string; rows: [string, string][] }
  | { kind: "utc" }
  | { kind: "roles" };

export interface Topic {
  /** Também é o endereço: `#criar-caso`. */
  id: string;
  title: string;
  /** Uma ou duas frases: para que serve. */
  intro: string;
  /** Quem o pode fazer. Sem isto, toda a gente. */
  roles?: Role[];
  tour?: Step[];
  body?: Block[];
}

export interface Chapter {
  id: string;
  title: string;
  /** A captura que o representa na página inicial. */
  cover: string;
  topics: Topic[];
}
