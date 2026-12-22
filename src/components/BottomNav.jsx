import { Home, Search, BookOpen, PlayCircle, Sun, ScrollText, Moon } from 'lucide-react'

export default function BottomNav({
  route,
  theme,
  onNavigate,
  onSearchClick,
  onVideosClick,
  onThemeCycle,
  featuredSlug,
  videosActive,
}) {
  const isHome = route.view === 'home' && !videosActive
  const isFeatured = route.view === 'story' && route.slug === featuredSlug

  const ThemeIcon = theme === 'dark' ? Moon : theme === 'sepia' ? ScrollText : Sun
  const themeLabel = theme === 'dark' ? 'অন্ধকার' : theme === 'sepia' ? 'সেপিয়া' : 'আলো'

  const itemClass =
    'font-ui-bn flex flex-1 flex-col items-center justify-center gap-0.5 rounded-2xl py-1.5 text-[11px] font-semibold transition-all cursor-pointer active:scale-95'

  return (
    <nav
      aria-label="নিচের নেভিগেশন"
      className="fixed inset-x-0 bottom-0 z-50 flex justify-center md:pointer-events-none md:bottom-4 md:px-4"
    >
      <div
        className="pointer-events-auto flex w-full items-center justify-around gap-1 border-t px-2 py-2 backdrop-blur-xl md:max-w-lg md:rounded-full md:border md:px-3 md:py-1.5 md:shadow-[0_14px_38px_-12px_rgba(0,0,0,0.32)]"
        style={{
          backgroundColor: 'color-mix(in srgb, var(--surface) 92%, transparent)',
          borderColor: 'var(--border)',
        }}
      >
        <button
          type="button"
          onClick={() => onNavigate('#/')}
          aria-current={isHome ? 'page' : undefined}
          className={itemClass}
          style={{
            backgroundColor: isHome ? 'var(--accent-soft)' : 'transparent',
            color: isHome ? 'var(--accent)' : 'var(--ink-muted)',
          }}
        >
          <Home className="h-[19px] w-[19px]" strokeWidth={isHome ? 2.4 : 2} />
          <span>হোম</span>
        </button>

        <button
          type="button"
          onClick={onSearchClick}
          className={itemClass}
          style={{ color: 'var(--ink-muted)' }}
        >
          <Search className="h-[19px] w-[19px]" strokeWidth={2} />
          <span>খুঁজুন</span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate(`#/story/${featuredSlug}`)}
          aria-current={isFeatured ? 'page' : undefined}
          className="font-ui-bn flex flex-1 flex-col items-center justify-center gap-0.5 rounded-2xl py-1.5 text-[11px] font-semibold transition-all cursor-pointer active:scale-95"
          style={{
            backgroundColor: 'var(--accent)',
            color: '#ffffff',
            boxShadow: '0 6px 16px -6px rgba(155, 28, 28, 0.55)',
          }}
        >
          <BookOpen className="h-[18px] w-[18px]" strokeWidth={2.2} />
          <span>সর্বশেষ</span>
        </button>

        <button
          type="button"
          onClick={onVideosClick}
          aria-current={videosActive ? 'page' : undefined}
          className={itemClass}
          style={{
            backgroundColor: videosActive ? 'var(--accent-soft)' : 'transparent',
            color: videosActive ? 'var(--accent)' : 'var(--ink-muted)',
          }}
        >
          <PlayCircle className="h-[19px] w-[19px]" strokeWidth={videosActive ? 2.4 : 2} />
          <span>ভিডিও</span>
        </button>

        <button
          type="button"
          onClick={onThemeCycle}
          aria-label={`থিম পরিবর্তন (বর্তমান: ${themeLabel})`}
          className={itemClass}
          style={{ color: 'var(--ink-muted)' }}
        >
          <ThemeIcon className="h-[19px] w-[19px]" strokeWidth={2} />
          <span>{themeLabel}</span>
        </button>
      </div>
    </nav>
  )
}
