/** A bot without its orbit and stars. */
export function DocsBot({ name }: { name: string }) {
  return (
    <span className="docs-bot" style={{ backgroundImage: `url(/art/crew/${name}.svg)` }} aria-hidden="true" />
  );
}
