// Decorative page-hero illustrations: devices and nodes joined by live connection lines.
// Pure SVG so they scale with the column. Screens are generic examples, not the client's real platform:
// keep them free of product claims (see CONTENT.md, section 0).
import type { ReactNode } from "react";
import { Glyph, type IconName } from "./icons";

const W = 480;
const H = 440;

function Stage({ children }: { children: ReactNode }) {
  return (
    <svg aria-hidden viewBox={`0 0 ${W} ${H}`} className="h-auto w-full overflow-visible">
      <defs>
        <pattern id="hero-dots" width="16" height="16" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1" className="fill-brand-300" opacity={0.45} />
        </pattern>
        <radialGradient id="hero-fade">
          <stop offset="0.4" stopColor="white" />
          <stop offset="1" stopColor="white" stopOpacity={0} />
        </radialGradient>
        <mask id="hero-mask"><rect width={W} height={H} fill="url(#hero-fade)" /></mask>
      </defs>
      <rect width={W} height={H} fill="url(#hero-dots)" mask="url(#hero-mask)" />
      {children}
    </svg>
  );
}

function T({ x, y, size = 13, bold, anchor = "start", className = "fill-ink", children }: {
  x: number; y: number; size?: number; bold?: boolean; anchor?: "start" | "middle" | "end"; className?: string; children: string;
}) {
  return <text x={x} y={y} fontSize={size} fontWeight={bold ? 600 : 400} textAnchor={anchor} className={className}>{children}</text>;
}

/** Connection line (draw after the cards it joins, so the end dots sit on top) with end dots and a light pulse travelling along it */
function Link({ d, from, to, delay = 0 }: { d: string; from: [number, number]; to: [number, number]; delay?: number }) {
  return (
    <g fill="none" strokeLinecap="round">
      <path d={d} strokeWidth={2} className="stroke-brand-300" />
      <path d={d} pathLength={1} strokeWidth={4} strokeOpacity={0} className="steps-run stroke-brand-500" style={{ animationDelay: `${-delay}s` }} />
      {[from, to].map(([x, y]) => <circle key={`${x},${y}`} cx={x} cy={y} r={4.5} strokeWidth={2.5} className="fill-surface stroke-brand-500" />)}
    </g>
  );
}

function IconCircle({ x, y, r = 15, icon, solid }: { x: number; y: number; r?: number; icon: IconName; solid?: boolean }) {
  return (
    <>
      <circle cx={x} cy={y} r={r} className={solid ? "fill-brand-600" : "fill-brand-50"} />
      <Glyph name={icon} x={x} y={y} size={r * 1.2} className={solid ? "stroke-on-brand" : "stroke-brand-600"} />
    </>
  );
}

/** Floating round node, optional label underneath */
function Node({ x, y, r = 28, icon, label }: { x: number; y: number; r?: number; icon: IconName; label?: string }) {
  return (
    <>
      <g className="hero-shadow">
        <circle cx={x} cy={y} r={r} className="fill-surface" />
        <Glyph name={icon} x={x} y={y} size={r * 0.95} className="stroke-brand-600" />
      </g>
      {label && <T x={x} y={y + r + 17} anchor="middle" bold>{label}</T>}
    </>
  );
}

/** Small card: icon circle, title, one line of text */
function MiniCard({ x, y, w, icon, title, text }: { x: number; y: number; w: number; icon: IconName; title: string; text: string }) {
  return (
    <g className="hero-shadow">
      <rect x={x} y={y} width={w} height={60} rx={18} className="fill-surface" />
      <IconCircle x={x + 30} y={y + 30} r={17} icon={icon} />
      <T x={x + 56} y={y + 27} bold>{title}</T>
      <T x={x + 56} y={y + 44} size={11.5} className="fill-muted">{text}</T>
    </g>
  );
}

function Laptop({ x, y, w, h, children }: { x: number; y: number; w: number; h: number; children: ReactNode }) {
  return (
    <g className="hero-shadow">
      <rect x={x} y={y} width={w} height={h} rx={14} className="fill-ink" />
      <rect x={x + 7} y={y + 9} width={w - 14} height={h - 18} rx={7} className="fill-surface" />
      <rect x={x - 22} y={y + h - 2} width={w + 44} height={12} rx={6} className="fill-line-strong" />
      <rect x={x + w / 2 - 32} y={y + h - 2} width={64} height={5} rx={2.5} className="fill-muted" opacity={0.35} />
      {children}
    </g>
  );
}

/** Phone with a brand-color top half and a white sheet below `sheet` */
function Phone({ x, y, w, h, sheet, children }: { x: number; y: number; w: number; h: number; sheet: number; children: ReactNode }) {
  return (
    <g className="hero-shadow">
      <rect x={x} y={y} width={w} height={h} rx={24} className="fill-ink" />
      <rect x={x + 5} y={y + 5} width={w - 10} height={h - 10} rx={19} className="fill-brand-600" />
      <rect x={x + 5} y={sheet} width={w - 10} height={y + h - 5 - sheet} rx={19} className="fill-surface" />
      <rect x={x + w / 2 - 17} y={y + 11} width={34} height={9} rx={4.5} className="fill-ink" />
      <rect x={x + w / 2 - 20} y={y + h - 13} width={40} height={3} rx={1.5} className="fill-ink" />
      {children}
    </g>
  );
}

/** Caller picture stand-in with rings pulsing out of it */
function Caller({ x, y, r, icon, light }: { x: number; y: number; r: number; icon: IconName; light?: boolean }) {
  return (
    <>
      {[0, 1.2].map((d) => (
        <circle key={d} cx={x} cy={y} r={r} fill="none" strokeWidth={1.5} className={`anim-signal ${light ? "stroke-on-brand" : "stroke-brand-300"}`} style={{ animationDelay: `${d}s` }} />
      ))}
      <circle cx={x} cy={y} r={r} className={light ? "fill-surface" : "fill-brand-600"} />
      <Glyph name={icon} x={x} y={y} size={r * 1.05} className={light ? "stroke-brand-600" : "stroke-on-brand"} />
    </>
  );
}

/** Voice level bars, centred on x */
function Voice({ x, y, className = "fill-brand-500" }: { x: number; y: number; className?: string }) {
  return [8, 14, 10, 18, 12, 16, 9, 13, 7].map((h, i) => (
    <rect key={i} x={x - 26 + i * 6} y={y - h} width={3} height={h} rx={1.5} className={`anim-bar [transform-box:fill-box] ${className}`} style={{ animationDelay: `${-i * 0.6}s` }} />
  ));
}

/** About: LinkGlob in the middle of the businesses it connects */
export function AboutVisual() {
  return (
    <Stage>
      <MiniCard x={5} y={30} w={185} icon="globe" title="Carriers" text="A-Z termination" />
      <MiniCard x={290} y={30} w={185} icon="route" title="VoIP providers" text="Upstream routes" />
      <MiniCard x={5} y={350} w={185} icon="store" title="Resellers" text="Their own brand" />
      <MiniCard x={290} y={350} w={185} icon="building" title="Businesses" text="VoIP and IP-PBX" />
      {[0, 0.8, 1.6].map((d) => (
        <circle key={d} cx={240} cy={222} r={74} fill="none" strokeWidth={1.5} className="anim-signal stroke-brand-300" style={{ animationDelay: `${d}s` }} />
      ))}
      <g className="hero-shadow">
        <circle cx={240} cy={222} r={66} className="fill-surface" />
        <circle cx={240} cy={222} r={56} className="fill-brand-600" />
        <Glyph name="globe" x={240} y={210} size={46} className="stroke-on-brand" />
        <T x={240} y={253} size={14} bold anchor="middle" className="fill-on-brand">LinkGlob</T>
      </g>
      <Link d="M95 90 C95 160 130 180 179 197" from={[95, 90]} to={[179, 197]} />
      <Link d="M385 90 C385 160 350 180 301 197" from={[385, 90]} to={[301, 197]} delay={1.2} />
      <Link d="M95 350 C95 284 130 264 179 247" from={[95, 350]} to={[179, 247]} delay={2.4} />
      <Link d="M385 350 C385 284 350 264 301 247" from={[385, 350]} to={[301, 247]} delay={3.6} />
    </Stage>
  );
}

/** Wholesale: call records on a laptop, fed by Standard and Premium routes */
export function WholesaleVisual() {
  const rows = [
    { to: "+1 916 ••• ••••", time: "04:12", route: "Premium" },
    { to: "+44 20 •••• ••••", time: "01:47", route: "Standard" },
    { to: "+91 22 •••• ••••", time: "09:30", route: "Premium" },
    { to: "+55 11 •••• ••••", time: "02:05", route: "Standard" },
  ];
  return (
    <Stage>
      <Node x={70} y={40} icon="server" />
      <Node x={410} y={40} icon="globe" />
      <Laptop x={44} y={96} w={392} h={240}>
        <T x={70} y={133} size={15} bold>Call records</T>
        <Voice x={385} y={136} />
        {rows.map((r, i) => {
          const y = 150 + i * 42;
          return (
            <g key={r.to}>
              <rect x={62} y={y} width={356} height={35} rx={11} className="fill-brand-50" />
              <circle cx={82} cy={y + 17.5} r={11} className="fill-surface" />
              <Glyph name="phone" x={82} y={y + 17.5} size={12} className="stroke-brand-600" />
              <T x={102} y={y + 22}>{r.to}</T>
              <T x={300} y={y + 22} size={12} anchor="end" className="fill-muted">{r.time}</T>
              <T x={404} y={y + 22} size={12.5} bold anchor="end" className={r.route === "Premium" ? "fill-brand-600" : "fill-info"}>{r.route}</T>
            </g>
          );
        })}
      </Laptop>
      <MiniCard x={10} y={376} w={200} icon="route" title="Standard routes" text="Competitive pricing" />
      <MiniCard x={270} y={376} w={200} icon="shield" title="Premium routes" text="Enhanced options" />
      <Link d="M98 40 C160 40 170 60 170 96" from={[98, 40]} to={[170, 96]} />
      <Link d="M382 40 C320 40 310 60 310 96" from={[382, 40]} to={[310, 96]} delay={1.5} />
      <Link d="M150 344 C150 365 110 352 110 374" from={[150, 344]} to={[110, 374]} delay={2.5} />
      <Link d="M330 344 C330 365 370 352 370 374" from={[330, 344]} to={[370, 374]} delay={3.5} />
    </Stage>
  );
}

/** Reseller: LinkGlob supplies the voice services, the reseller's own website sells them */
export function ResellerVisual() {
  return (
    <Stage>
      <MiniCard x={10} y={12} w={180} icon="globe" title="LinkGlob" text="Voice services" />
      <g className="hero-shadow">
        <rect x={40} y={92} width={400} height={234} rx={18} className="fill-surface" />
        {[62, 78, 94].map((x, i) => <circle key={x} cx={x} cy={114} r={4.5} className={["fill-brand-600", "fill-brand-300", "fill-line-strong"][i]} />)}
        <rect x={114} y={103} width={304} height={22} rx={11} className="fill-brand-50" />
        <T x={128} y={118} size={12} className="fill-muted">Your website</T>
        <IconCircle x={84} y={163} r={20} icon="store" solid />
        <T x={116} y={160} size={17} bold>Your Brand</T>
        <T x={116} y={178} size={12.5} className="fill-muted">Business voice services</T>
        {["SIP termination", "SIP trunking", "VoIP services"].map((s, i) => (
          <g key={s}>
            <rect x={62} y={198 + i * 39} width={356} height={32} rx={10} className="fill-brand-50" />
            <T x={78} y={219 + i * 39}>{s}</T>
            <IconCircle x={399} y={214 + i * 39} r={10} icon="check" solid />
          </g>
        ))}
      </g>
      <Node x={80} y={390} icon="building" />
      <Node x={240} y={390} icon="users" />
      <Node x={400} y={390} icon="phone" />
      <Link d="M190 42 C240 42 240 62 240 92" from={[190, 42]} to={[240, 92]} />
      <Link d="M110 326 C110 345 80 345 80 362" from={[110, 326]} to={[80, 362]} delay={1.5} />
      <Link d="M240 326 L240 362" from={[240, 326]} to={[240, 362]} delay={2.5} />
      <Link d="M370 326 C370 345 400 345 400 362" from={[370, 326]} to={[400, 362]} delay={3.5} />
    </Stage>
  );
}

/** Business VoIP: one call, on the laptop and on the phone */
export function BusinessVoipVisual() {
  const menu: [IconName, string][] = [["phone", "Calls"], ["phoneForward", "Forwarding"], ["mail", "Voicemail"], ["users", "Team"]];
  return (
    <Stage>
      <Node x={68} y={36} icon="monitor" />
      <Node x={412} y={56} icon="mobile" />
      <Node x={210} y={384} icon="globe" />
      <Laptop x={26} y={74} w={350} h={228}>
        <rect x={33} y={83} width={104} height={210} rx={7} className="fill-page" />
        {menu.map(([icon, label], i) => (
          <g key={label}>
            {i === 0 && <rect x={40} y={98} width={90} height={26} rx={8} className="fill-brand-100" />}
            <Glyph name={icon} x={53} y={111 + i * 32} size={13} className={i ? "stroke-muted" : "stroke-brand-600"} />
            <T x={65} y={115.5 + i * 32} size={12} bold={!i} className={i ? "fill-muted" : "fill-brand-600"}>{label}</T>
          </g>
        ))}
        <Caller x={240} y={126} r={25} icon="users" />
        <T x={240} y={172} size={15} bold anchor="middle">Sales team</T>
        <T x={240} y={189} size={12} anchor="middle" className="fill-muted">+1 916 ••• ••••</T>
        <Voice x={240} y={217} />
        {(["mic", "keypad", "transfer"] as const).map((icon, i) => <IconCircle key={icon} x={183 + i * 38} y={252} icon={icon} />)}
        <IconCircle x={297} y={252} icon="hangUp" solid />
      </Laptop>
      <Phone x={346} y={146} w={128} h={256} sheet={286}>
        <T x={410} y={188} size={14} bold anchor="middle" className="fill-on-brand">Sales team</T>
        <T x={410} y={204} size={11.5} anchor="middle" className="fill-on-brand">On call 00:42</T>
        <Caller x={410} y={245} r={24} icon="users" light />
        {(["mic", "keypad", "pause"] as const).map((icon, i) => <IconCircle key={icon} x={374 + i * 36} y={315} r={14} icon={icon} />)}
        <IconCircle x={410} y={360} r={17} icon="hangUp" solid />
      </Phone>
      <Link d="M96 36 C150 36 150 50 150 74" from={[96, 36]} to={[150, 74]} />
      <Link d="M412 84 L412 146" from={[412, 84]} to={[412, 146]} delay={1.5} />
      <Link d="M110 312 C110 370 150 384 182 384" from={[110, 312]} to={[182, 384]} delay={2.5} />
      <Link d="M238 384 C300 384 290 330 346 330" from={[238, 384]} to={[346, 330]} delay={3.5} />
    </Stage>
  );
}

/** IP-PBX: devices and offices sharing one set of extensions */
export function IpPbxVisual() {
  const extensions: [string, string][] = [["101", "Reception"], ["102", "Sales"], ["103", "Support"]];
  return (
    <Stage>
      <Node x={48} y={62} icon="monitor" label="Softphone" />
      <Node x={48} y={206} icon="phone" label="IP phone" />
      <Node x={48} y={350} icon="building" label="Branch" />
      <g className="hero-shadow">
        <rect x={140} y={96} width={180} height={210} rx={22} className="fill-surface" />
        <IconCircle x={176} y={132} r={19} icon="server" solid />
        <T x={206} y={130} size={16} bold>IP-PBX</T>
        <T x={206} y={147} size={12} className="fill-muted">Extensions</T>
        {extensions.map(([n, name], i) => (
          <g key={n}>
            <rect x={154} y={168 + i * 42} width={152} height={34} rx={11} className={i === 1 ? "fill-brand-100" : "fill-brand-50"} />
            <T x={168} y={190 + i * 42} bold className="fill-brand-600">{n}</T>
            <T x={204} y={190 + i * 42}>{name}</T>
          </g>
        ))}
      </g>
      <Node x={230} y={374} icon="globe" label="Outside lines" />
      <Phone x={356} y={84} w={120} h={244} sheet={222}>
        <T x={416} y={126} size={14} bold anchor="middle" className="fill-on-brand">Sales</T>
        <T x={416} y={142} size={11.5} anchor="middle" className="fill-on-brand">Extension 102</T>
        <Caller x={416} y={182} r={23} icon="phone" light />
        {(["mic", "keypad", "transfer"] as const).map((icon, i) => <IconCircle key={icon} x={382 + i * 34} y={250} r={13} icon={icon} />)}
        <IconCircle x={416} y={291} r={16} icon="hangUp" solid />
      </Phone>
      <Link d="M76 62 C120 62 110 140 140 150" from={[76, 62]} to={[140, 150]} />
      <Link d="M76 206 L140 206" from={[76, 206]} to={[140, 206]} delay={1} />
      <Link d="M76 350 C120 350 110 270 140 260" from={[76, 350]} to={[140, 260]} delay={2} />
      <Link d="M320 206 L356 206" from={[320, 206]} to={[356, 206]} delay={3} />
      <Link d="M230 306 L230 346" from={[230, 306]} to={[230, 346]} delay={4} />
    </Stage>
  );
}

/** Privacy and Terms: a document with the page's icon */
export function LegalVisual({ icon }: { icon: IconName }) {
  return (
    <Stage>
      <Node x={80} y={130} icon="users" />
      <Node x={400} y={310} icon="globe" />
      <g className="hero-shadow">
        <rect x={150} y={60} width={180} height={310} rx={22} className="fill-surface" />
        <IconCircle x={240} y={122} r={34} icon={icon} solid />
        {[0, 1, 2, 3].map((i) => (
          <g key={i}>
            <IconCircle x={184} y={196 + i * 44} r={10} icon="check" />
            <rect x={204} y={188 + i * 44} width={[96, 80, 92, 70][i]} height={6} rx={3} className="fill-line-strong" />
            <rect x={204} y={200 + i * 44} width={[70, 96, 60, 88][i]} height={6} rx={3} className="fill-brand-100" />
          </g>
        ))}
      </g>
      <Link d="M108 130 C140 130 130 160 150 160" from={[108, 130]} to={[150, 160]} />
      <Link d="M372 310 C340 310 350 280 330 280" from={[372, 310]} to={[330, 280]} delay={2} />
    </Stage>
  );
}
