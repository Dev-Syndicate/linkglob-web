import type { ReactElement } from "react";
import { OfficeDetails, PageHero, Prose, Section } from "./blocks";
import { LegalVisual } from "./hero-visuals";
import type { IconName } from "./icons";

type Text = string | ReactElement;
/** body: each entry is a paragraph; a nested array is a bullet list */
export type LegalSection = { title: string; body: (Text | Text[])[] };

/** Privacy / Terms layout: intro, numbered sections, then the office details as the last section. */
export function LegalPage({ icon, title, effective, intro, sections, contactTitle, contactIntro }: {
  icon: IconName;
  title: string;
  effective: string;
  intro: string[];
  sections: LegalSection[];
  contactTitle: string;
  contactIntro?: string;
}) {
  const h2 = "pt-6 text-2xl font-semibold tracking-tight text-ink";
  return (
    <>
      <PageHero icon={icon} visual={<LegalVisual icon={icon} />} title={title} intro={[`Effective Date: ${effective}`]} />
      <Section>
        <Prose>
          {intro.map((p) => <p key={p}>{p}</p>)}
          {sections.map((s, i) => (
            <section key={s.title} className="space-y-5">
              <h2 className={h2}>{i + 1}. {s.title}</h2>
              {s.body.map((b, j) =>
                Array.isArray(b) ? (
                  <ul key={j} className="list-disc space-y-2 pl-6">
                    {b.map((li, k) => <li key={k}>{li}</li>)}
                  </ul>
                ) : (
                  <p key={j}>{b}</p>
                ),
              )}
            </section>
          ))}
          <section className="space-y-5">
            <h2 className={h2}>{sections.length + 1}. {contactTitle}</h2>
            {contactIntro && <p>{contactIntro}</p>}
            <OfficeDetails />
          </section>
        </Prose>
      </Section>
    </>
  );
}
