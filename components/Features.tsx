const features = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <circle cx="10" cy="10" r="7.5" stroke="currentColor" strokeWidth="1.25" />
        <path d="M7 10l2 2 4-4" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: 'Transparent reasoning',
    body: 'Every agent emits a live reasoning field visible in the UI. You see what each researcher found, what it claimed, and why — not just the final answer.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <rect x="2.5" y="5.5" width="5" height="9" rx="1" stroke="currentColor" strokeWidth="1.25" />
        <rect x="7.5" y="3.5" width="5" height="13" rx="1" stroke="currentColor" strokeWidth="1.25" />
        <rect x="12.5" y="7.5" width="5" height="7" rx="1" stroke="currentColor" strokeWidth="1.25" />
      </svg>
    ),
    title: 'Genuine parallelism',
    body: 'Researcher agents don\'t queue — they run simultaneously via Promise.allSettled. A single slow or failing agent never blocks the rest.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path d="M4 10h12M10 4v12" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
        <circle cx="10" cy="10" r="7.5" stroke="currentColor" strokeWidth="1.25" />
      </svg>
    ),
    title: 'Conflict resolution',
    body: 'When two agents disagree on a fact, an adversarial verifier adjudicates using raw source text — not the agent that made the original claim.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path d="M5 6h10M5 10h7M5 14h4" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
        <rect x="2.5" y="2.5" width="15" height="15" rx="2" stroke="currentColor" strokeWidth="1.25" />
      </svg>
    ),
    title: 'Streaming report',
    body: 'The final report writes itself token by token in the UI. No waiting — you read as the synthesizer writes, with full markdown rendering.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path d="M3.5 6.5A5.5 5.5 0 0110 2a5.5 5.5 0 015.5 5.5c0 4-5.5 10.5-5.5 10.5S3.5 10.5 3.5 6.5z" stroke="currentColor" strokeWidth="1.25" />
        <circle cx="10" cy="7" r="1.5" stroke="currentColor" strokeWidth="1.25" />
      </svg>
    ),
    title: 'Source-linked claims',
    body: 'Every factual claim extracted by a researcher is linked to the source URL it came from. The report cites its evidence.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <rect x="2.5" y="2.5" width="15" height="15" rx="2" stroke="currentColor" strokeWidth="1.25" />
        <path d="M6.5 10h7M6.5 7h7M6.5 13h4" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
      </svg>
    ),
    title: 'Session history',
    body: 'Every research session is saved to disk and available in the history panel. Revisit, copy, and compare past reports without re-running.',
  },
]

export default function Features() {
  return (
    <section id="features" className="section-pad px-6 border-t border-hairline bg-surface-card">
      <div className="max-w-content mx-auto">
        <div className="mb-12">
          <p className="text-caption-upper uppercase tracking-[0.88px] text-muted font-semibold mb-3">
            What makes it different
          </p>
          <h2 className="text-display-lg font-normal text-ink max-w-xl">
            Not a black box. Every decision is visible.
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-hairline rounded-lg overflow-hidden border border-hairline">
          {features.map((f, i) => (
            <div key={i} className="bg-surface-card p-8 flex flex-col gap-4">
              <div className="text-muted">{f.icon}</div>
              <h3 className="text-title-md font-semibold text-ink">{f.title}</h3>
              <p className="text-body-sm text-body leading-relaxed">{f.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
