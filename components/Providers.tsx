const providers = [
  {
    name: 'opencode.ai',
    badge: 'Free cloud',
    badgeColor: '#9fc9a2',
    description: 'Pre-configured. Get an API key, drop it in .env, and start. Free models for both smart and fast roles.',
    note: 'nemotron-3-ultra-free · mimo-v2.5-free',
  },
  {
    name: 'Ollama',
    badge: 'Local · offline',
    badgeColor: '#9fbbe0',
    description: 'Full local execution. No API key, no data leaving your machine. Auto-detects running models from the settings panel.',
    note: 'llama3.2 · mistral · gemma2',
  },
  {
    name: 'Custom endpoint',
    badge: 'Any provider',
    badgeColor: '#c0a8dd',
    description: 'Any OpenAI-compatible endpoint: Groq, Together, vLLM, or your own. Set the Base URL and API key — the rest is identical.',
    note: 'Groq · Together · vLLM · …',
  },
]

function Badge({ color, label }: { color: string; label: string }) {
  return (
    <span
      className="inline-flex items-center px-2.5 py-0.5 rounded-pill text-[10px] uppercase tracking-[0.88px] font-semibold text-ink"
      style={{ backgroundColor: color }}
    >
      {label}
    </span>
  )
}

export default function Providers() {
  return (
    <section id="providers" className="section-pad px-6 border-t border-hairline">
      <div className="max-w-content mx-auto">
        <div className="mb-12">
          <p className="text-caption-upper uppercase tracking-[0.88px] text-muted font-semibold mb-3">
            Provider flexibility
          </p>
          <h2 className="text-display-lg font-normal text-ink max-w-2xl">
            Runs on any LLM. Free cloud, local, or custom.
          </h2>
          <p className="text-body-md text-body mt-4 max-w-xl leading-relaxed">
            The OpenAI-compatible client means zero code changes to switch providers.
            One app, any backend.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {providers.map((p, i) => (
            <div key={i} className="bg-surface-card border border-hairline rounded-lg p-8 flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <h3 className="text-title-md font-semibold text-ink">{p.name}</h3>
                <Badge color={p.badgeColor} label={p.badge} />
              </div>
              <p className="text-body-sm text-body leading-relaxed flex-1">{p.description}</p>
              <div className="font-mono text-code text-muted border-t border-hairline-soft pt-3">
                {p.note}
              </div>
            </div>
          ))}
        </div>

        {/* Search fallback note */}
        <div className="mt-8 bg-canvas-soft border border-hairline rounded-lg p-6 flex gap-4 items-start">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-muted shrink-0 mt-0.5">
            <circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeWidth="1" />
            <path d="M8 7v4M8 5.5v.5" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
          </svg>
          <div>
            <p className="text-body-sm text-body leading-relaxed">
              <strong className="text-ink font-semibold">Search is optional.</strong>{' '}
              Add a Tavily API key for structured LLM-optimised results. Without one, the app
              falls back to DuckDuckGo HTML scraping automatically — no configuration needed.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
