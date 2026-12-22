import { ArrowRight, Clock, PlayCircle, Layers } from 'lucide-react'
import StatusBadge from './StatusBadge'

export default function StoryCard({ story, onRead }) {
  return (
    <article className="editorial-card flex flex-col overflow-hidden rounded-2xl">
      <button
        type="button"
        onClick={() => onRead(story.slug)}
        className="group relative block w-full overflow-hidden aspect-video text-left cursor-pointer"
        style={{ backgroundColor: 'var(--surface-muted)' }}
      >
        <img
          src={story.thumbnail}
          alt={`${story.author} — ${story.title}`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-black/45 to-transparent"
          aria-hidden="true"
        />
        <div className="absolute left-3 top-3 flex items-center gap-1.5">
          <span className="font-ui-bn rounded-full bg-black/70 px-2.5 py-0.5 text-[11px] font-semibold text-white backdrop-blur-sm">
            {story.serialBn === 'বিশেষ' ? 'বিশেষ পর্ব' : `ক্রম ${story.serialBn}`}
          </span>
        </div>
        <div className="absolute right-3 top-3">
          <StatusBadge status={story.status} subtle />
        </div>
      </button>

      <div className="flex flex-1 flex-col p-5">
        <div className="mb-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs" style={{ color: 'var(--ink-subtle)' }}>
          <span className="font-ui-bn font-semibold" style={{ color: 'var(--accent)' }}>
            {story.author}
          </span>
          <span aria-hidden="true">·</span>
          <span className="font-ui-bn">{story.lifespan}</span>
          {story.category.includes('সংস্করণ') && (
            <>
              <span aria-hidden="true">·</span>
              <span
                className="font-ui-bn rounded px-1.5 py-0.5 text-[10px] font-semibold"
                style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
              >
                {story.category.split('·')[1].trim()}
              </span>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={() => onRead(story.slug)}
          className="text-left cursor-pointer"
        >
          <h3
            className="font-serif-bn text-lg font-bold leading-snug line-clamp-2 transition-colors hover:opacity-80"
            style={{ color: 'var(--ink)' }}
          >
            {story.title}
          </h3>
        </button>

        <p
          className="font-serif-bn mt-2.5 mb-4 line-clamp-3 text-sm leading-relaxed"
          style={{ color: 'var(--ink-muted)' }}
        >
          {story.excerpt}
        </p>

        <div
          className="mt-auto flex flex-wrap items-center gap-x-3 gap-y-1 border-t pt-3.5 text-xs"
          style={{ borderColor: 'var(--border)', color: 'var(--ink-subtle)' }}
        >
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" />
            {story.readingTime}
          </span>
          <span className="inline-flex items-center gap-1">
            <Layers className="h-3.5 w-3.5" />
            {story.chapterCountBn} পর্ব
          </span>
        </div>

        <div className="mt-4 flex items-center justify-between gap-2 pt-1">
          <button
            type="button"
            onClick={() => onRead(story.slug)}
            className="font-ui-bn inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold text-white transition-colors cursor-pointer sm:text-sm"
            style={{ backgroundColor: 'var(--accent)' }}
          >
            <span>পূর্ণাঙ্গ পড়ুন</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>

          {story.youtubeUrl ? (
            <a
              href={story.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-ui-bn inline-flex items-center gap-1.5 rounded-full border px-3 py-2 text-xs font-semibold transition-colors hover:opacity-80"
              style={{
                borderColor: 'var(--border)',
                color: 'var(--ink)',
                backgroundColor: 'var(--surface-muted)',
              }}
              aria-label={`${story.author} YouTube ভিডিও দেখুন`}
            >
              <PlayCircle className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
              <span>YouTube</span>
            </a>
          ) : (
            <span className="font-ui-bn text-[11px]" style={{ color: 'var(--ink-subtle)' }}>
              পাণ্ডুলিপি সংস্করণ
            </span>
          )}
        </div>
      </div>
    </article>
  )
}
