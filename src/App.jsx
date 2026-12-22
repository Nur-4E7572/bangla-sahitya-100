import { useEffect, useMemo, useRef, useState } from 'react'
import {
  Search,
  BookOpen,
  ExternalLink,
  List,
  Sparkles,
  ArrowRight,
  Play,
  PlayCircle,
  Clock,
  Layers,
  Flame,
} from 'lucide-react'
import storiesData from './data/stories.json'
import authorsData from './data/authors.json'
import Header from './components/Header'
import StoryCard from './components/StoryCard'
import ReaderView from './components/ReaderView'
import DirectoryView from './components/DirectoryView'
import StatusBadge from './components/StatusBadge'
import BottomNav from './components/BottomNav'

const FILTERS = ['সব', 'প্রকাশিত', 'চলমান', 'ভিডিওসহ', 'বাকি']
const THEME_ORDER = ['light', 'sepia', 'dark']

function parseHash() {
  const hash = window.location.hash || '#/'
  if (hash.startsWith('#/story/')) {
    return { view: 'story', slug: decodeURIComponent(hash.replace('#/story/', '').split('?')[0]) }
  }
  if (hash.startsWith('#/directory')) {
    return { view: 'directory', slug: null }
  }
  return { view: 'home', slug: null }
}

export default function App() {
  const [route, setRoute] = useState(parseHash)
  const [theme, setTheme] = useState(() => localStorage.getItem('bs-theme') || 'light')
  const [fontSize, setFontSize] = useState(() => Number(localStorage.getItem('bs-font')) || 18)
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('সব')
  const searchInputRef = useRef(null)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('bs-theme', theme)
  }, [theme])

  useEffect(() => {
    localStorage.setItem('bs-font', String(fontSize))
  }, [fontSize])

  useEffect(() => {
    const onHashChange = () => setRoute(parseHash())
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  const navigate = (hash) => {
    window.location.hash = hash
    setRoute(parseHash())
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const openStory = (slug) => navigate(`#/story/${slug}`)

  const cycleTheme = () => {
    const idx = THEME_ORDER.indexOf(theme)
    setTheme(THEME_ORDER[(idx + 1) % THEME_ORDER.length])
  }

  const handleBottomSearch = () => {
    if (route.view !== 'home') {
      navigate('#/')
      setTimeout(() => {
        searchInputRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
        searchInputRef.current?.focus()
      }, 220)
    } else {
      searchInputRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      searchInputRef.current?.focus()
    }
  }

  const featuredStory = useMemo(
    () => storiesData.find((s) => s.slug === 'jibanananda-das') || storiesData[0],
    []
  )

  const videoStories = useMemo(
    () => storiesData.filter((s) => Boolean(s.youtubeUrl)),
    []
  )

  const trackerStats = useMemo(() => {
    const pub = authorsData.filter((a) => a.status === 'প্রকাশিত').length
    const wip = authorsData.filter((a) => a.status === 'চলমান').length
    const rem = authorsData.filter((a) => a.status === 'বাকি').length
    return {
      total: authorsData.length,
      pub,
      wip,
      rem,
      pct: Math.round((pub / authorsData.length) * 100),
    }
  }, [])

  const filteredStories = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return storiesData.filter((s) => {
      if (statusFilter === 'বাকি') return false
      if (statusFilter === 'ভিডিওসহ' && !s.youtubeUrl) return false
      if (statusFilter !== 'সব' && statusFilter !== 'ভিডিওসহ' && s.status !== statusFilter) {
        return false
      }
      if (!q) return true
      return (
        s.author.toLowerCase().includes(q) ||
        s.title.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q) ||
        s.excerpt.toLowerCase().includes(q)
      )
    })
  }, [searchQuery, statusFilter])

  const filteredRemainingAuthors = useMemo(() => {
    if (statusFilter !== 'বাকি') return []
    const q = searchQuery.trim().toLowerCase()
    return authorsData.filter((a) => {
      if (a.status !== 'বাকি') return false
      if (!q) return true
      return a.name.toLowerCase().includes(q) || a.serialBn.includes(q)
    })
  }, [searchQuery, statusFilter])

  const activeStoryIdx =
    route.view === 'story' ? storiesData.findIndex((s) => s.slug === route.slug) : -1
  const activeStory = activeStoryIdx >= 0 ? storiesData[activeStoryIdx] : null
  const prevStory = activeStoryIdx > 0 ? storiesData[activeStoryIdx - 1] : null
  const nextStory =
    activeStoryIdx >= 0 && activeStoryIdx < storiesData.length - 1
      ? storiesData[activeStoryIdx + 1]
      : null

  const showSpotlight = statusFilter === 'সব' && !searchQuery.trim()

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: 'var(--bg)', color: 'var(--ink)' }}>
      <Header route={route} onNavigate={navigate} theme={theme} onThemeChange={setTheme} />

      <main className="flex-1">
        {route.view === 'story' && activeStory ? (
          <ReaderView
            story={activeStory}
            prevStory={prevStory}
            nextStory={nextStory}
            fontSize={fontSize}
            onFontSizeChange={setFontSize}
            theme={theme}
            onThemeChange={setTheme}
            onBack={() => navigate('#/')}
            onRead={openStory}
          />
        ) : route.view === 'directory' ? (
          <DirectoryView authors={authorsData} onRead={openStory} />
        ) : (
          <>
            {/* YouTube-Inspired Channel Banner & Spotlight Hero */}
            <section
              className="border-b"
              style={{
                borderColor: 'var(--border)',
                background:
                  theme === 'dark'
                    ? 'linear-gradient(180deg, rgba(224,82,82,0.10) 0%, transparent 100%)'
                    : 'linear-gradient(180deg, rgba(155,28,28,0.06) 0%, rgba(250,247,242,0) 100%)',
              }}
            >
              <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
                {/* Compact Channel Header Bar */}
                <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-3.5">
                    <div
                      className="font-serif-bn flex h-14 w-14 shrink-0 items-center justify-center rounded-full text-2xl font-bold text-white shadow-md sm:h-16 sm:w-16"
                      style={{
                        background: 'linear-gradient(135deg, #9b1c1c 0%, #5c0f0f 100%)',
                      }}
                    >
                      নূ
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h1
                          className="font-serif-bn text-2xl font-bold tracking-tight sm:text-3xl"
                          style={{ color: 'var(--ink)' }}
                        >
                          ১০০ দিনে ১০০ সাহিত্যিক
                        </h1>
                        <span
                          className="font-ui-bn rounded-full px-2.5 py-0.5 text-[11px] font-semibold"
                          style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
                        >
                          নূর ফার্ম হাউস
                        </span>
                      </div>
                      <p className="font-ui-bn mt-0.5 text-xs sm:text-sm" style={{ color: 'var(--ink-muted)' }}>
                        গবেষণা ও পাণ্ডুলিপি: জিহাদুল ইসলাম নূর ·{' '}
                        <span style={{ color: 'var(--ink)' }} className="font-semibold">
                          {storiesData.length.toLocaleString('bn-BD')}টি একক পাঠ্য
                        </span>{' '}
                        · {trackerStats.pub.toLocaleString('bn-BD')}/{trackerStats.total.toLocaleString('bn-BD')} প্রকাশিত
                      </p>
                    </div>
                  </div>

                  {/* Mini Progress Pill Card */}
                  <div
                    className="flex min-w-[230px] flex-col gap-1.5 rounded-2xl border px-4 py-3"
                    style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
                  >
                    <div className="flex items-center justify-between gap-3 text-xs">
                      <span className="font-ui-bn font-bold" style={{ color: 'var(--ink)' }}>
                        অগ্রগতি: {trackerStats.pub.toLocaleString('bn-BD')}/১০০ প্রকাশিত
                      </span>
                      <span className="font-ui-bn font-bold" style={{ color: 'var(--accent)' }}>
                        {trackerStats.pct.toLocaleString('bn-BD')}%
                      </span>
                    </div>
                    <div
                      className="h-2 w-full overflow-hidden rounded-full"
                      style={{ backgroundColor: 'var(--surface-muted)' }}
                      role="progressbar"
                      aria-valuenow={trackerStats.pct}
                      aria-valuemin={0}
                      aria-valuemax={100}
                    >
                      <div
                        className="h-full rounded-full transition-all duration-700"
                        style={{ width: `${trackerStats.pct}%`, backgroundColor: 'var(--accent)' }}
                      />
                    </div>
                    <div className="font-ui-bn flex items-center justify-between text-[11px]" style={{ color: 'var(--ink-subtle)' }}>
                      <span>{trackerStats.wip.toLocaleString('bn-BD')} চলমান · {trackerStats.rem.toLocaleString('bn-BD')} বাকি</span>
                      <button
                        type="button"
                        onClick={() => navigate('#/directory')}
                        className="font-semibold hover:underline cursor-pointer"
                        style={{ color: 'var(--accent)' }}
                      >
                        তালিকা →
                      </button>
                    </div>
                  </div>
                </div>

                {/* Featured Premiere / Spotlight Card (YouTube Home Featured Style) */}
                {showSpotlight && featuredStory && (
                  <div
                    className="grid grid-cols-1 overflow-hidden rounded-3xl border shadow-sm lg:grid-cols-12"
                    style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
                  >
                    <button
                      type="button"
                      onClick={() => openStory(featuredStory.slug)}
                      className="group relative block w-full overflow-hidden aspect-video lg:col-span-7 lg:aspect-auto lg:min-h-[320px] cursor-pointer"
                      style={{ backgroundColor: 'var(--surface-muted)' }}
                    >
                      <img
                        src={featuredStory.thumbnail}
                        alt={featuredStory.title}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                      />
                      <div
                        className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-black/15"
                        aria-hidden="true"
                      />
                      <span
                        className="font-ui-bn absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold text-white shadow-md"
                        style={{ backgroundColor: 'var(--accent)' }}
                      >
                        <Flame className="h-3.5 w-3.5" />
                        সর্বশেষ বিশেষ পর্ব
                      </span>
                      <span className="font-ui-bn absolute bottom-4 right-4 inline-flex items-center gap-1 rounded-md bg-black/80 px-2.5 py-1 text-xs font-semibold text-white">
                        <Layers className="h-3.5 w-3.5" />
                        {featuredStory.chapterCountBn} পর্ব · {featuredStory.readingTime}
                      </span>
                    </button>

                    <div className="flex flex-col justify-center p-5 sm:p-7 lg:col-span-5">
                      <div className="mb-2.5 flex flex-wrap items-center gap-2">
                        <StatusBadge status={featuredStory.status} />
                        <span className="font-ui-bn text-xs font-semibold" style={{ color: 'var(--ink-subtle)' }}>
                          {featuredStory.author} · {featuredStory.lifespan}
                        </span>
                      </div>

                      <h2
                        className="font-serif-bn text-2xl font-bold leading-snug sm:text-[1.7rem]"
                        style={{ color: 'var(--ink)' }}
                      >
                        {featuredStory.title}
                      </h2>

                      <p
                        className="font-serif-bn mt-3 line-clamp-3 text-sm leading-relaxed sm:text-[15px]"
                        style={{ color: 'var(--ink-muted)' }}
                      >
                        {featuredStory.excerpt}
                      </p>

                      <div className="mt-5 flex flex-wrap items-center gap-2.5">
                        <button
                          type="button"
                          onClick={() => openStory(featuredStory.slug)}
                          className="font-ui-bn inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-transform hover:scale-[1.02] cursor-pointer"
                          style={{ backgroundColor: 'var(--accent)' }}
                        >
                          <Play className="h-4 w-4 fill-current" />
                          <span>এখনই পড়ুন</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => navigate('#/directory')}
                          className="font-ui-bn inline-flex items-center gap-1.5 rounded-full border px-4 py-2.5 text-sm font-semibold transition-colors hover:opacity-80 cursor-pointer"
                          style={{
                            borderColor: 'var(--border)',
                            backgroundColor: 'var(--surface-muted)',
                            color: 'var(--ink)',
                          }}
                        >
                          <List className="h-4 w-4" />
                          <span>১০০ তালিকা</span>
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </section>

            {/* YouTube-Style Sticky Chip & Search Bar */}
            <div
              className="sticky top-[61px] z-30 border-b backdrop-blur-md"
              style={{
                backgroundColor: 'color-mix(in srgb, var(--bg) 93%, transparent)',
                borderColor: 'var(--border)',
              }}
            >
              <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-3 sm:px-6 md:flex-row md:items-center md:justify-between">
                <div
                  className="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0 no-scrollbar"
                  role="tablist"
                  aria-label="স্ট্যাটাস ফিল্টার"
                >
                  {FILTERS.map((f) => {
                    const active = statusFilter === f
                    return (
                      <button
                        key={f}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setStatusFilter(f)}
                        className="font-ui-bn shrink-0 rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer sm:text-sm"
                        style={{
                          backgroundColor: active ? 'var(--ink)' : 'var(--surface)',
                          borderColor: active ? 'var(--ink)' : 'var(--border)',
                          color: active ? 'var(--bg)' : 'var(--ink)',
                        }}
                      >
                        {f}
                      </button>
                    )
                  })}
                </div>

                <div className="relative w-full md:max-w-xs">
                  <Search
                    className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2"
                    style={{ color: 'var(--ink-subtle)' }}
                  />
                  <input
                    ref={searchInputRef}
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="সাহিত্যিক বা শিরোনাম খুঁজুন..."
                    aria-label="সাহিত্যিক বা শিরোনাম খুঁজুন"
                    className="font-ui-bn w-full rounded-full border py-2 pl-10 pr-4 text-sm outline-none focus:ring-2"
                    style={{
                      backgroundColor: 'var(--surface)',
                      borderColor: 'var(--border)',
                      color: 'var(--ink)',
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Main Content Grid */}
            <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
              {statusFilter === 'বাকি' ? (
                <div>
                  <div className="mb-5 flex items-center justify-between">
                    <h2 className="font-serif-bn text-2xl font-bold" style={{ color: 'var(--ink)' }}>
                      আসন্ন সাহিত্যিকবৃন্দ ({filteredRemainingAuthors.length.toLocaleString('bn-BD')})
                    </h2>
                    <button
                      type="button"
                      onClick={() => navigate('#/directory')}
                      className="font-ui-bn inline-flex items-center gap-1 text-xs font-semibold hover:underline cursor-pointer"
                      style={{ color: 'var(--accent)' }}
                    >
                      <span>টেবিল ভিউ</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {filteredRemainingAuthors.map((a) => (
                      <div
                        key={a.serial}
                        className="flex items-center justify-between gap-3 rounded-xl border px-4 py-3"
                        style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <span className="font-ui-bn w-8 shrink-0 text-xs font-semibold" style={{ color: 'var(--ink-subtle)' }}>
                            {a.serialBn}
                          </span>
                          <span className="font-serif-bn truncate text-sm font-semibold" style={{ color: 'var(--ink)' }}>
                            {a.name}
                          </span>
                        </div>
                        <StatusBadge status={a.status} subtle />
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <>
                  <div className="mb-6 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Sparkles className="h-5 w-5" style={{ color: 'var(--accent)' }} />
                      <h2 className="font-serif-bn text-xl font-bold sm:text-2xl" style={{ color: 'var(--ink)' }}>
                        সকল সাহিত্যিক ও পর্ব ({filteredStories.length.toLocaleString('bn-BD')})
                      </h2>
                    </div>
                    <span className="font-ui-bn hidden items-center gap-1 text-xs sm:inline-flex" style={{ color: 'var(--ink-subtle)' }}>
                      <BookOpen className="h-3.5 w-3.5" />
                      <span>একজন লেখক একবারই তালিকাভুক্ত</span>
                    </span>
                  </div>

                  {filteredStories.length === 0 ? (
                    <div
                      className="rounded-2xl border px-6 py-16 text-center"
                      style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
                    >
                      <p className="font-serif-bn text-lg font-semibold" style={{ color: 'var(--ink)' }}>
                        কোনো পাঠ্য খুঁজে পাওয়া যায়নি
                      </p>
                      <p className="font-ui-bn mt-1.5 text-sm" style={{ color: 'var(--ink-subtle)' }}>
                        অন্য শব্দ দিয়ে খুঁজুন অথবা ফিল্টার পরিবর্তন করুন।
                      </p>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
                      {filteredStories.map((story) => (
                        <StoryCard key={story.slug} story={story} onRead={openStory} />
                      ))}
                    </div>
                  )}

                  {/* YouTube-Style Horizontal Video Shelf */}
                  {showSpotlight && videoStories.length > 0 && (
                    <div className="mt-14 border-t pt-9" style={{ borderColor: 'var(--border)' }}>
                      <div className="mb-5 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <PlayCircle className="h-5 w-5" style={{ color: 'var(--accent)' }} />
                          <h2 className="font-serif-bn text-xl font-bold sm:text-2xl" style={{ color: 'var(--ink)' }}>
                            YouTube-এ প্রকাশিত ভিডিও পর্ব
                          </h2>
                        </div>
                        <button
                          type="button"
                          onClick={() => setStatusFilter('ভিডিওসহ')}
                          className="font-ui-bn text-xs font-semibold hover:underline cursor-pointer"
                          style={{ color: 'var(--accent)' }}
                        >
                          সব দেখুন →
                        </button>
                      </div>

                      <div className="flex gap-4 overflow-x-auto pb-3 snap-x snap-mandatory">
                        {videoStories.map((s) => (
                          <div
                            key={s.slug}
                            className="w-[260px] shrink-0 snap-start overflow-hidden rounded-2xl border sm:w-[290px]"
                            style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
                          >
                            <a
                              href={s.youtubeUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="group relative block aspect-video overflow-hidden"
                            >
                              <img
                                src={s.thumbnail}
                                alt={s.author}
                                loading="lazy"
                                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                              />
                              <div className="absolute inset-0 flex items-center justify-center bg-black/25 group-hover:bg-black/40 transition-colors">
                                <span
                                  className="flex h-11 w-11 items-center justify-center rounded-full text-white shadow-lg"
                                  style={{ backgroundColor: 'rgba(155, 28, 28, 0.94)' }}
                                >
                                  <Play className="ml-0.5 h-5 w-5 fill-current" />
                                </span>
                              </div>
                            </a>
                            <div className="p-3.5">
                              <div className="font-serif-bn truncate text-sm font-bold" style={{ color: 'var(--ink)' }}>
                                {s.author}
                              </div>
                              <div className="font-ui-bn mt-1 flex items-center justify-between text-[11px]" style={{ color: 'var(--ink-subtle)' }}>
                                <span className="inline-flex items-center gap-1">
                                  <Clock className="h-3 w-3" />
                                  {s.readingTime}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => openStory(s.slug)}
                                  className="font-semibold hover:underline cursor-pointer"
                                  style={{ color: 'var(--accent)' }}
                                >
                                  পাঠ্য পড়ুন →
                                </button>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </>
              )}
            </section>
          </>
        )}
      </main>

      {/* Footer with bottom clearance for BottomNav */}
      <footer
        className="mt-10 border-t pb-24 md:pb-24"
        style={{ backgroundColor: 'var(--surface-muted)', borderColor: 'var(--border)' }}
      >
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 py-8 sm:flex-row sm:items-center sm:px-6">
          <div>
            <div className="font-serif-bn text-lg font-bold" style={{ color: 'var(--ink)' }}>
              নূর ফার্ম হাউস · ১০০ দিনে ১০০ সাহিত্যিক
            </div>
            <p className="font-ui-bn mt-1 text-xs" style={{ color: 'var(--ink-muted)' }}>
              গবেষণা ও লেখনী: জিহাদুল ইসলাম নূর (Jihadul Islam Nur) · প্রকাশনা: নূর ফার্ম হাউস (Nur Farm House)
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => navigate('#/directory')}
              className="font-ui-bn text-xs font-semibold hover:underline cursor-pointer"
              style={{ color: 'var(--accent)' }}
            >
              ১০০ সাহিত্যিকের তালিকা
            </button>
            <a
              href="https://banglasahitya.ai.studio/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-ui-bn inline-flex items-center gap-1 text-xs font-semibold hover:underline"
              style={{ color: 'var(--ink-muted)' }}
            >
              <span>লাইভ ট্র্যাকার</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>
      </footer>

      {/* Sticky YouTube-inspired Bottom Navigation Bar */}
      <BottomNav
        route={route}
        theme={theme}
        onNavigate={navigate}
        onSearchClick={handleBottomSearch}
        onThemeCycle={cycleTheme}
        featuredSlug={featuredStory.slug}
      />
    </div>
  )
}
