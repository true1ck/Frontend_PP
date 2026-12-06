export type HeroBackdropVariant = 'default' | 'co-founder' | 'none';

/** Precomputed 2D Fibonacci sphere constellation matching TechSphere's golden-angle web.
 *  Centered so it scales effortlessly across mobile, desktop, and 4K displays while
 *  keeping `FluidBackground` completely visible underneath in light mode. */
const round2 = (v: number) => Math.round(v * 100) / 100;

const SPHERE_NODES = (() => {
    const pts: { x: number; y: number; z: number; sx: string; sy: string; r: string; nodeOp: string }[] = [];
    const n = 52;
    const phi = Math.PI * (3 - Math.sqrt(5));
    const cx = 960;
    const cy = 440;
    const radius = 500;

    for (let i = 0; i < n; i++) {
        const y = 1 - (i / (n - 1)) * 2;
        const r = Math.sqrt(Math.max(0, 1 - y * y));
        const theta = phi * i + 0.45;
        const x3 = Math.cos(theta) * r;
        const z3 = Math.sin(theta) * r;
        const y3 = y * Math.cos(0.24) - z3 * Math.sin(0.24);
        const zRot = y * Math.sin(0.24) + z3 * Math.cos(0.24);
        const depth = 0.35 + 0.65 * Math.max(0, (zRot + 1) / 2);
        pts.push({
            x: x3,
            y: y3,
            z: zRot,
            sx: round2(cx + x3 * radius).toFixed(2),
            sy: round2(cy + y3 * radius).toFixed(2),
            r: round2(2.2 + 2 * depth).toFixed(2),
            nodeOp: round2(depth * 0.55).toFixed(2),
        });
    }
    return pts;
})();

const SPHERE_EDGES = (() => {
    const edges: { x1: string; y1: string; x2: string; y2: string; strokeOp: string }[] = [];
    for (let i = 0; i < SPHERE_NODES.length; i++) {
        const near: { d: number; j: number }[] = [];
        for (let j = i + 1; j < SPHERE_NODES.length; j++) {
            const dx = SPHERE_NODES[i].x - SPHERE_NODES[j].x;
            const dy = SPHERE_NODES[i].y - SPHERE_NODES[j].y;
            const dz = SPHERE_NODES[i].z - SPHERE_NODES[j].z;
            const d = Math.sqrt(dx * dx + dy * dy + dz * dz);
            if (d < 0.7) near.push({ d, j });
        }
        near.sort((a, b) => a.d - b.d);
        for (const { j } of near.slice(0, 4)) {
            const depth = 0.45 + 0.55 * Math.max(0, (SPHERE_NODES[i].z + SPHERE_NODES[j].z + 2) / 4);
            edges.push({
                x1: SPHERE_NODES[i].sx,
                y1: SPHERE_NODES[i].sy,
                x2: SPHERE_NODES[j].sx,
                y2: SPHERE_NODES[j].sy,
                strokeOp: round2(depth * 0.32).toFixed(2),
            });
        }
    }
    return edges;
})();

export default function HeroBackdrop({ variant = 'default' }: { variant?: HeroBackdropVariant }) {
    if (variant === 'none') return null;

    return (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden select-none">
            <svg
                viewBox="0 0 1920 880"
                preserveAspectRatio="xMidYMid slice"
                className="hero-constellation h-full w-full"
                fill="none"
            >
                <defs>
                    <radialGradient id="constellation-fade" cx="50%" cy="46%" r="50%">
                        <stop offset="0%" stopColor="white" stopOpacity="0.34" />
                        <stop offset="52%" stopColor="white" stopOpacity="0.96" />
                        <stop offset="100%" stopColor="white" stopOpacity="0" />
                    </radialGradient>
                    <mask id="constellation-mask">
                        <rect width="1920" height="880" fill="url(#constellation-fade)" />
                    </mask>
                </defs>
                <g mask="url(#constellation-mask)">
                    {SPHERE_EDGES.map((edge, idx) => (
                        <line
                            key={idx}
                            x1={edge.x1}
                            y1={edge.y1}
                            x2={edge.x2}
                            y2={edge.y2}
                            stroke="var(--brand)"
                            strokeWidth="1.35"
                            strokeOpacity={edge.strokeOp}
                        />
                    ))}
                    {SPHERE_NODES.map((pt, idx) => (
                        <circle
                            key={idx}
                            cx={pt.sx}
                            cy={pt.sy}
                            r={pt.r}
                            fill="var(--brand)"
                            fillOpacity={pt.nodeOp}
                        />
                    ))}
                </g>
            </svg>
        </div>
    );
}
