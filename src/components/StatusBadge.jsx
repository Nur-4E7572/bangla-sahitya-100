export default function StatusBadge({ status, subtle = false }) {
  let bg = 'var(--badge-rem-bg)'
  let ink = 'var(--badge-rem-ink)'
  let dot = '#78716c'

  if (status === 'প্রকাশিত') {
    bg = 'var(--badge-pub-bg)'
    ink = 'var(--badge-pub-ink)'
    dot = '#16a34a'
  } else if (status === 'চলমান') {
    bg = 'var(--badge-wip-bg)'
    ink = 'var(--badge-wip-ink)'
    dot = '#d97706'
  }

  return (
    <span
      className={`font-ui-bn inline-flex items-center gap-1.5 rounded-full font-medium whitespace-nowrap ${
        subtle ? 'px-2 py-0.5 text-[11px]' : 'px-2.5 py-0.5 text-xs'
      }`}
      style={{ backgroundColor: bg, color: ink }}
    >
      <span
        className="h-1.5 w-1.5 rounded-full shrink-0"
        style={{ backgroundColor: dot }}
        aria-hidden="true"
      />
      {status}
    </span>
  )
}
