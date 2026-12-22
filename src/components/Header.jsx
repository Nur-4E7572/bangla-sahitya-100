import { BookOpen, List, Sun, Moon, ScrollText } from 'lucide-react'

export default function Header({ route, onNavigate, theme, onThemeChange }) {
  const isHome = route.view === 'home'
  const isDir = route.view === 'directory'

  const themes = [
    { id: 'light', label: 'আলো', icon: Sun },
    { id: 'sepia', label: 'সেপিয়া', icon: ScrollText },
    { id: 'dark', label: 'অন্ধকার', icon: Moon },
  ]

  return (
    <header
      className="sticky top-0 z-40 border-b backdrop-blur-md"
      style={{
        backgroundColor: 'color-mix(in srgb, var(--bg) 90%, transparent)',
        borderColor: 'var(--border)',
      }}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <button
          type="button"
          onClick={() => onNavigate('#/')}
          className="flex items-center gap-2.5 text-left cursor-pointer group shrink-0"
          aria-label="হোম পেজে যান"
        >
          <span
            className="flex h-9 w-9 items-center justify-center rounded-lg font-serif-bn text-lg font-bold text-white transition-transform group-hover:scale-105"
            style={{ backgroundColor: 'var(--accent)' }}
          >
            নূ
          </span>
          <div className="leading-tight">
            <div className="font-serif-bn text-base font-bold tracking-tight sm:text-lg" style={{ color: 'var(--ink)' }}>
              নূর ফার্ম হাউস
            </div>
            <div className="font-ui-bn hidden text-[11px] font-medium sm:block" style={{ color: 'var(--ink-subtle)' }}>
              ১০০ দিনে ১০০ সাহিত্যিক
            </div>
          </div>
        </button>

        <nav className="flex items-center gap-1 sm:gap-2" aria-label="প্রধান নেভিগেশন">
          <button
            type="button"
            onClick={() => onNavigate('#/')}
            className="font-ui-bn inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer sm:text-sm"
            style={{
              backgroundColor: isHome ? 'var(--accent-soft)' : 'transparent',
              color: isHome ? 'var(--accent)' : 'var(--ink-muted)',
            }}
          >
            <BookOpen className="h-3.5 w-3.5" />
            <span>পাঠ্য</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('#/directory')}
            className="font-ui-bn inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer sm:text-sm"
            style={{
              backgroundColor: isDir ? 'var(--accent-soft)' : 'transparent',
              color: isDir ? 'var(--accent)' : 'var(--ink-muted)',
            }}
          >
            <List className="h-3.5 w-3.5" />
            <span>১০০ তালিকা</span>
          </button>

          <div
            className="ml-1 flex items-center rounded-full border p-0.5"
            style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
            role="group"
            aria-label="পড়ার থিম"
          >
            {themes.map(({ id, label, icon: Icon }) => {
              const active = theme === id
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => onThemeChange(id)}
                  title={label}
                  aria-label={`${label} মোড`}
                  aria-pressed={active}
                  className="flex h-7 w-7 items-center justify-center rounded-full transition-colors cursor-pointer"
                  style={{
                    backgroundColor: active ? 'var(--accent)' : 'transparent',
                    color: active ? '#fff' : 'var(--ink-muted)',
                  }}
                >
                  <Icon className="h-3.5 w-3.5" />
                </button>
              )
            })}
          </div>
        </nav>
      </div>
    </header>
  )
}
