import { useEffect, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  Layers,
  PlayCircle,
  BookOpenCheck,
  Calendar,
  FileText,
  Sun,
  ScrollText,
  Moon,
} from 'lucide-react'
import StatusBadge from './StatusBadge'

const BN_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯']
const toBn = (n) => String(n).replace(/\d/g, (d) => BN_DIGITS[Number(d)])

export default function ReaderView({
  story,
  prevStory,
  nextStory,
  fontSize,
  onFontSizeChange,
  theme,
  onThemeChange,
  onBack,
  onRead,
}) {
  const [progress, setProgress] = useState(0)
  const [edition, setEdition] = useState('primary')

  useEffect(() => {
    setEdition('primary')
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [story.slug])

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement
      const total = doc.scrollHeight - doc.clientHeight
      if (total <= 0) {
        setProgress(0)
        return
      }
      const pct = Math.min(100, Math.max(0, (doc.scrollTop / total) * 100))
      setProgress(pct)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [story.slug, edition])

  const useAlt = edition === 'alt' && story.altEdition
  const activeChapters = useAlt ? story.altEdition.chapters : story.chapters
  const activeTitle = useAlt ? story.altEdition.title : story.title
  const activeThumbnail = useAlt && story.altEdition.thumbnail ? story.altEdition.thumbnail : story.thumbnail
  const activeSourceFile = useAlt && story.altEdition.sourceFile ? story.altEdition.sourceFile : story.sourceFile

  const scrollToChapter = (idx) => {
    const el = document.getElementById(`chapter-${idx}`)
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 118
      window.scrollTo({ top: y, behavior: 'smooth' })
    }
  }

  return (
    <div className="relative">
      {/* Top fixed reading progress bar */}
      <div
        className="fixed inset-x-0 top-0 z-50 h-1"
        style={{ backgroundColor: 'color-mix(in srgb, var(--border) 60%, transparent)' }}
        role="progressbar"
        aria-valuenow={Math.round(progress)}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="পাঠের অগ্রগতি"
      >
        <div
          className="h-full transition-[width] duration-100 ease-out"
          style={{ width: `${progress}%`, backgroundColor: 'var(--accent)' }}
        />
      </div>

      {/* Reader sub-toolbar */}
      <div
        className="sticky top-[61px] z-30 border-b backdrop-blur-md"
        style={{
          backgroundColor: 'color-mix(in srgb, var(--bg) 92%, transparent)',
          borderColor: 'var(--border)',
        }}
      >
        <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-2 px-4 py-2 sm:px-6">
          <button
            type="button"
            onClick={onBack}
            className="font-ui-bn inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer sm:text-sm hover:opacity-80"
            style={{ color: 'var(--ink)' }}
          >
            <ArrowLeft className="h-4 w-4" />
            <span>সব পাঠ্যে ফিরুন</span>
          </button>

          <div className="flex items-center gap-2">
            <div
              className="flex items-center rounded-full border p-0.5"
              style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
              role="group"
              aria-label="অক্ষরের আকার"
            >
              <button
                type="button"
                onClick={() => onFontSizeChange(Math.max(15, fontSize - 1))}
                disabled={fontSize <= 15}
                className="font-ui-bn rounded-full px-2.5 py-1 text-xs font-bold transition-colors disabled:opacity-35 cursor-pointer"
                style={{ color: 'var(--ink)' }}
                aria-label="অক্ষর ছোট করুন"
              >
                A-
              </button>
              <span
                className="font-ui-bn min-w-[2.4rem] text-center text-[11px] font-semibold"
                style={{ color: 'var(--ink-subtle)' }}
              >
                {toBn(fontSize)}
              </span>
              <button
                type="button"
                onClick={() => onFontSizeChange(Math.min(24, fontSize + 1))}
                disabled={fontSize >= 24}
                className="font-ui-bn rounded-full px-2.5 py-1 text-xs font-bold transition-colors disabled:opacity-35 cursor-pointer"
                style={{ color: 'var(--ink)' }}
                aria-label="অক্ষর বড় করুন"
              >
                A+
              </button>
            </div>

            <div
              className="hidden sm:flex items-center rounded-full border p-0.5"
              style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
              role="group"
              aria-label="পাঠের থিম"
            >
              {[
                { id: 'light', label: 'আলো', icon: Sun },
                { id: 'sepia', label: 'সেপিয়া', icon: ScrollText },
                { id: 'dark', label: 'অন্ধকার', icon: Moon },
              ].map(({ id, label, icon: Icon }) => {
                const active = theme === id
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => onThemeChange(id)}
                    className="font-ui-bn inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold transition-colors cursor-pointer"
                    style={{
                      backgroundColor: active ? 'var(--accent)' : 'transparent',
                      color: active ? '#fff' : 'var(--ink-muted)',
                    }}
                  >
                    <Icon className="h-3 w-3" />
                    <span>{label}</span>
                  </button>
                )
              })}
            </div>

            <span
              className="font-ui-bn text-[11px] font-semibold tabular-nums"
              style={{ color: 'var(--accent)' }}
            >
              {toBn(Math.round(progress))}%
            </span>
          </div>
        </div>
      </div>

      {/* Article container */}
      <article className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12">
        <header className="mx-auto max-w-[68ch]">
          <div className="mb-4 flex flex-wrap items-center gap-2">
            <span
              className="font-ui-bn rounded-full px-2.5 py-0.5 text-xs font-semibold"
              style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
            >
              {story.serialBn === 'বিশেষ' ? 'বিশেষ পর্ব' : `ক্রম ${story.serialBn}`}
            </span>
            <StatusBadge status={story.status} />
            <span className="font-ui-bn text-xs" style={{ color: 'var(--ink-subtle)' }}>
              {story.category}
            </span>
          </div>

          <h1
            className="font-serif-bn text-3xl font-bold leading-[1.3] sm:text-4xl lg:text-[2.6rem]"
            style={{ color: 'var(--ink)' }}
          >
            {activeTitle}
          </h1>

          <div
            className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 border-y py-3.5 text-xs sm:text-sm"
            style={{ borderColor: 'var(--border)', color: 'var(--ink-muted)' }}
          >
            <span className="font-ui-bn font-semibold" style={{ color: 'var(--ink)' }}>
              {story.author} ({story.lifespan})
            </span>
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
              {story.readingTime}
            </span>
            <span className="inline-flex items-center gap-1">
              <Layers className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
              {toBn(activeChapters.length)} পর্ব
            </span>
            {story.startDate && (
              <span className="inline-flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
                {story.startDate}
              </span>
            )}
            <span className="font-ui-bn">গবেষণা ও লেখনী: জিহাদুল ইসলাম নূর</span>
          </div>

          {story.youtubeUrl && (
            <div className="mt-4">
              <a
                href={story.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-ui-bn inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-90 sm:text-sm"
                style={{ backgroundColor: 'var(--accent)' }}
              >
                <PlayCircle className="h-4 w-4" />
                <span>YouTube-এ ভিডিও দেখুন</span>
              </a>
            </div>
          )}
        </header>

        {/* Full 16:9 matched thumbnail */}
        <figure className="mx-auto my-8 max-w-4xl">
          <div
            className="overflow-hidden rounded-2xl border shadow-sm"
            style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-muted)' }}
          >
            <img
              src={activeThumbnail}
              alt={`${story.author} — ${activeTitle}`}
              className="aspect-video w-full object-cover"
            />
          </div>
          <figcaption
            className="font-ui-bn mt-2.5 text-center text-xs"
            style={{ color: 'var(--ink-subtle)' }}
          >
            {story.author} · নূর ফার্ম হাউস — ১০০ দিনে ১০০ সাহিত্যিক
          </figcaption>
        </figure>

        {/* Dynamic edition switcher (Bankimchandra & Vidyasagar) */}
        {story.altEdition && (
          <div
            className="mx-auto mb-8 flex max-w-[68ch] flex-wrap items-center gap-2 rounded-xl border p-3"
            style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
          >
            <span className="font-ui-bn mr-1 text-xs font-semibold" style={{ color: 'var(--ink-subtle)' }}>
              সংস্করণ নির্বাচন:
            </span>
            <button
              type="button"
              onClick={() => setEdition('primary')}
              className="font-ui-bn rounded-full px-3 py-1 text-xs font-semibold cursor-pointer"
              style={{
                backgroundColor: edition === 'primary' ? 'var(--accent)' : 'var(--surface-muted)',
                color: edition === 'primary' ? '#fff' : 'var(--ink)',
              }}
            >
              {story.primaryEditionLabel || 'মূল সংস্করণ'}
            </button>
            <button
              type="button"
              onClick={() => setEdition('alt')}
              className="font-ui-bn rounded-full px-3 py-1 text-xs font-semibold cursor-pointer"
              style={{
                backgroundColor: edition === 'alt' ? 'var(--accent)' : 'var(--surface-muted)',
                color: edition === 'alt' ? '#fff' : 'var(--ink)',
              }}
            >
              {story.altEdition.label || 'দ্বিতীয় সংস্করণ'}
            </button>
          </div>
        )}

        {/* Chapter jump index */}
        <nav
          aria-label="পর্ব সূচিপত্র"
          className="mx-auto mb-10 max-w-[68ch] rounded-2xl border p-4 sm:p-5"
          style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
        >
          <div className="mb-3 flex items-center gap-2 text-xs font-semibold" style={{ color: 'var(--ink-muted)' }}>
            <BookOpenCheck className="h-4 w-4" style={{ color: 'var(--accent)' }} />
            <span>পর্ব সূচিপত্র ({toBn(activeChapters.length)}টি পর্ব)</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {activeChapters.map((ch, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => scrollToChapter(idx)}
                className="font-ui-bn rounded-full border px-3 py-1 text-xs font-medium transition-colors cursor-pointer hover:opacity-80"
                style={{
                  backgroundColor: 'var(--bg)',
                  borderColor: 'var(--border)',
                  color: 'var(--ink)',
                }}
              >
                {ch.title}
              </button>
            ))}
          </div>
        </nav>

        {/* Full chapters body */}
        <div
          className="font-serif-bn reading-prose mx-auto max-w-[68ch]"
          style={{ fontSize: `${fontSize}px` }}
        >
          {activeChapters.map((ch, idx) => (
            <section key={idx} id={`chapter-${idx}`} className="mb-11 scroll-mt-28">
              <div className="mb-4 flex items-center gap-3">
                <h2
                  className="font-serif-bn shrink-0 text-xl font-bold sm:text-2xl"
                  style={{ color: 'var(--accent)' }}
                >
                  {ch.title}
                </h2>
                <span className="h-px flex-1" style={{ backgroundColor: 'var(--border)' }} aria-hidden="true" />
              </div>
              {ch.paragraphs.map((p, pIdx) => (
                <p key={pIdx}>{p}</p>
              ))}
            </section>
          ))}
        </div>

        {/* Sources / তথ্যসূত্র */}
        <section
          className="mx-auto mt-12 max-w-[68ch] rounded-2xl border p-5 sm:p-6"
          style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
        >
          <div className="mb-3 flex items-center gap-2">
            <FileText className="h-4 w-4" style={{ color: 'var(--accent)' }} />
            <h2 className="font-serif-bn text-lg font-bold" style={{ color: 'var(--ink)' }}>
              তথ্যসূত্র
            </h2>
          </div>

          <p className="font-ui-bn mb-3 text-xs sm:text-sm" style={{ color: 'var(--ink-muted)' }}>
            মূল পাণ্ডুলিপি: <strong style={{ color: 'var(--ink)' }}>{activeSourceFile}</strong> (Google Drive → YouTube Srt 101 → Srt)
          </p>

          {story.sources && story.sources.length > 0 ? (
            <ul className="space-y-2 text-xs leading-relaxed sm:text-sm" style={{ color: 'var(--ink-muted)' }}>
              {story.sources.map((src, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                    style={{ backgroundColor: 'var(--accent)' }}
                    aria-hidden="true"
                  />
                  <span>{src}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="font-ui-bn text-xs leading-relaxed sm:text-sm" style={{ color: 'var(--ink-subtle)' }}>
              এই পাঠ্যটি সরাসরি মূল সংরক্ষিত পাণ্ডুলিপি থেকে কোনো অংশ বাদ না দিয়ে পূর্ণাঙ্গভাবে প্রকাশ করা হয়েছে।
            </p>
          )}
        </section>

        {/* Author / Publisher signature */}
        <div
          className="mx-auto mt-8 max-w-[68ch] rounded-2xl border p-5 text-center"
          style={{ backgroundColor: 'var(--surface-muted)', borderColor: 'var(--border)' }}
        >
          <p className="font-ui-bn text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--accent)' }}>
            গবেষণা, চিত্রনাট্য ও উপস্থাপনা
          </p>
          <p className="font-serif-bn mt-1 text-lg font-bold" style={{ color: 'var(--ink)' }}>
            জিহাদুল ইসলাম নূর (Jihadul Islam Nur)
          </p>
          <p className="font-ui-bn mt-0.5 text-sm" style={{ color: 'var(--ink-muted)' }}>
            প্রকাশনা: নূর ফার্ম হাউস (Nur Farm House) · ১০০ দিনে ১০০ সাহিত্যিক
          </p>
        </div>

        {/* Previous / Next navigation */}
        <nav
          aria-label="পরবর্তী ও পূর্ববর্তী পাঠ্য"
          className="mx-auto mt-10 grid max-w-4xl grid-cols-1 gap-4 sm:grid-cols-2"
        >
          {prevStory ? (
            <button
              type="button"
              onClick={() => onRead(prevStory.slug)}
              className="editorial-card flex items-center gap-3 rounded-2xl p-4 text-left cursor-pointer"
            >
              <ArrowLeft className="h-5 w-5 shrink-0" style={{ color: 'var(--accent)' }} />
              <div className="min-w-0">
                <div className="font-ui-bn text-[11px] font-semibold" style={{ color: 'var(--ink-subtle)' }}>
                  পূর্ববর্তী পাঠ্য
                </div>
                <div className="font-serif-bn truncate text-sm font-bold sm:text-base" style={{ color: 'var(--ink)' }}>
                  {prevStory.title}
                </div>
              </div>
            </button>
          ) : (
            <div />
          )}

          {nextStory && (
            <button
              type="button"
              onClick={() => onRead(nextStory.slug)}
              className="editorial-card flex items-center justify-end gap-3 rounded-2xl p-4 text-right cursor-pointer"
            >
              <div className="min-w-0">
                <div className="font-ui-bn text-[11px] font-semibold" style={{ color: 'var(--ink-subtle)' }}>
                  পরবর্তী পাঠ্য
                </div>
                <div className="font-serif-bn truncate text-sm font-bold sm:text-base" style={{ color: 'var(--ink)' }}>
                  {nextStory.title}
                </div>
              </div>
              <ArrowRight className="h-5 w-5 shrink-0" style={{ color: 'var(--accent)' }} />
            </button>
          )}
        </nav>
      </article>
    </div>
  )
}
