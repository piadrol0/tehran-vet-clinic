/** Sources are in English, so each title keeps its own direction. */
export const SourceList = ({ sources }: { sources: readonly { label: string; href: string }[] }) => (
  <ul className="text-right text-sm text-ink-2">
    {sources.map(({ label, href }) => (
      <li key={href}>
        <a href={href} target="_blank" rel="noopener noreferrer" className="link inline-flex min-h-11 items-center py-2">
          <bdi lang="en">{label}</bdi>
        </a>
      </li>
    ))}
  </ul>
);
