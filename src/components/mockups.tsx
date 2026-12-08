// Decorative product mockups for the home bento cards. Illustrative only, hidden from screen readers.
import { Icon } from "./icons";

export function RoutesMock() {
  const rows = [
    { dest: "+1  USA", route: "Premium", tone: "text-brand-600" },
    { dest: "+44  UK", route: "Standard", tone: "text-info" },
    { dest: "+91  India", route: "CLI route", tone: "text-success" },
  ];
  return (
    <div aria-hidden className="space-y-2.5">
      {rows.map((r) => (
        <div key={r.dest} className="tile flex items-center gap-3 px-4 py-2.5 text-sm">
          <span className="rounded-md bg-neutral-soft px-1.5 py-0.5 text-[10px] font-semibold text-muted">A-Z</span>
          <span className="flex-1 whitespace-nowrap font-mono text-ink">{r.dest} ••• ••••</span>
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
    <div aria-hidden className="flex items-center gap-4">
      <div className="tile flex items-center gap-3 px-4 py-3">
        <span className="flex size-9 items-center justify-center rounded-full bg-brand-600 text-on-brand">
          <Icon name="phoneForward" className="size-4" />
        </span>
        <div className="text-sm">
          <p className="whitespace-nowrap font-semibold text-ink">Incoming call</p>
          <p className="whitespace-nowrap font-mono text-xs text-muted">+1 916 ••• ••••</p>
        </div>
      </div>
      <div className="h-px w-6 shrink-0 border-t border-dashed border-brand-300" />
      <div className="flex-1 space-y-2">
        {targets.map((t, i) => (
          <div key={t.name} className={`tile flex items-center gap-3 px-3 py-2 text-sm ${i === 2 ? "ring-2 ring-brand-100" : ""}`}>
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
      <div className="flex items-center justify-between">
        <span className="font-semibold text-ink">Your Brand · Panel</span>
        <span className="text-xs font-medium text-success">● Live</span>
      </div>
      <div className="mt-3 space-y-2">
        {["SIP Termination", "SIP Trunking", "Private label"].map((s) => (
          <div key={s} className="flex items-center justify-between rounded-lg bg-brand-50/60 px-3 py-2">
            <span className="text-ink/80">{s}</span>
            <span className="flex h-4 w-7 items-center justify-end rounded-full bg-brand-600 p-0.5">
              <span className="size-3 rounded-full bg-surface" />
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function CallVolumeMock() {
  const bars = [
    { d: "Mon", in: 30, out: 18 },
    { d: "Tue", in: 42, out: 22 },
    { d: "Wed", in: 38, out: 30 },
    { d: "Thu", in: 55, out: 34 },
    { d: "Fri", in: 64, out: 40 },
  ];
  return (
    <div aria-hidden className="tile p-4">
      <div className="flex items-center justify-between text-sm">
        <span className="font-semibold text-ink">Inbound / outbound</span>
        <span className="text-xs text-muted">This week</span>
      </div>
      <div className="mt-4 flex h-24 items-end justify-between gap-2">
        {bars.map((b) => (
          <div key={b.d} className="flex flex-1 flex-col items-center gap-1">
            <div className="flex w-full items-end justify-center gap-0.5">
              <span className="w-2.5 rounded-t bg-brand-600" style={{ height: `${b.in}px` }} />
              <span className="w-2.5 rounded-t bg-brand-200" style={{ height: `${b.out}px` }} />
            </div>
            <span className="text-[10px] text-brand-600">{b.d}</span>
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
      <div className="h-px flex-1 border-t border-dashed border-brand-300" />
      <div className="tile px-4 py-3 text-center text-sm">
        <Icon name="server" className="mx-auto size-6 text-brand-600" />
        <p className="mt-1 font-semibold text-ink">Cloud PBX</p>
        <p className="mt-1 text-[10px] font-medium text-success">Failover ready</p>
      </div>
    </div>
  );
}
