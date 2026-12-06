import type { SectionCopy, TeamMember, Testimonial } from "@/types/cms";

interface FounderSectionProps {
  copy: SectionCopy;
  founder: TeamMember | null;
  teamMembers: TeamMember[];
  testimonials: Testimonial[];
}

export function FounderSection({
  copy,
  founder,
  teamMembers,
  testimonials,
}: FounderSectionProps) {
  const people: TeamMember[] = [
    ...(founder ? [founder] : []),
    ...teamMembers,
  ];

  if (people.length === 0) return null;

  return (
    <section
      id="founder"
      className="editorial-rule bg-neutral-950/60 px-4 py-16 sm:px-8 sm:py-24 lg:px-10"
    >
      <div className="mx-auto max-w-[1440px]">
        <div
          data-scroll-reveal
          className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12"
        >
          <div className="lg:col-span-5">
            <p className="font-mono-meta mb-3 text-[11px] uppercase tracking-[0.2em] text-neutral-400">
              {copy.eyebrow}
            </p>
            <h2 className="font-display section-heading font-semibold text-white">
              {copy.heading || "Team Behind Kalaa.png"}
            </h2>
          </div>

          <div
            data-stagger-group
            className="grid gap-6 sm:grid-cols-2 lg:col-span-7 lg:gap-8"
          >
            {people.map((person) => (
              <article
                key={person.id}
                data-stagger-item
                className="border-t border-white/15 pt-6"
              >
                {person.resolved_photo_url ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={person.resolved_photo_url}
                    alt={person.photo_alt || person.full_name}
                    className="mb-4 h-24 w-24 border border-white/15 object-cover"
                  />
                ) : null}
                <p className="font-mono-meta text-[11px] uppercase tracking-[0.18em] text-neutral-400">
                  {person.role_title}
                </p>
                <h3 className="font-display mt-2.5 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                  {person.full_name}
                </h3>
                {person.bio ? (
                  <p className="mt-3 text-sm leading-relaxed text-neutral-300">
                    {person.bio}
                  </p>
                ) : null}
              </article>
            ))}
          </div>
        </div>

        {/* Optional Testimonials — strictly hidden unless genuine, permissioned & enabled */}
        {testimonials.length > 0 ? (
          <div className="mt-16 border-t border-white/15 pt-12">
            <p className="font-mono-meta mb-8 text-[11px] uppercase tracking-[0.2em] text-neutral-400">
              Client &amp; Institutional Feedback
            </p>
            <div className="grid gap-8 md:grid-cols-2">
              {testimonials.map((item) => (
                <blockquote
                  key={item.id}
                  className="border-l border-white/30 pl-6"
                >
                  <p className="text-base leading-relaxed text-neutral-200">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                  <footer className="font-mono-meta mt-4 text-[11px] uppercase tracking-[0.14em] text-neutral-400">
                    {item.author_name}
                    {item.author_role ? ` — ${item.author_role}` : ""}
                    {item.organisation ? `, ${item.organisation}` : ""}
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
