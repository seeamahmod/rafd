type Props = { caption: string; head: string[]; rows: string[][] };

/** Comparison table. On a phone every row becomes a small block with its own labels. */
export function FactTable({ caption, head, rows }: Props) {
  return (
    <table className="w-full border-t-2 border-ink text-start max-md:block">
      <caption className="sr-only">{caption}</caption>
      <thead className="max-md:sr-only">
        <tr>
          {head.map((h) => (
            <th key={h} scope="col" className="py-5 pe-6 text-start text-sm font-semibold text-iris">
              {h}
            </th>
          ))}
        </tr>
      </thead>
      <tbody className="max-md:block">
        {rows.map(([title, ...cells]) => (
          <tr key={title} className="border-t-2 border-line max-md:block max-md:py-6">
            <th scope="row" className="text-start font-semibold max-md:block md:py-5 md:pe-6">
              {title}
            </th>
            {cells.map((cell, i) => (
              <td key={head[i + 1]} className="text-slate max-md:mt-2 max-md:block md:py-5 md:pe-6">
                <span className="font-semibold text-ink md:hidden">{head[i + 1]}: </span>
                {cell}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
