/** Sources are in English, so each title keeps its own direction. */
export const SourceList = ({ sources }: { sources: readonly { label: string; href: string }[] }) => (
  <ul className="space-y-1 text-sm text-ink-2">
    {sources.map(({ label, href }) => (
      <li key={href}>
        <a href={href} target="_blank" rel="noopener noreferrer" className="link inline-block py-0.5">
          <bdi lang="en">{label}</bdi>
        </a>
      </li>
    ))}
  </ul>
);
