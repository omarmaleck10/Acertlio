import Link from "next/link";
import type { Block, Inline } from "@/lib/blog-md";

function InlineNodes({ nodes }: { nodes: Inline[] }) {
  return (
    <>
      {nodes.map((n, i) => {
        switch (n.t) {
          case "text":
            return <span key={i}>{n.v}</span>;
          case "strong":
            return (
              <strong key={i} className="font-semibold text-ink">
                <InlineNodes nodes={n.c} />
              </strong>
            );
          case "em":
            return (
              <em key={i}>
                <InlineNodes nodes={n.c} />
              </em>
            );
          case "link": {
            const cls = "text-navy underline underline-offset-2 decoration-navy/30 hover:decoration-navy";
            return n.href.startsWith("/") ? (
              <Link key={i} href={n.href} className={cls}>
                <InlineNodes nodes={n.c} />
              </Link>
            ) : (
              <a key={i} href={n.href} className={cls} target="_blank" rel="noopener noreferrer">
                <InlineNodes nodes={n.c} />
              </a>
            );
          }
        }
      })}
    </>
  );
}

export function MarkdownBody({ blocks }: { blocks: Block[] }) {
  return (
    <div className="text-ink leading-relaxed">
      {blocks.map((b, i) => {
        switch (b.t) {
          case "h2":
            return (
              <h2
                key={i}
                id={b.id}
                className="scroll-mt-24 font-semibold text-3xl text-ink tracking-tight leading-tight mt-16 mb-6"
              >
                <InlineNodes nodes={b.c} />
              </h2>
            );
          case "h3":
            return (
              <h3
                key={i}
                id={b.id}
                className="scroll-mt-24 font-semibold text-xl text-ink tracking-tight mt-10 mb-4"
              >
                <InlineNodes nodes={b.c} />
              </h3>
            );
          case "p":
            return (
              <p key={i} className="mb-5">
                <InlineNodes nodes={b.c} />
              </p>
            );
          case "ul":
            return (
              <ul key={i} className="ml-6 mb-5 space-y-2 list-disc marker:text-saffron">
                {b.items.map((it, j) => (
                  <li key={j}>
                    <InlineNodes nodes={it} />
                  </li>
                ))}
              </ul>
            );
          case "ol":
            return (
              <ol key={i} className="ml-6 mb-5 space-y-2 list-decimal marker:text-saffron marker:font-semibold">
                {b.items.map((it, j) => (
                  <li key={j}>
                    <InlineNodes nodes={it} />
                  </li>
                ))}
              </ol>
            );
          case "quote":
            return (
              <blockquote
                key={i}
                className="mb-6 rounded-r-lg border-l-4 border-saffron bg-paper px-5 py-4 text-[0.95rem] text-ink/90 space-y-3"
              >
                {b.paras.map((lines, j) => (
                  <p key={j}>
                    {lines.map((l, k) => (
                      <span key={k}>
                        {k > 0 && <br />}
                        <InlineNodes nodes={l} />
                      </span>
                    ))}
                  </p>
                ))}
              </blockquote>
            );
          case "table":
            return (
              <div key={i} className="mb-6 overflow-x-auto rounded-lg border border-rule">
                <table className="w-full text-sm">
                  <thead className="bg-paper">
                    <tr>
                      {b.head.map((h, j) => (
                        <th
                          key={j}
                          className="px-4 py-3 font-semibold text-ink border-b border-rule"
                          style={{ textAlign: b.align[j] ?? "left" }}
                        >
                          <InlineNodes nodes={h} />
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-rule">
                    {b.rows.map((r, j) => (
                      <tr key={j}>
                        {r.map((c, k) => (
                          <td
                            key={k}
                            className="px-4 py-3 align-top"
                            style={{ textAlign: b.align[k] ?? "left" }}
                          >
                            <InlineNodes nodes={c} />
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          case "hr":
            return <hr key={i} className="my-10 border-rule" />;
        }
      })}
    </div>
  );
}
