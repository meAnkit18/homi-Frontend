const steps = [
  {
    pill: { color: '#dfa88f', label: 'thinking' },
    phase: '01',
    title: 'Workflow generation',
    body: 'The Planner decomposes your query into 3–6 focused sub-tasks, each with a targeted search query and a rationale. Tasks stream in one by one — you watch the system decide what to research before it starts.',
    detail: 'Powered by a smart LLM with structured-output prompting.',
  },
  {
    pill: { color: '#9fc9a2', label: 'grep' },
    phase: '02',
    title: 'Parallel research',
    body: 'All N researcher agents launch simultaneously via Promise.allSettled. Each agent searches with Tavily (or DuckDuckGo), scrapes the top sources, and extracts 3–5 specific factual claims.',
    detail: 'A failed agent never kills the pipeline — partial results reach synthesis.',
  },
  {
    pill: { color: '#c0a8dd', label: 'edit' },
    phase: '03',
    title: 'Adversarial verification',
    body: 'A dedicated Verifier compares claims across all agents. When two researchers disagree, a secondary adjudicator resolves the conflict using the raw source text — not the agent that made the claim.',
    detail: 'Designed to avoid self-preferential bias in conflict resolution.',
  },
  {
    pill: { color: '#c08532', label: 'done' },
    phase: '04',
    title: 'Streaming synthesis',
    body: 'The Synthesizer receives all verified findings and writes a structured markdown report — streaming token by token to the UI. The report writes itself in real time.',
    detail: 'Sessions are saved to disk and browsable in the history panel.',
  },
]

function Pill({ color, label }: { color: string; label: string }) {
  return (
    <span
      className="inline-flex items-center px-2.5 py-0.5 rounded-pill text-[10px] uppercase tracking-[0.88px] font-semibold text-ink"
      style={{ backgroundColor: color }}
    >
      {label}
    </span>
  )
}

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="section-pad px-6 border-t border-hairline">
      <div className="max-w-content mx-auto">
        {/* Section label */}
        <div className="mb-12">
          <p className="text-caption-upper uppercase tracking-[0.88px] text-muted font-semibold mb-3">
            The research pipeline
          </p>
          <h2 className="text-display-lg font-normal text-ink max-w-xl">
            Four phases. Full visibility at every step.
          </h2>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-hairline rounded-lg overflow-hidden border border-hairline">
          {steps.map((step, i) => (
            <div key={i} className="bg-canvas p-8 flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <Pill color={step.pill.color} label={step.pill.label} />
                <span className="text-caption-upper text-muted-soft font-semibold tracking-[0.88px] uppercase text-[10px]">
                  Phase {step.phase}
                </span>
              </div>
              <h3 className="text-display-sm font-normal text-ink">{step.title}</h3>
              <p className="text-body-md text-body leading-relaxed">{step.body}</p>
              <p className="text-body-sm text-muted border-t border-hairline-soft pt-3 mt-auto">
                {step.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
