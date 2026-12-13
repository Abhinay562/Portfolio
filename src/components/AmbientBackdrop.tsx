const FLOATING_NODES = [
  { top: '14%', left: '8%', color: 'bg-cyan-400/45', size: 'h-1.5 w-1.5' },
  { top: '26%', left: '88%', color: 'bg-emerald-400/40', size: 'h-2 w-2' },
  { top: '44%', left: '16%', color: 'bg-emerald-400/35', size: 'h-1 w-1' },
  { top: '58%', left: '82%', color: 'bg-cyan-400/40', size: 'h-1.5 w-1.5' },
  { top: '74%', left: '12%', color: 'bg-cyan-400/35', size: 'h-1.5 w-1.5' },
  { top: '86%', left: '72%', color: 'bg-emerald-400/35', size: 'h-1 w-1' },
];

export function AmbientBackdrop() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Subtle glowing perspective data grid */}
      <div className="perspective-data-grid absolute inset-x-0 top-0 h-[75vh] opacity-65" />

      {/* Soft radial cyan & emerald ambient light blurs */}
      <div className="absolute -top-36 -left-24 h-[420px] w-[420px] rounded-full bg-cyan-500/12 blur-[120px]" />
      <div className="absolute top-[38%] -right-32 h-[440px] w-[440px] rounded-full bg-emerald-500/10 blur-[130px]" />
      <div className="absolute -bottom-32 left-1/3 h-[380px] w-[380px] rounded-full bg-cyan-500/8 blur-[120px]" />

      {/* Faint floating data nodes */}
      {FLOATING_NODES.map((node, index) => (
        <span
          key={index}
          className={`absolute rounded-full ${node.size} ${node.color}`}
          style={{ top: node.top, left: node.left }}
        />
      ))}
    </div>
  );
}
