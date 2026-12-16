import { Icon, type IconName } from "./icons";

type Step = { title: string; text: string; icon: IconName };

// Desktop wave geometry in px (the SVG stretches horizontally only, so y stays exact).
// Nodes sit at the column centres (x = 200 / 600 / 1000 of 1200).
const WAVE = "M0,180 C100,180 100,230 200,230 C400,230 400,80 600,80 C800,80 800,160 1000,160 C1100,160 1100,120 1200,120";
// at = how far through the line-draw this step appears (drives the pop-in / rise timing)
const layout = [
  { node: 230, text: 5, at: "15%" }, // low point, text above
  { node: 80, text: 150, at: "45%" }, // peak, text below
  { node: 160, text: 230, at: "80%" }, // mid, text below
];

// One list for both layouts (wave on desktop, timeline below lg), so the copy is in the page only once.
export function StepsPath({ steps }: { steps: Step[] }) {
  return (
    <div className="steps-scope relative mx-auto max-w-3xl lg:h-[360px] lg:max-w-none">
      <svg aria-hidden viewBox="0 0 1200 300" preserveAspectRatio="none" className="absolute inset-x-0 top-0 hidden h-[300px] w-full overflow-visible lg:block">
        <path d={WAVE} fill="none" strokeWidth={3} className="stroke-on-brand/20" />
        <path d={WAVE} fill="none" strokeWidth={3} strokeLinecap="round" pathLength={1} className="steps-wave stroke-on-brand" />
        {/* light pulse travelling the line; transparent unless motion is allowed */}
        <path d={WAVE} fill="none" strokeWidth={7} strokeLinecap="round" strokeOpacity={0} pathLength={1} className="steps-run stroke-brand-100 blur-[2px]" />
      </svg>
      <ol className="relative space-y-6 lg:grid lg:h-full lg:grid-cols-3 lg:space-y-0">
        {steps.map((s, i) => (
          <li
            key={s.title}
            className="relative pl-20 lg:pl-0"
            style={{ "--at": layout[i].at, "--node": `${layout[i].node - 30}px`, "--text": `${layout[i].text}px` } as React.CSSProperties}
          >
            {/* timeline line + node */}
            {i < steps.length - 1 && (
              <span aria-hidden className="absolute -bottom-18 left-6 top-12 w-0.5 -translate-x-1/2 rounded-full bg-on-brand/25 lg:hidden">
                <span className="steps-fill block size-full origin-top rounded-full bg-on-brand" />
              </span>
            )}
            <span aria-hidden className="steps-node absolute left-6 top-6 flex size-12 -translate-x-1/2 items-center justify-center rounded-full bg-surface text-brand-600 shadow-lg shadow-brand-700/40 lg:hidden">
              <Icon name={s.icon} className="size-5" />
            </span>
            {/* wave node */}
            <span aria-hidden className="absolute left-1/2 top-(--node) hidden -translate-x-1/2 drop-shadow-xl lg:block">
              <span className="steps-pop relative flex size-15 items-center justify-center rounded-full bg-surface text-brand-600">
                <span className="steps-ring absolute inset-0 rounded-full border-2 border-on-brand" style={{ animationDelay: `${i * 0.8}s` }} />
                <Icon name={s.icon} className="size-6" />
              </span>
            </span>
            <div className="steps-rise max-lg:card max-lg:p-7 max-lg:text-body lg:absolute lg:left-8 lg:top-(--text) lg:w-60">
              <span aria-hidden className="anim-float pointer-events-none absolute -top-8 left-full -ml-4 hidden text-9xl leading-none font-bold text-on-brand/10 lg:block" style={{ animationDelay: `${i * -2}s` }}>{i + 1}</span>
              <p className="mb-1 text-sm font-medium text-brand-600 lg:hidden">Step {i + 1}</p>
              <h3 className="text-xl font-semibold text-ink lg:text-on-brand">{s.title}</h3>
              <p className="mt-2 lg:text-on-brand/80">{s.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
