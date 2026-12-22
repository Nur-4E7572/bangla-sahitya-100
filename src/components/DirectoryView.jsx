import { useMemo, useState } from 'react'
import { Search, PlayCircle, BookOpen, ExternalLink } from 'lucide-react'
import StatusBadge from './StatusBadge'

const FILTERS = ['সব', 'প্রকাশিত', 'চলমান', 'বাকি']

export default function DirectoryView({ authors, onRead }) {
  const [query, setQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('সব')

  const counts = useMemo(() => {
    const pub = authors.filter((a) => a.status === 'প্রকাশিত').length
    const wip = authors.filter((a) => a.status === 'চলমান').length
    const rem = authors.filter((a) => a.status === 'বাকি').length
    return { all: authors.length, pub, wip, rem }
  }, [authors])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return authors.filter((a) => {
      if (statusFilter !== 'সব' && a.status !== statusFilter) return false
      if (!q) return true
      return (
        a.name.toLowerCase().includes(q) ||
        a.serialBn.includes(q) ||
        String(a.serial).includes(q) ||
        (a.note && a.note.toLowerCase().includes(q))
      )
    })
  }, [authors, query, statusFilter])

  const labelCount = (f) => {
    if (f === 'সব') return '১০০'
    if (f === 'প্রকাশিত') return counts.pub.toLocaleString('bn-BD')
    if (f === 'চলমান') return counts.wip.toLocaleString('bn-BD')
    return counts.rem.toLocaleString('bn-BD')
  }

  return (
    <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
      <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-ui-bn text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--accent)' }}>
            পূর্ণাঙ্গ ট্র্যাকার তালিকা
          </p>
          <h1 className="font-serif-bn mt-1 text-3xl font-bold sm:text-4xl" style={{ color: 'var(--ink)' }}>
            ১০০ জন সাহিত্যিকের ডিরেক্টরি
          </h1>
          <p className="font-ui-bn mt-2 text-sm" style={{ color: 'var(--ink-muted)' }}>
            ১০০ দিনে ১০০ সাহিত্যিক সিরিজের সর্বশেষ অগ্রগতি ও প্রকাশনার স্থিতি।
          </p>
        </div>

        <a
          href="https://banglasahitya.ai.studio/"
          target="_blank"
          rel="noopener noreferrer"
          className="font-ui-bn inline-flex items-center gap-1.5 self-start rounded-full border px-3.5 py-2 text-xs font-semibold transition-colors hover:opacity-80"
          style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)', color: 'var(--ink)' }}
        >
          <span>লাইভ ট্র্যাকার রেফারেন্স</span>
          <ExternalLink className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
        </a>
      </div>

      {/* Controls */}
      <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="relative w-full md:max-w-sm">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2"
            style={{ color: 'var(--ink-subtle)' }}
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="সাহিত্যিকের নাম বা ক্রমিক খুঁজুন..."
            className="font-ui-bn w-full rounded-full border py-2.5 pl-10 pr-4 text-sm outline-none focus:ring-2"
            style={{
              backgroundColor: 'var(--surface)',
              borderColor: 'var(--border)',
              color: 'var(--ink)',
            }}
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {FILTERS.map((f) => {
            const active = statusFilter === f
            return (
              <button
                key={f}
                type="button"
                onClick={() => setStatusFilter(f)}
                className="font-ui-bn inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer sm:text-sm"
                style={{
                  backgroundColor: active ? 'var(--accent)' : 'var(--surface)',
                  borderColor: active ? 'var(--accent)' : 'var(--border)',
                  color: active ? '#fff' : 'var(--ink-muted)',
                }}
              >
                <span>{f}</span>
                <span className={active ? 'text-white/80' : 'opacity-65'}>{labelCount(f)}</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Table */}
      <div
        className="overflow-hidden rounded-2xl border"
        style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
      >
        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px] border-collapse text-left">
            <thead>
              <tr
                className="border-b text-xs font-semibold"
                style={{
                  backgroundColor: 'var(--surface-muted)',
                  borderColor: 'var(--border)',
                  color: 'var(--ink-muted)',
                }}
              >
                <th className="w-20 px-4 py-3.5">ক্রমিক</th>
                <th className="px-4 py-3.5">সাহিত্যিকের নাম</th>
                <th className="w-32 px-4 py-3.5">স্ট্যাটাস</th>
                <th className="px-4 py-3.5">তারিখ / তথ্য</th>
                <th className="w-44 px-4 py-3.5 text-right">লিঙ্ক</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-4 py-12 text-center text-sm" style={{ color: 'var(--ink-subtle)' }}>
                    কোনো সাহিত্যিক পাওয়া যায়নি। অন্য নাম দিয়ে চেষ্টা করুন।
                  </td>
                </tr>
              ) : (
                filtered.map((a) => (
                  <tr
                    key={a.serial}
                    className="border-b last:border-b-0 transition-colors"
                    style={{ borderColor: 'var(--border)' }}
                  >
                    <td className="px-4 py-3 text-sm font-medium" style={{ color: 'var(--ink-subtle)' }}>
                      {a.serialBn}
                    </td>
                    <td className="px-4 py-3">
                      {a.storySlug ? (
                        <button
                          type="button"
                          onClick={() => onRead(a.storySlug)}
                          className="font-serif-bn text-left text-[15px] font-semibold transition-colors hover:underline cursor-pointer"
                          style={{ color: 'var(--ink)' }}
                        >
                          {a.name}
                        </button>
                      ) : (
                        <span className="font-serif-bn text-[15px] font-medium" style={{ color: 'var(--ink)' }}>
                          {a.name}
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <StatusBadge status={a.status} subtle />
                    </td>
                    <td className="px-4 py-3 text-xs" style={{ color: 'var(--ink-muted)' }}>
                      {a.startDate ? `শুরু: ${a.startDate}` : '—'}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="inline-flex items-center justify-end gap-2">
                        {a.storySlug && (
                          <button
                            type="button"
                            onClick={() => onRead(a.storySlug)}
                            className="font-ui-bn inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold text-white cursor-pointer"
                            style={{ backgroundColor: 'var(--accent)' }}
                          >
                            <BookOpen className="h-3 w-3" />
                            <span>পড়ুন</span>
                          </button>
                        )}
                        {a.youtubeUrl && (
                          <a
                            href={a.youtubeUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-ui-bn inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-semibold"
                            style={{ borderColor: 'var(--border)', color: 'var(--ink)' }}
                          >
                            <PlayCircle className="h-3 w-3" style={{ color: 'var(--accent)' }} />
                            <span>ভিডিও</span>
                          </a>
                        )}
                        {!a.storySlug && !a.youtubeUrl && (
                          <span className="text-xs" style={{ color: 'var(--ink-subtle)' }}>
                            শীঘ্রই আসছে
                          </span>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}
