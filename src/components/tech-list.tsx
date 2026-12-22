export function TechList({ tools }: { tools: readonly string[] }) {
  return (
    <ul className="mt-5 flex flex-wrap gap-1.5">
      {tools.map((tool) => <li className="tech-tag" key={tool}>{tool}</li>)}
    </ul>
  );
}
