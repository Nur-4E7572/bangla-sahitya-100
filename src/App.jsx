import { useEffect, useMemo, useState } from 'react'
import { Search, BookOpen, ExternalLink, List, Sparkles, ArrowRight } from 'lucide-react'
import storiesData from './data/stories.json'
import authorsData from './data/authors.json'
import Header from './components/Header'
import StoryCard from './components/StoryCard'
import ReaderView from './components/ReaderView'
import DirectoryView from './components/DirectoryView'
import StatusBadge from './components/StatusBadge'

const FILTERS = ['সব', 'প্রকাশিত', 'চলমান', 'বাকি']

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
      if (statusFilter !== 'সব' && s.status !== statusFilter) return false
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
            {/* Hero Section */}
            <section
              className="border-b"
              style={{
                borderColor: 'var(--border)',
                background:
                  theme === 'dark'
                    ? 'radial-gradient(circle at 80% 0%, rgba(224,82,82,0.09), transparent 55%)'
                    : 'radial-gradient(circle at 80% 0%, rgba(155,28,28,0.06), transparent 55%)',
              }}
            >
              <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
                <div className="max-w-3xl">
                  <div
                    className="font-ui-bn mb-4 inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-xs font-semibold"
                    style={{
                      backgroundColor: 'var(--surface)',
                      borderColor: 'var(--border)',
                      color: 'var(--accent)',
                    }}
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>গবেষণা ও পাণ্ডুলিপি: জিহাদুল ইসলাম নূর · নূর ফার্ম হাউস</span>
                  </div>

                  <h1
                    className="font-serif-bn text-4xl font-bold leading-[1.2] tracking-tight sm:text-5xl lg:text-[3.4rem]"
                    style={{ color: 'var(--ink)' }}
                  >
                    ১০০ দিনে ১০০ সাহিত্যিক
                  </h1>

                  <p
                    className="font-serif-bn mt-4 max-w-2xl text-base leading-relaxed sm:text-lg"
                    style={{ color: 'var(--ink-muted)' }}
                  >
                    বাংলা সাহিত্যের কালজয়ী লেখক, কবি ও মনীষীদের জীবন ও সাহিত্যকর্ম নিয়ে তথ্যভিত্তিক পূর্ণাঙ্গ পাঠ্য সংগ্রহ—প্রতিটি পর্ব যাচাইকৃত পাণ্ডুলিপি থেকে সম্পূর্ণভাবে সংকলিত।
                  </p>

                  {/* Tracker Sync Progress Card */}
                  <div
                    className="mt-7 rounded-2xl border p-4 sm:p-5"
                    style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
                      <span className="font-ui-bn font-bold" style={{ color: 'var(--ink)' }}>
                        সিরিজ অগ্রগতি:{' '}
                        <span style={{ color: 'var(--accent)' }}>
                          {trackerStats.pub.toLocaleString('bn-BD')}/{trackerStats.total.toLocaleString('bn-BD')} প্রকাশিত
                        </span>{' '}
                        · {trackerStats.wip.toLocaleString('bn-BD')} চলমান ·{' '}
                        {trackerStats.rem.toLocaleString('bn-BD')} বাকি
                      </span>
                      <span className="font-ui-bn font-semibold" style={{ color: 'var(--ink-subtle)' }}>
                        {trackerStats.pct.toLocaleString('bn-BD')}% সম্পন্ন
                      </span>
                    </div>

                    <div
                      className="mt-3 h-2.5 w-full overflow-hidden rounded-full"
                      style={{ backgroundColor: 'var(--surface-muted)' }}
                      role="progressbar"
                      aria-valuenow={trackerStats.pct}
                      aria-valuemin={0}
                      aria-valuemax={100}
                    >
                      <div
                        className="h-full rounded-full transition-all duration-700"
                        style={{
                          width: `${trackerStats.pct}%`,
                          backgroundColor: 'var(--accent)',
                        }}
                      />
                    </div>

                    <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2">
                      <span className="font-ui-bn text-xs" style={{ color: 'var(--ink-subtle)' }}>
                        মোট পাঠযোগ্য পূর্ণাঙ্গ লেখা: <strong>১১টি</strong> (সকল পাণ্ডুলিপি ও বিশেষ পর্বসহ)
                      </span>
                      <button
                        type="button"
                        onClick={() => navigate('#/directory')}
                        className="font-ui-bn inline-flex items-center gap-1 text-xs font-semibold hover:underline cursor-pointer"
                        style={{ color: 'var(--accent)' }}
                      >
                        <List className="h-3.5 w-3.5" />
                        <span>১০০ জনের পূর্ণাঙ্গ তালিকা দেখুন</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Filter & Stories Section */}
            <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
              <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div className="relative w-full md:max-w-sm">
                  <Search
                    className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2"
                    style={{ color: 'var(--ink-subtle)' }}
                  />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="সাহিত্যিক বা শিরোনাম খুঁজুন..."
                    aria-label="সাহিত্যিক বা শিরোনাম খুঁজুন"
                    className="font-ui-bn w-full rounded-full border py-2.5 pl-10 pr-4 text-sm outline-none focus:ring-2"
                    style={{
                      backgroundColor: 'var(--surface)',
                      borderColor: 'var(--border)',
                      color: 'var(--ink)',
                    }}
                  />
                </div>

                <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="স্ট্যাটাস ফিল্টার">
                  {FILTERS.map((f) => {
                    const active = statusFilter === f
                    return (
                      <button
                        key={f}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setStatusFilter(f)}
                        className="font-ui-bn rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer sm:text-sm"
                        style={{
                          backgroundColor: active ? 'var(--accent)' : 'var(--surface)',
                          borderColor: active ? 'var(--accent)' : 'var(--border)',
                          color: active ? '#fff' : 'var(--ink-muted)',
                        }}
                      >
                        {f}
                      </button>
                    )
                  })}
                </div>
              </div>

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
                  <div className="mb-5 flex items-center justify-between">
                    <h2 className="font-serif-bn text-2xl font-bold" style={{ color: 'var(--ink)' }}>
                      প্রকাশিত ও চলমান পাঠ্যসংগ্রহ ({filteredStories.length.toLocaleString('bn-BD')})
                    </h2>
                    <span className="font-ui-bn hidden items-center gap-1 text-xs sm:inline-flex" style={{ color: 'var(--ink-subtle)' }}>
                      <BookOpen className="h-3.5 w-3.5" />
                      <span>পড়তে যেকোনো কার্ডে ক্লিক করুন</span>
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
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                      {filteredStories.map((story) => (
                        <StoryCard key={story.slug} story={story} onRead={openStory} />
                      ))}
                    </div>
                  )}
                </>
              )}
            </section>
          </>
        )}
      </main>

      {/* Footer */}
      <footer
        className="mt-12 border-t"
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
    </div>
  )
}
