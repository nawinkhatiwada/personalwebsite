import type { ProjectVisual as VisualKind } from "@/data/projects";
import { cn } from "@/lib/utils";

/**
 * Abstract, theme-aware illustrations — no stock photos, no screenshots of
 * confidential products. Each one hints at what the project is about.
 * Replace with a real screenshot later by passing an <Image> instead.
 */
const W = 480;
const H = 300;

const S = { stroke: "currentColor", vectorEffect: "non-scaling-stroke" as const };
const faint = { ...S, strokeOpacity: 0.18 };
const mid = { ...S, strokeOpacity: 0.45 };
const strong = { ...S, strokeOpacity: 0.9 };
const accent = { stroke: "var(--accent)", vectorEffect: "non-scaling-stroke" as const };

function Growth() {
  const pts = [
    [40, 238], [90, 226], [140, 230], [190, 204], [240, 196], [290, 160], [340, 150], [390, 104], [440, 70],
  ];
  const d = pts.map(([x, y], i) => `${i ? "L" : "M"}${x} ${y}`).join(" ");
  return (
    <>
      {pts.map(([x, y], i) => (
        <rect key={i} x={x - 9} y={y + 18} width={18} height={262 - y - 18} rx={2} fill="currentColor" fillOpacity={0.06 + i * 0.012} />
      ))}
      <path d={d} {...strong} strokeWidth={1.5} />
      <path d={`${d} L440 262 L40 262 Z`} fill="currentColor" fillOpacity={0.04} />
      {pts.slice(0, -1).map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={2.5} fill="var(--bg-sunken)" {...mid} />
      ))}
      <circle cx={440} cy={70} r={14} fill="var(--accent)" fillOpacity={0.14} />
      <circle cx={440} cy={70} r={4} fill="var(--accent)" />
      <g transform="translate(40 40)">
        {[0, 1, 2].map((i) => (
          <circle key={i} cx={i * 16} cy={0} r={11} fill="var(--bg-elevated)" {...mid} />
        ))}
        <text x={58} y={4} className="font-mono" fontSize={10} fill="currentColor" fillOpacity={0.5}>creators · brands</text>
      </g>
    </>
  );
}

function Waveform() {
  const rows = [
    { label: "EN", y: 80, amp: 30, seed: 1.3, active: false },
    { label: "NE", y: 150, amp: 34, seed: 2.1, active: true },
    { label: "ES", y: 220, amp: 26, seed: 3.7, active: false },
  ];
  return (
    <>
      {rows.map((r) => (
        <g key={r.label}>
          <text x={36} y={r.y + 4} className="font-mono" fontSize={10} fill={r.active ? "var(--accent)" : "currentColor"} fillOpacity={r.active ? 1 : 0.5}>
            {r.label}
          </text>
          <line x1={72} x2={444} y1={r.y} y2={r.y} {...faint} />
          {Array.from({ length: 62 }).map((_, i) => {
            const h = Math.abs(Math.sin(i * 0.37 * r.seed) * Math.cos(i * 0.11 + r.seed)) * r.amp + 2;
            return (
              <line
                key={i}
                x1={76 + i * 6}
                x2={76 + i * 6}
                y1={r.y - h / 2}
                y2={r.y + h / 2}
                strokeWidth={2}
                strokeLinecap="round"
                {...(r.active ? accent : mid)}
                strokeOpacity={r.active ? (i < 40 ? 0.95 : 0.3) : 0.4}
              />
            );
          })}
        </g>
      ))}
      <line x1={316} x2={316} y1={44} y2={256} {...accent} strokeWidth={1} />
      <rect x={312} y={40} width={8} height={8} transform="rotate(45 316 44)" fill="var(--accent)" />
    </>
  );
}

function Filmstrip() {
  return (
    <>
      <rect x={20} y={70} width={440} height={130} rx={6} fill="currentColor" fillOpacity={0.05} {...faint} />
      {Array.from({ length: 22 }).map((_, i) => (
        <g key={i}>
          <rect x={28 + i * 20} y={78} width={9} height={7} rx={1.5} fill="currentColor" fillOpacity={0.18} />
          <rect x={28 + i * 20} y={185} width={9} height={7} rx={1.5} fill="currentColor" fillOpacity={0.18} />
        </g>
      ))}
      {[0, 1, 2, 3, 4].map((i) => {
        const active = i === 2;
        const x = 34 + i * 84;
        return (
          <g key={i}>
            <rect x={x} y={94} width={76} height={84} rx={3} fill={active ? "var(--accent)" : "currentColor"} fillOpacity={active ? 0.12 : 0.06} {...(active ? accent : mid)} />
            {active ? <path d={`M${x + 32} ${120} L${x + 50} ${136} L${x + 32} ${152} Z`} fill="var(--accent)" /> : <path d={`M${x + 10} ${168} L${x + 30} ${140} L${x + 44} ${156} L${x + 56} ${146} L${x + 66} ${168}`} {...mid} />}
          </g>
        );
      })}
      <line x1={34} x2={446} y1={236} y2={236} {...faint} />
      <line x1={34} x2={246} y1={236} y2={236} {...strong} strokeWidth={2} />
      <circle cx={246} cy={236} r={5} fill="var(--accent)" />
      <text x={34} y={262} className="font-mono" fontSize={10} fill="currentColor" fillOpacity={0.5}>decode → process → render</text>
    </>
  );
}

function Compose() {
  return (
    <>
      <rect x={60} y={30} width={130} height={240} rx={18} fill="var(--bg-elevated)" {...mid} />
      <rect x={104} y={40} width={42} height={6} rx={3} fill="currentColor" fillOpacity={0.15} />
      <rect x={74} y={62} width={102} height={56} rx={8} fill="var(--accent)" fillOpacity={0.14} {...accent} />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x={74} y={130 + i * 40} width={102} height={30} rx={6} fill="currentColor" fillOpacity={0.05} {...faint} />
          <circle cx={90} cy={145 + i * 40} r={7} fill="currentColor" fillOpacity={0.14} />
          <rect x={104} y={141 + i * 40} width={56 - i * 8} height={4} rx={2} fill="currentColor" fillOpacity={0.3} />
          <rect x={104} y={149 + i * 40} width={36} height={3} rx={1.5} fill="currentColor" fillOpacity={0.15} />
        </g>
      ))}
      <g className="font-mono" fontSize={11} fill="currentColor">
        {[
          ["Scaffold", 0],
          ["Column", 1],
          ["Header", 2],
          ["LazyColumn", 2],
          ["Item", 3],
        ].map(([label, depth], i) => (
          <g key={i}>
            <text x={250 + (depth as number) * 22} y={78 + i * 40} fillOpacity={i === 2 ? 1 : 0.6} fill={i === 2 ? "var(--accent)" : "currentColor"}>
              {label}
            </text>
            {i > 0 ? (
              <path d={`M${238 + (depth as number) * 22} ${44 + i * 40} V${74 + i * 40} H${244 + (depth as number) * 22}`} {...faint} fill="none" />
            ) : null}
          </g>
        ))}
      </g>
      <path d="M176 90 C 210 90, 214 154, 246 154" {...accent} strokeDasharray="3 4" />
    </>
  );
}

function Neural() {
  const layers = [
    [70, 110, 150, 190, 230],
    [90, 130, 170, 210],
    [110, 150, 190],
    [150],
  ];
  const xs = [80, 190, 300, 410];
  return (
    <>
      {layers.slice(0, -1).map((layer, li) =>
        layer.map((y1, a) =>
          layers[li + 1].map((y2, b) => (
            <line key={`${li}-${a}-${b}`} x1={xs[li]} y1={y1} x2={xs[li + 1]} y2={y2} {...faint} strokeOpacity={(a + b + li) % 4 === 0 ? 0.5 : 0.12} />
          )),
        ),
      )}
      <path d={`M${xs[0]} 150 L${xs[1]} 130 L${xs[2]} 150 L${xs[3]} 150`} {...accent} strokeWidth={1.5} />
      {layers.map((layer, li) =>
        layer.map((y, i) => {
          const on = (li === 0 && y === 150) || (li === 1 && y === 130) || (li === 2 && y === 150) || li === 3;
          return <circle key={`${li}-${i}`} cx={xs[li]} cy={y} r={on ? 7 : 5.5} fill={on ? "var(--accent)" : "var(--bg-elevated)"} {...(on ? accent : mid)} />;
        }),
      )}
      <text x={80} y={272} className="font-mono" fontSize={10} fill="currentColor" fillOpacity={0.5}>voice · media · text → useful</text>
    </>
  );
}

function Sheet() {
  return (
    <>
      <rect x={165} y={24} width={150} height={252} rx={20} fill="var(--bg-elevated)" {...mid} />
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={181} y={150 + i * 26} width={118} height={16} rx={4} fill="currentColor" fillOpacity={0.06} />
      ))}
      <path d="M166 44 a20 20 0 0 1 20 -19 h108 a20 20 0 0 1 20 19 V128 a10 10 0 0 1 -10 10 H176 a10 10 0 0 1 -10 -10 Z" fill="var(--accent)" fillOpacity={0.12} {...accent} />
      <rect x={222} y={124} width={36} height={4} rx={2} fill="var(--accent)" />
      <rect x={182} y={56} width={70} height={6} rx={3} fill="currentColor" fillOpacity={0.35} />
      <rect x={182} y={72} width={110} height={4} rx={2} fill="currentColor" fillOpacity={0.15} />
      <rect x={182} y={84} width={92} height={4} rx={2} fill="currentColor" fillOpacity={0.15} />
      <path d="M350 70 V130 M342 120 L350 130 L358 120" {...mid} />
      <text x={340} y={150} className="font-mono" fontSize={10} fill="currentColor" fillOpacity={0.5}>slide</text>
    </>
  );
}

function Blueprint() {
  const boxes = [
    { x: 40, label: "View" },
    { x: 180, label: "Presenter" },
    { x: 320, label: "Model" },
  ];
  return (
    <>
      {Array.from({ length: 13 }).map((_, i) => (
        <line key={`v${i}`} x1={i * 40} x2={i * 40} y1={0} y2={H} {...faint} strokeOpacity={0.07} />
      ))}
      {Array.from({ length: 8 }).map((_, i) => (
        <line key={`h${i}`} x1={0} x2={W} y1={i * 40} y2={i * 40} {...faint} strokeOpacity={0.07} />
      ))}
      {boxes.map((b, i) => (
        <g key={b.label}>
          <rect x={b.x} y={110} width={120} height={80} rx={6} fill={i === 1 ? "var(--accent)" : "var(--bg-elevated)"} fillOpacity={i === 1 ? 0.12 : 1} {...(i === 1 ? accent : mid)} />
          <text x={b.x + 60} y={155} textAnchor="middle" className="font-mono" fontSize={12} fill={i === 1 ? "var(--accent)" : "currentColor"} fillOpacity={i === 1 ? 1 : 0.7}>
            {b.label}
          </text>
        </g>
      ))}
      <path d="M162 140 H178 M174 136 L178 140 L174 144" {...mid} />
      <path d="M178 160 H162 M166 156 L162 160 L166 164" {...mid} />
      <path d="M302 140 H318 M314 136 L318 140 L314 144" {...mid} />
      <path d="M318 160 H302 M306 156 L302 160 L306 164" {...mid} />
      <text x={40} y={240} className="font-mono" fontSize={10} fill="currentColor" fillOpacity={0.5}>RxJava · Dagger 2 · Kotlin</text>
    </>
  );
}

function Pin() {
  return (
    <>
      {[30, 60, 95, 135].map((r, i) => (
        <circle key={r} cx={240} cy={165} r={r} {...faint} strokeOpacity={0.3 - i * 0.05} strokeDasharray={i % 2 ? "2 5" : undefined} />
      ))}
      <path d="M20 210 C 120 180, 160 250, 260 220 S 420 170, 470 196" {...faint} strokeOpacity={0.3} strokeWidth={8} strokeLinecap="round" />
      <path d="M60 40 C 120 90, 140 60, 220 110 S 330 120, 460 60" {...faint} strokeOpacity={0.22} strokeWidth={5} strokeLinecap="round" />
      <circle cx={240} cy={165} r={18} fill="var(--accent)" fillOpacity={0.15} />
      <path d="M240 165 C 240 165, 214 132, 214 112 a26 26 0 0 1 52 0 C 266 132, 240 165, 240 165 Z" fill="var(--accent)" />
      <circle cx={240} cy={112} r={9} fill="var(--bg-sunken)" />
      <text x={290} y={170} className="font-mono" fontSize={10} fill="currentColor" fillOpacity={0.55}>getLocation() → lat, lng</text>
    </>
  );
}

function Branch() {
  return (
    <>
      <path d="M40 200 H440" {...strong} strokeWidth={1.5} />
      <path d="M120 200 C 150 200, 150 120, 190 120 H330 C 370 120, 370 200, 400 200" {...accent} strokeWidth={1.5} />
      <path d="M220 200 C 240 200, 240 250, 270 250 H300" {...mid} />
      {[40, 80, 120, 220, 280, 360, 400, 440].map((x) => (
        <circle key={x} cx={x} cy={200} r={6} fill="var(--bg-sunken)" {...strong} />
      ))}
      {[190, 240, 290, 330].map((x) => (
        <circle key={x} cx={x} cy={120} r={6} fill="var(--accent)" />
      ))}
      <circle cx={300} cy={250} r={5} fill="var(--bg-sunken)" {...mid} />
      <text x={190} y={98} className="font-mono" fontSize={10} fill="var(--accent)">feature/pro-tools</text>
      <text x={40} y={232} className="font-mono" fontSize={10} fill="currentColor" fillOpacity={0.5}>main</text>
    </>
  );
}

const visuals: Record<VisualKind, () => React.ReactElement> = {
  growth: Growth,
  waveform: Waveform,
  filmstrip: Filmstrip,
  compose: Compose,
  neural: Neural,
  sheet: Sheet,
  blueprint: Blueprint,
  pin: Pin,
  branch: Branch,
};

export function ProjectVisual({ kind, className, wide }: { kind: VisualKind; className?: string; wide?: boolean }) {
  const Visual = visuals[kind];
  return (
    <div className={cn("relative overflow-hidden rounded-xl border border-line bg-bg-sunken text-fg", className)}>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        role="presentation"
        aria-hidden
        fill="none"
        className={cn("mx-auto block h-auto w-full transition-transform group-hover:scale-[1.025]", wide && "max-w-3xl md:py-6")}
        style={{ transitionDuration: "900ms", transitionTimingFunction: "var(--ease-out-expo)" }}
      >
        <Visual />
      </svg>
    </div>
  );
}
