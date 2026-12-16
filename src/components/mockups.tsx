// Decorative product mockups. Illustrative only, hidden from screen readers.
// Motion classes (anim-*, flow-line) live in globals.css and switch off for reduced-motion users.
import { Icon } from "./icons";

export function RoutesMock() {
  const rows = [
    { dest: "+1  USA", route: "Premium", tone: "text-brand-600" },
    { dest: "+44  UK", route: "Standard", tone: "text-info" },
    { dest: "+91  India", route: "CLI route", tone: "text-success" },
  ];
  return (
    <div aria-hidden className="space-y-2.5">
      {rows.map((r, i) => (
        <div key={r.dest} className="tile anim-row flex items-center gap-3 px-4 py-2.5 text-sm" style={{ animationDelay: `${i * 0.35}s` }}>
          <span className="rounded-md bg-neutral-soft px-1.5 py-0.5 text-[10px] font-semibold text-muted">A-Z</span>
          <span className="min-w-0 flex-1 truncate font-mono text-ink">{r.dest} ••• ••••</span>
          <span className={`text-xs font-medium ${r.tone}`}>{r.route}</span>
        </div>
      ))}
    </div>
  );
}

export function ForwardingMock() {
  const targets = [
    { name: "Sales", status: "Available", dot: "bg-success" },
    { name: "Support", status: "On a call", dot: "bg-warning" },
    { name: "Reception", status: "Available", dot: "bg-success" },
  ];
  return (
    <div aria-hidden className="flex flex-col gap-4 sm:flex-row sm:items-center">
      <div className="tile flex items-center gap-3 px-4 py-3">
        <span className="anim-ring flex size-9 items-center justify-center rounded-full bg-brand-600 text-on-brand">
          <Icon name="phoneForward" className="anim-wiggle size-4" />
        </span>
        <div className="text-sm">
          <p className="whitespace-nowrap font-semibold text-ink">Incoming call</p>
          <p className="whitespace-nowrap font-mono text-xs text-muted">+1 916 ••• ••••</p>
        </div>
      </div>
      <div className="flow-line hidden w-6 shrink-0 sm:block" />
      <div className="min-w-0 flex-1 space-y-2">
        {targets.map((t, i) => (
          <div key={t.name} className="tile anim-pick flex items-center gap-3 px-3 py-2 text-sm" style={{ animationDelay: `${i * 2}s` }}>
            <span className="relative flex size-7 items-center justify-center rounded-full bg-brand-50 text-xs font-semibold text-brand-600">
              {t.name[0]}
              <span className={`absolute -bottom-0.5 -right-0.5 size-2.5 rounded-full border-2 border-surface ${t.dot}`} />
            </span>
            <div>
              <p className="font-semibold text-ink">{t.name}</p>
              <p className="text-xs text-muted">{t.status}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ResellerMock() {
  return (
    <div aria-hidden className="tile p-4 text-sm">
      <p className="flex items-center gap-2 font-semibold text-ink">
        <Icon name="store" className="size-4 text-brand-600" /> Your Brand
      </p>
      <div className="mt-3 space-y-2">
        {["SIP Termination", "SIP Trunking", "Voice Services"].map((s) => (
          <div key={s} className="flex items-center justify-between rounded-lg bg-brand-50/60 px-3 py-2">
            <span className="text-ink/80">{s}</span>
            <Icon name="check" className="size-4 text-brand-600" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function PbxMock() {
  return (
    <div aria-hidden className="flex items-center gap-3">
      <div className="space-y-2">
        {["Branch A", "Branch B", "Branch C"].map((b) => (
          <div key={b} className="tile flex items-center gap-2 px-3 py-1.5 text-sm text-ink">
            <Icon name="building" className="size-4 text-brand-600" />
            {b}
          </div>
        ))}
      </div>
      <div className="flow-line flex-1">
        {[0, 0.8, 1.6].map((d) => (
          <span key={d} className="anim-packet" style={{ animationDelay: `${d}s` }} />
        ))}
      </div>
      <div className="tile px-4 py-3 text-center text-sm">
        <span className="anim-ring mx-auto flex size-9 items-center justify-center rounded-full">
          <Icon name="server" className="size-6 text-brand-600" />
        </span>
        <p className="mt-1 font-semibold text-ink">IP-PBX</p>
      </div>
    </div>
  );
}

/** IP-PBX architecture: devices -> IP-PBX -> outside networks. Real content, so it stays readable to screen readers. */
export function PbxDiagram() {
  const node = "tile flex items-center gap-3 px-4 py-3 text-sm font-medium text-ink";
  const link = <div aria-hidden className="mx-auto h-6 w-0.5 rounded-full bg-brand-300" />;
  return (
    <figure className="card p-6">
      <ul className="grid gap-2 sm:grid-cols-3">
        {["IP phones", "Softphones", "SIP equipment"].map((d) => (
          <li key={d} className={`${node} justify-center`}>{d}</li>
        ))}
      </ul>
      {link}
      <div className={`${node} justify-center`}>
        <Icon name="server" className="size-5 text-brand-600" /> IP-PBX: extensions and call routing
      </div>
      {link}
      <div className={`${node} justify-center`}>
        <Icon name="globe" className="size-5 text-brand-600" /> External telephone networks
      </div>
      <figcaption className="mt-5 text-center text-sm text-muted">How calls move through an IP-PBX</figcaption>
    </figure>
  );
}
