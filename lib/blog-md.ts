/**
 * Lector de posts del blog escritos en Markdown (content/blog/*.md).
 *
 * Soporta el subconjunto que usamos en los artículos: frontmatter YAML simple,
 * ## / ### títulos, párrafos, listas (- y 1.), citas (>), tablas, --- y
 * formato en línea (**negrita**, *cursiva*, [enlaces](/ruta)).
 * Solo se ejecuta en el servidor, al generar las páginas.
 */
import fs from "node:fs";
import path from "node:path";

const DIR = path.join(process.cwd(), "content", "blog");

export type Frontmatter = {
  title: string;
  slug: string;
  description: string;
  date: string;
  updatedAt?: string;
  category: string;
  author?: string;
  tags?: string[];
  readingTime?: string;
  featured?: boolean;
};

export type Inline =
  | { t: "text"; v: string }
  | { t: "strong"; c: Inline[] }
  | { t: "em"; c: Inline[] }
  | { t: "link"; href: string; c: Inline[] };

export type Block =
  | { t: "h2"; id: string; text: string; c: Inline[] }
  | { t: "h3"; id: string; text: string; c: Inline[] }
  | { t: "p"; c: Inline[] }
  | { t: "ul"; items: Inline[][] }
  | { t: "ol"; items: Inline[][] }
  | { t: "quote"; paras: Inline[][][] } // párrafos → líneas → inline
  | { t: "table"; head: Inline[][]; align: ("left" | "right" | "center")[]; rows: Inline[][][] }
  | { t: "hr" };

export type MdPost = { fm: Frontmatter; blocks: Block[] };

export function listMdSlugs(): string[] {
  if (!fs.existsSync(DIR)) return [];
  return fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith(".md"))
    .map((f) => f.replace(/\.md$/, ""));
}

export function readMdPost(slug: string): MdPost | null {
  if (!/^[a-z0-9-]+$/.test(slug)) return null;
  const file = path.join(DIR, `${slug}.md`);
  if (!fs.existsSync(file)) return null;
  const raw = fs.readFileSync(file, "utf8").replace(/\r\n/g, "\n");
  const m = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!m) throw new Error(`Post sin frontmatter: ${slug}`);
  return { fm: parseFrontmatter(m[1]), blocks: parseBlocks(m[2]) };
}

// ─── Frontmatter ────────────────────────────────────────────────────
function parseFrontmatter(src: string): Frontmatter {
  const out: Record<string, unknown> = {};
  for (const line of src.split("\n")) {
    const kv = line.match(/^([A-Za-z]+):\s*(.*)$/);
    if (!kv) continue;
    const [, key, val] = kv;
    if (val.startsWith("[")) {
      out[key] = [...val.matchAll(/"([^"]*)"/g)].map((x) => x[1]);
    } else if (val === "true" || val === "false") {
      out[key] = val === "true";
    } else {
      out[key] = val.replace(/^"(.*)"$/, "$1");
    }
  }
  return out as Frontmatter;
}

// ─── Bloques ────────────────────────────────────────────────────────
export function slugify(s: string): string {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
}

function stripInline(s: string): string {
  return s.replace(/\*\*|\*/g, "").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");
}

function parseBlocks(src: string): Block[] {
  const lines = src.split("\n");
  const blocks: Block[] = [];
  const usedIds = new Set<string>();
  const uniqueId = (text: string) => {
    let id = slugify(stripInline(text)) || "seccion";
    let n = 2;
    while (usedIds.has(id)) id = `${slugify(stripInline(text))}-${n++}`;
    usedIds.add(id);
    return id;
  };

  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) { i++; continue; }

    if (/^---\s*$/.test(line)) { blocks.push({ t: "hr" }); i++; continue; }

    const h = line.match(/^(#{2,3})\s+(.*)$/);
    if (h) {
      const text = h[2].trim();
      blocks.push({ t: h[1].length === 2 ? "h2" : "h3", id: uniqueId(text), text: stripInline(text), c: parseInline(text) });
      i++;
      continue;
    }

    if (line.startsWith(">")) {
      const paras: Inline[][][] = [];
      let cur: Inline[][] = [];
      while (i < lines.length && lines[i].startsWith(">")) {
        const content = lines[i].replace(/^>\s?/, "");
        if (!content.trim()) {
          if (cur.length) paras.push(cur);
          cur = [];
        } else {
          cur.push(parseInline(content));
        }
        i++;
      }
      if (cur.length) paras.push(cur);
      blocks.push({ t: "quote", paras });
      continue;
    }

    if (line.startsWith("|")) {
      const rows: string[][] = [];
      while (i < lines.length && lines[i].startsWith("|")) {
        rows.push(lines[i].trim().replace(/^\||\|$/g, "").split("|").map((c) => c.trim()));
        i++;
      }
      const sep = rows[1] ?? [];
      const align = sep.map((c) =>
        c.startsWith(":") && c.endsWith(":") ? "center" : c.endsWith(":") ? "right" : "left",
      ) as ("left" | "right" | "center")[];
      blocks.push({
        t: "table",
        head: rows[0].map(parseInline),
        align,
        rows: rows.slice(2).map((r) => r.map(parseInline)),
      });
      continue;
    }

    if (/^- /.test(line)) {
      const items: Inline[][] = [];
      while (i < lines.length && /^- /.test(lines[i])) {
        items.push(parseInline(lines[i].slice(2)));
        i++;
      }
      blocks.push({ t: "ul", items });
      continue;
    }

    if (/^\d+\.\s/.test(line)) {
      const items: Inline[][] = [];
      while (i < lines.length && /^\d+\.\s/.test(lines[i])) {
        items.push(parseInline(lines[i].replace(/^\d+\.\s+/, "")));
        i++;
      }
      blocks.push({ t: "ol", items });
      continue;
    }

    // Párrafo: líneas seguidas hasta una vacía o un bloque distinto
    const buf: string[] = [];
    while (
      i < lines.length &&
      lines[i].trim() &&
      !/^(#{2,3}\s|>|\||- |\d+\.\s|---\s*$)/.test(lines[i])
    ) {
      buf.push(lines[i].trim());
      i++;
    }
    blocks.push({ t: "p", c: parseInline(buf.join(" ")) });
  }
  return blocks;
}

// ─── Formato en línea ───────────────────────────────────────────────
export function parseInline(s: string): Inline[] {
  const out: Inline[] = [];
  let i = 0;
  let text = "";
  const flush = () => { if (text) { out.push({ t: "text", v: text }); text = ""; } };

  while (i < s.length) {
    if (s.startsWith("**", i)) {
      const end = s.indexOf("**", i + 2);
      if (end > i + 2) {
        flush();
        out.push({ t: "strong", c: parseInline(s.slice(i + 2, end)) });
        i = end + 2;
        continue;
      }
    }
    if (s[i] === "*" && s[i + 1] !== " ") {
      const end = findSingleStar(s, i + 1);
      if (end > i + 1) {
        flush();
        out.push({ t: "em", c: parseInline(s.slice(i + 1, end)) });
        i = end + 1;
        continue;
      }
    }
    if (s[i] === "[") {
      const m = s.slice(i).match(/^\[([^\]]+)\]\(([^)\s]+)\)/);
      if (m) {
        flush();
        out.push({ t: "link", href: m[2], c: parseInline(m[1]) });
        i += m[0].length;
        continue;
      }
    }
    text += s[i];
    i++;
  }
  flush();
  return out;
}

/** Busca el * de cierre de una cursiva, saltando los ** de negritas internas. */
function findSingleStar(s: string, from: number): number {
  for (let j = from; j < s.length; j++) {
    if (s.startsWith("**", j)) {
      const close = s.indexOf("**", j + 2);
      if (close === -1) return -1;
      j = close + 1;
      continue;
    }
    if (s[j] === "*") return j;
  }
  return -1;
}
