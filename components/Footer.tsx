export default function Footer() {
  return (
    <footer
      className="mt-16 py-8 text-center text-xs select-none"
      style={{ color: 'var(--text-muted)' }}
    >
      <div className="flex items-center justify-center gap-4 flex-wrap mb-2">
        <TechBadge label="Next.js 15" />
        <TechBadge label="React 19" />
        <TechBadge label="TypeScript" />
        <TechBadge label="Tailwind CSS 3" />
        <TechBadge label="Framer Motion" />
      </div>
      <p>&copy; {new Date().getFullYear()} OhMySpace. MIT License</p>
    </footer>
  )
}

function TechBadge({ label }: { label: string }) {
  return (
    <span
      className="px-2.5 py-1 rounded-full text-[10px] font-medium tracking-wide"
      style={{
        background: 'rgba(66,153,255,0.08)',
        border: '1px solid rgba(66,153,255,0.15)',
        color: 'var(--text-secondary)',
      }}
    >
      {label}
    </span>
  )
}
