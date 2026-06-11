import PipelineMockup from './PipelineMockup'

export default function Hero() {
  return (
    <section className="section-pad px-6 text-center">
      <div className="max-w-content mx-auto">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-surface-card border border-hairline rounded-pill px-3 py-1 mb-8">
          <span className="w-1.5 h-1.5 rounded-full bg-semantic-success" />
          <span className="text-caption-upper uppercase tracking-[0.88px] text-muted font-semibold">
            Open source · free to use
          </span>
        </div>

        {/* Display headline */}
        <h1 className="text-[clamp(36px,7vw,72px)] font-normal leading-[1.1] tracking-[-0.03em] text-ink mb-6 max-w-3xl mx-auto">
          Research on autopilot.
        </h1>

        <p className="text-body-md text-body max-w-xl mx-auto mb-10 leading-relaxed">
          Type one question. Parallel AI agents search, scrape, and extract. Adversarial
          verification catches contradictions. A structured report streams back — live.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-16">
          <a
            href="https://github.com/meAnkit18/homiresearch"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-ink text-canvas text-button px-6 py-3 rounded-md hover:opacity-90 transition-opacity h-11 flex items-center gap-2 font-medium"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
              <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
            </svg>
            View on GitHub
          </a>
          <a
            href="#setup"
            className="text-button text-body hover:text-ink transition-colors flex items-center gap-1.5 h-11"
          >
            Set up in 2 minutes
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M3 7h8M7 3l4 4-4 4" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>

        {/* Pipeline mockup */}
        <PipelineMockup />
      </div>
    </section>
  )
}
