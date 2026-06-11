import HomiLogo from './HomiLogo'

interface FooterLink {
  label: string
  href: string
  external?: boolean
}

const cols: { heading: string; links: FooterLink[] }[] = [
  {
    heading: 'Product',
    links: [
      { label: 'How it works', href: '#how-it-works' },
      { label: 'Features', href: '#features' },
      { label: 'Quick start', href: '#download' },
      { label: 'Providers', href: '#providers' },
    ],
  },
  {
    heading: 'Open source',
    links: [
      { label: 'GitHub', href: 'https://github.com/meAnkit18/homiresearch', external: true },
      { label: 'Issues', href: 'https://github.com/meAnkit18/homiresearch/issues', external: true },
      { label: 'Releases', href: 'https://github.com/meAnkit18/homiresearch/releases', external: true },
    ],
  },
  {
    heading: 'Stack',
    links: [
      { label: 'Electron', href: 'https://electronjs.org', external: true },
      { label: 'opencode.ai', href: 'https://opencode.ai', external: true },
      { label: 'Ollama', href: 'https://ollama.ai', external: true },
      { label: 'Tavily', href: 'https://tavily.com', external: true },
    ],
  },
]

export default function Footer() {
  return (
    <footer className="border-t border-hairline bg-canvas px-6" style={{ paddingTop: 64, paddingBottom: 48 }}>
      <div className="max-w-content mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-[1fr_auto_auto_auto] gap-12 mb-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1 flex flex-col gap-4">
            <div className="flex items-center gap-2.5">
              <HomiLogo size={24} />
              <span className="text-[15px] font-semibold text-ink tracking-tight">HomiResearcher</span>
            </div>
            <p className="text-body-sm text-body leading-relaxed max-w-[220px]">
              Multi-agent autonomous research for your desktop. Open source and free.
            </p>
            <p className="text-body-sm text-muted-soft">
              Built with Electron · React · TypeScript
            </p>
          </div>

          {/* Link columns */}
          {cols.map((col) => (
            <div key={col.heading} className="flex flex-col gap-3">
              <p className="text-caption-upper uppercase tracking-[0.88px] font-semibold text-muted text-[10px]">
                {col.heading}
              </p>
              {col.links.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  target={l.external ? '_blank' : undefined}
                  rel={l.external ? 'noopener noreferrer' : undefined}
                  className="text-body-sm text-body hover:text-ink transition-colors"
                >
                  {l.label}
                </a>
              ))}
            </div>
          ))}
        </div>

        {/* Bottom row */}
        <div className="border-t border-hairline-soft pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <p className="text-body-sm text-muted-soft">
            © 2025 HomiResearcher. Open source under MIT.
          </p>
          <p className="text-body-sm text-muted-soft">
            Built by Ankit Kumar
          </p>
        </div>
      </div>
    </footer>
  )
}
