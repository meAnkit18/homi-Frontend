const decisions = [
  {
    choice: 'Electron',
    vs: 'Web app / CLI',
    reason:
      'Real window, full Node.js in the main process, filesystem access for session storage. Runs everywhere with one codebase.',
  },
  {
    choice: 'TypeScript in main process',
    vs: 'Python sidecar',
    reason:
      'No subprocess, no port management, no CORS. IPC is how Electron is designed to work. Promise.allSettled is all the orchestration we need.',
  },
  {
    choice: 'OpenAI-compatible client',
    vs: 'Anthropic SDK',
    reason:
      'Any endpoint via baseURL — opencode.ai, Ollama, Groq, Together. Zero code changes to switch providers. The Anthropic SDK only talks to Anthropic.',
  },
  {
    choice: 'Zustand',
    vs: 'Redux / Context',
    reason:
      'Selector-based subscriptions. Agent updates arrive every ~200ms — Context would re-render everything. Zustand re-renders only the component that subscribed.',
  },
  {
    choice: 'JSON file storage',
    vs: 'SQLite',
    reason:
      'SQLite in Electron requires a native .node binary compiled for the Electron Node.js version. For 50 sessions, a JSON file is completely adequate.',
  },
  {
    choice: 'Tavily + DDG fallback',
    vs: 'SerpAPI / Bing',
    reason:
      'Tavily is purpose-built for LLM agents — returns clean structured text, not raw HTML. DuckDuckGo HTML fallback adds zero-cost resilience with no API key.',
  },
]

export default function TechDecisions() {
  return (
    <section className="section-pad px-6 border-t border-hairline bg-surface-card">
      <div className="max-w-content mx-auto">
        <div className="mb-12">
          <p className="text-caption-upper uppercase tracking-[0.88px] text-muted font-semibold mb-3">
            Engineering decisions
          </p>
          <h2 className="text-display-lg font-normal text-ink max-w-2xl">
            Every choice was deliberate. Here is the reasoning.
          </h2>
        </div>

        <div className="flex flex-col divide-y divide-hairline border border-hairline rounded-lg overflow-hidden">
          {decisions.map((d, i) => (
            <div key={i} className="bg-surface-card px-8 py-6 grid grid-cols-1 md:grid-cols-[200px_140px_1fr] gap-4 md:gap-8 items-start">
              <div>
                <span className="text-title-sm font-semibold text-ink">{d.choice}</span>
              </div>
              <div>
                <span className="text-body-sm text-muted-soft line-through">{d.vs}</span>
              </div>
              <p className="text-body-sm text-body leading-relaxed">{d.reason}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
