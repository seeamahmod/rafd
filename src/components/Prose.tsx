import { Link } from "react-router-dom";

export type Block =
  | { h: string }
  | { p: string }
  | { quote: string }
  | { list: string[]; ordered?: boolean }
  | { table: { head: string[]; rows: string[][]; caption: string } }
  | { note: string }
  | { link: { text: string; to: string; label: string } };

export const headingId = (index: number) => `part-${index + 1}`;

/** Headings of a text, for the "in this guide" list. */
export const headingsOf = (blocks: Block[]) => blocks.flatMap((b) => ("h" in b ? [b.h] : []));

export function Prose({ blocks }: { blocks: Block[] }) {
  let heading = -1;
  return (
    <div className="prose-ar">
      {blocks.map((b, i) => {
        if ("h" in b) {
          heading += 1;
          return (
            <h2 key={i} id={headingId(heading)}>
              {b.h}
            </h2>
          );
        }
        if ("p" in b) return <p key={i}>{b.p}</p>;
        if ("quote" in b)
          return (
            <blockquote key={i} className="!my-10 border-s-2 border-iris ps-6 font-display text-[clamp(1.25rem,1rem+1.2vw,1.75rem)] font-medium leading-relaxed text-ink">
              «{b.quote}»
            </blockquote>
          );
        if ("list" in b) {
          const List = b.ordered ? "ol" : "ul";
          return (
            <List key={i}>
              {b.list.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </List>
          );
        }
        if ("table" in b)
          return (
            <table key={i} className="w-full border-t-2 border-ink text-start">
              <caption className="sr-only">{b.table.caption}</caption>
              <thead>
                <tr>
                  {b.table.head.map((h) => (
                    <th key={h} scope="col" className="border-b-2 border-line py-3 pe-4 text-start text-sm font-semibold text-iris">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {b.table.rows.map((row) => (
                  <tr key={row[0]}>
                    {row.map((cell, c) => (
                      <td key={c} className={`border-b border-line py-3 pe-4 align-top ${c ? "text-slate" : "font-semibold"}`}>
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          );
        if ("note" in b)
          return (
            <p key={i} className="rounded-card bg-mist p-5 !text-base">
              {b.note}
            </p>
          );
        return (
          <p key={i}>
            {b.link.text} <Link to={b.link.to}>{b.link.label}</Link>.
          </p>
        );
      })}
    </div>
  );
}
