/**
 * Shared layout for the static marketing / legal / help pages linked from the
 * footer (About, Trust & Safety, Terms, Privacy, Returns, Contact). Keeps them
 * visually consistent. Content is placeholder for now — to be replaced with the
 * real copy later.
 */
export function ContentPage({
  title,
  lead,
  updated,
  children,
}: {
  title: string;
  lead?: string;
  updated?: string;
  children: React.ReactNode;
}) {
  return (
    <article className="mx-auto w-full">
      <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-foreground">{title}</h1>
      {lead && <p className="mt-3 text-base text-muted-foreground leading-relaxed">{lead}</p>}
      {updated && <p className="mt-2 text-xs text-muted-foreground">Last updated: {updated}</p>}
      <div className="mt-8 space-y-6 text-sm text-muted-foreground leading-relaxed">{children}</div>
    </article>
  );
}

export function Section({ heading, children }: { heading: string; children: React.ReactNode }) {
  return (
    <section className="space-y-2">
      <h2 className="text-lg font-bold text-foreground">{heading}</h2>
      <div className="space-y-2">{children}</div>
    </section>
  );
}
