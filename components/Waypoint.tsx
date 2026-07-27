import { Reveal } from "./Reveal";

export function Waypoint({
  id,
  bearing,
  title,
  subtitle,
  isLast = false,
  icon,
  children,
}: {
  id: string;
  bearing: string;
  title: string;
  subtitle?: string;
  isLast?: boolean;
  icon?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="relative flex gap-6 sm:gap-10 scroll-mt-24">
      <div className="hidden sm:block relative w-6 shrink-0">
        {icon ? (
          <div className="absolute left-1/2 top-0 -translate-x-1/2">{icon}</div>
        ) : (
          <span className="absolute left-1/2 top-2 -translate-x-1/2 h-2.5 w-2.5 rounded-full bg-gold ring-4 ring-gold/15" />
        )}
        {!isLast && (
          <span
            className="absolute left-1/2 top-2 -translate-x-1/2 w-px bg-ink-3"
            style={{ height: "calc(100% + 8rem)" }}
          />
        )}
      </div>

      <div className="flex-1 min-w-0 pb-4">
        <Reveal>
          <p className="kicker mb-3">{bearing}</p>
          <h2 className="section-title">{title}</h2>
          {subtitle && (
            <p className="mt-1.5 font-mono text-xs tracking-wide text-mist/60">
              {subtitle}
            </p>
          )}
        </Reveal>
        <div className="mt-10">{children}</div>
      </div>
    </section>
  );
}
