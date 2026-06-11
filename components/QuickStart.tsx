'use client'

import { useState } from 'react'

const GITHUB = 'https://github.com/meAnkit18/homiresearch'

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false)

  function copy() {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }

  return (
    <button
      onClick={copy}
      className="shrink-0 flex items-center gap-1.5 text-muted hover:text-ink transition-colors text-[11px] font-medium tracking-wide"
      aria-label="Copy to clipboard"
    >
      {copied ? (
        <>
          <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
            <path d="M2 7l3 3 6-6" stroke="#1f8a65" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className="text-semantic-success">Copied</span>
        </>
      ) : (
        <>
          <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
            <rect x="4.5" y="4.5" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="1" />
            <path d="M4.5 8.5H3a1 1 0 01-1-1V3a1 1 0 011-1h4.5a1 1 0 011 1v1.5" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
          </svg>
          Copy
        </>
      )}
    </button>
  )
}

function CodeBlock({ children, copyText }: { children: string; copyText?: string }) {
  return (
    <div className="relative group">
      <pre className="bg-canvas-soft border border-hairline rounded-lg px-5 pt-5 pb-5 font-mono text-code text-body leading-relaxed overflow-x-auto">
        <code>{children}</code>
      </pre>
      <div className="absolute top-3.5 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
        <CopyButton text={copyText ?? children} />
      </div>
    </div>
  )
}

const ONE_LINER = `git clone ${GITHUB} && cd homiresearch && npm install && npm run dev`

const CLOUD_STEPS = `# 1. Clone and install
git clone ${GITHUB}
cd homiresearch
npm install

# 2. Add your API key
cp .env.example .env
# OPENCODE_API_KEY=sk-your-key-here   ← paste here
# TAVILY_API_KEY=tvly-your-key-here   ← optional, improves search

# 3. Run
npm run dev`

const LOCAL_STEPS = `# 1. Install Ollama and pull a model
brew install ollama          # macOS
# curl https://ollama.ai/install.sh | sh  ← Linux
ollama pull llama3.2         # ~2 GB download

# 2. Clone and install (no API key needed)
git clone ${GITHUB}
cd homiresearch
npm install

# 3. Run — then Settings → Ollama → pick model
npm run dev`

export default function QuickStart() {
  return (
    <section id="setup" className="section-pad px-6 border-t border-hairline">
      <div className="max-w-content mx-auto">
        <div className="mb-10">
          <p className="text-caption-upper uppercase tracking-[0.88px] text-muted font-semibold mb-3">
            Setup
          </p>
          <h2 className="text-display-lg font-normal text-ink max-w-xl">
            Running in under two minutes.
          </h2>
        </div>

        {/* One-liner */}
        <div className="mb-12">
          <p className="text-body-sm text-muted mb-3 uppercase tracking-[0.88px] font-semibold text-[10px]">
            One-liner — clone, install &amp; run
          </p>
          <div className="relative group bg-ink rounded-lg overflow-hidden">
            <div className="flex items-center gap-3 px-5 py-4">
              <span className="text-muted-soft font-mono text-code shrink-0 select-none">$</span>
              <pre className="font-mono text-code text-canvas-soft flex-1 overflow-x-auto whitespace-pre">
                <code>{ONE_LINER}</code>
              </pre>
              <div className="shrink-0">
                <CopyButton text={ONE_LINER} />
              </div>
            </div>
          </div>
          <p className="text-body-sm text-muted mt-3">
            Requires Node.js v18+ and either an{' '}
            <a href="https://opencode.ai" target="_blank" rel="noopener noreferrer" className="text-ink underline underline-offset-2">
              opencode.ai
            </a>{' '}
            API key or{' '}
            <a href="https://ollama.ai" target="_blank" rel="noopener noreferrer" className="text-ink underline underline-offset-2">
              Ollama
            </a>{' '}
            running locally.
          </p>
        </div>

        {/* GitHub CTA */}
        <div className="bg-surface-card border border-hairline rounded-lg p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-12">
          <div>
            <p className="text-title-sm font-semibold text-ink mb-1">meAnkit18 / homiresearch</p>
            <p className="text-body-sm text-body">Open source · MIT license · contributions welcome</p>
          </div>
          <a
            href={GITHUB}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-ink text-canvas text-button px-5 py-2.5 rounded-md hover:opacity-90 transition-opacity h-10 flex items-center gap-2 shrink-0"
          >
            <svg width="15" height="15" viewBox="0 0 16 16" fill="currentColor">
              <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
            </svg>
            Open on GitHub
          </a>
        </div>

        {/* Step-by-step */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Cloud */}
          <div className="flex flex-col gap-5">
            <div className="flex items-center gap-3">
              <span className="bg-[#9fc9a2] text-ink text-[10px] uppercase tracking-[0.88px] font-semibold px-2.5 py-0.5 rounded-pill">
                Cloud
              </span>
              <h3 className="text-title-md font-semibold text-ink">opencode.ai — free models</h3>
            </div>
            <CodeBlock copyText={CLOUD_STEPS}>{CLOUD_STEPS}</CodeBlock>
            <div className="flex flex-col gap-2">
              <p className="text-body-sm text-body">
                Get a free API key at{' '}
                <a href="https://opencode.ai" target="_blank" rel="noopener noreferrer" className="font-mono text-code text-ink underline underline-offset-2">
                  opencode.ai
                </a>
                . Free models are pre-configured for both planner and researcher roles — no model selection needed.
              </p>
            </div>
          </div>

          {/* Local */}
          <div className="flex flex-col gap-5">
            <div className="flex items-center gap-3">
              <span className="bg-[#9fbbe0] text-ink text-[10px] uppercase tracking-[0.88px] font-semibold px-2.5 py-0.5 rounded-pill">
                Local
              </span>
              <h3 className="text-title-md font-semibold text-ink">Ollama — fully offline</h3>
            </div>
            <CodeBlock copyText={LOCAL_STEPS}>{LOCAL_STEPS}</CodeBlock>
            <p className="text-body-sm text-body">
              No data leaves your machine. The settings panel auto-detects running Ollama
              models — no config file edits needed.
            </p>
          </div>
        </div>

        {/* Requirements chips */}
        <div className="mt-10 flex flex-wrap gap-2.5">
          {[
            { label: 'Node.js v18+', required: true },
            { label: 'npm v9+', required: true },
            { label: 'opencode.ai key  OR  Ollama', required: true },
            { label: 'Tavily key', required: false },
          ].map((r) => (
            <span
              key={r.label}
              className="bg-surface-card border border-hairline rounded-md px-4 py-2 text-body-sm text-body font-mono text-code flex items-center gap-2"
            >
              {r.required ? (
                <span className="w-1.5 h-1.5 rounded-full bg-semantic-success shrink-0" />
              ) : (
                <span className="w-1.5 h-1.5 rounded-full bg-hairline-strong shrink-0" />
              )}
              {r.label}
              {!r.required && <span className="text-muted-soft text-[10px]">optional</span>}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
