function Pill({
  color,
  label,
}: {
  color: string
  label: string
}) {
  return (
    <span
      className="inline-flex items-center px-2.5 py-0.5 rounded-pill text-caption-upper uppercase tracking-[0.88px] font-semibold text-ink text-[10px]"
      style={{ backgroundColor: color }}
    >
      {label}
    </span>
  )
}

function ProgressBar({ width, color = '#9fc9a2' }: { width: string; color?: string }) {
  return (
    <div className="flex-1 h-1.5 bg-hairline rounded-pill overflow-hidden">
      <div className="h-full rounded-pill" style={{ width, backgroundColor: color }} />
    </div>
  )
}

export default function PipelineMockup() {
  return (
    <div className="bg-surface-card border border-hairline rounded-lg overflow-hidden text-left max-w-3xl mx-auto shadow-[0_0_0_1px_#e6e5e0]">
      {/* Window chrome */}
      <div className="flex items-center gap-2 px-4 py-3 border-b border-hairline bg-canvas-soft">
        <span className="w-3 h-3 rounded-full bg-hairline-strong" />
        <span className="w-3 h-3 rounded-full bg-hairline-strong" />
        <span className="w-3 h-3 rounded-full bg-hairline-strong" />
        <span className="flex-1 text-center font-mono text-caption text-muted-soft">
          HomiResearcher
        </span>
      </div>

      {/* Query row */}
      <div className="flex items-center gap-3 px-5 py-4 border-b border-hairline-soft bg-canvas-soft">
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="text-muted shrink-0">
          <circle cx="6" cy="6" r="4.5" stroke="currentColor" strokeWidth="1.25" />
          <path d="M9.5 9.5l2.5 2.5" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
        </svg>
        <span className="font-mono text-code text-ink flex-1">
          Compare the top AI coding assistants in 2025
        </span>
        <Pill color="#9fbbe0" label="research" />
      </div>

      {/* Phase 1 — Planner */}
      <div className="px-5 py-4 border-b border-hairline-soft">
        <div className="flex items-center gap-2 mb-3">
          <Pill color="#dfa88f" label="thinking" />
          <span className="font-mono text-code text-muted">Planning 4 research tasks…</span>
        </div>
        <div className="flex flex-col gap-1.5 pl-1">
          {[
            'Pricing & subscription plans',
            'Feature & capability analysis',
            'IDE integrations & setup UX',
            'Community sentiment & reviews',
          ].map((task, i) => (
            <div key={i} className="flex items-center gap-2">
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className="text-semantic-success shrink-0">
                <path d="M2 6l3 3 5-5" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span className="font-mono text-code text-body">{task}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Phase 2 — Parallel research */}
      <div className="px-5 py-4 border-b border-hairline-soft">
        <div className="flex items-center gap-2 mb-3">
          <Pill color="#9fc9a2" label="grep" />
          <Pill color="#9fbbe0" label="read" />
          <span className="font-mono text-code text-muted">4 agents running in parallel…</span>
        </div>
        <div className="flex flex-col gap-2.5 pl-1">
          {[
            { label: 'Agent 1 — Pricing', pct: '100%', status: 'done', color: '#9fc9a2' },
            { label: 'Agent 2 — Features', pct: '72%', status: 'scraping…', color: '#9fbbe0' },
            { label: 'Agent 3 — Integrations', pct: '100%', status: 'done', color: '#9fc9a2' },
            { label: 'Agent 4 — Reviews', pct: '40%', status: 'searching…', color: '#dfa88f' },
          ].map((a) => (
            <div key={a.label} className="flex items-center gap-3">
              <span className="font-mono text-code text-body w-44 shrink-0">{a.label}</span>
              <ProgressBar width={a.pct} color={a.pct === '100%' ? '#9fc9a2' : '#9fbbe0'} />
              <span className="font-mono text-code text-muted w-24 text-right shrink-0">{a.status}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Phase 3 — Conflict detection */}
      <div className="px-5 py-4 border-b border-hairline-soft">
        <div className="flex items-center gap-2 mb-3">
          <Pill color="#c0a8dd" label="edit" />
          <span className="font-mono text-code text-muted">Verifying claims…</span>
        </div>
        <div className="pl-1 flex flex-col gap-1.5">
          <div className="flex items-start gap-2">
            <span className="text-[#c08532] font-mono text-code shrink-0">⚠</span>
            <span className="font-mono text-code text-body">
              Conflict: Copilot price — Agent 1 says $10/mo, Agent 3 says $19/mo
            </span>
          </div>
          <div className="flex items-center gap-2">
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className="text-semantic-success shrink-0">
              <path d="M2 6l3 3 5-5" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span className="font-mono text-code text-body">Resolved: $10/mo individual · $19/mo business</span>
          </div>
        </div>
      </div>

      {/* Phase 4 — Synthesis */}
      <div className="px-5 py-4">
        <div className="flex items-center gap-2 mb-3">
          <Pill color="#c08532" label="done" />
          <span className="font-mono text-code text-muted">Writing report…</span>
        </div>
        <div className="pl-1 font-mono text-code text-body leading-relaxed">
          <div className="text-ink font-semibold mb-1"># AI Coding Assistants 2025</div>
          <div className="text-body mb-0.5">## Executive Summary</div>
          <div className="text-body">
            GitHub Copilot leads in IDE integration across VS Code, JetBrains,
            and Neovim. Cursor differentiates with…
            <span className="cursor-blink text-primary font-semibold">▋</span>
          </div>
        </div>
      </div>
    </div>
  )
}
