import { Play, PlayCircle, BookOpen, Layers } from 'lucide-react'
import StatusBadge from './StatusBadge'

const AVATAR_COLORS = [
  '#7f1d1d',
  '#9a3412',
  '#3f6212',
  '#155e75',
  '#4c1d95',
  '#831843',
  '#78350f',
  '#1e3a8a',
  '#14532d',
  '#44403c',
]

function getInitial(author) {
  return author ? author.trim().charAt(0) : 'স'
}

export default function StoryCard({ story, onRead }) {
  const avatarBg = AVATAR_COLORS[((story.order || 1) - 1) % AVATAR_COLORS.length]
  const hasMultipleEditions = Boolean(story.altEdition)

  return (
    <article className="group flex flex-col">
      {/* YouTube-style 16:9 Thumbnail */}
      <button
        type="button"
        onClick={() => onRead(story.slug)}
        className="relative block w-full overflow-hidden rounded-2xl aspect-video border text-left cursor-pointer transition-all duration-300 group-hover:shadow-[0_14px_30px_-14px_rgba(26,26,26,0.35)]"
        style={{ backgroundColor: 'var(--surface-muted)', borderColor: 'var(--border)' }}
      >
        <img
          src={story.thumbnail}
          alt={`${story.author} — ${story.title}`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />

        {/* Hover play overlay */}
        <div
          className="absolute inset-0 flex items-center justify-center bg-black/0 opacity-0 transition-all duration-300 group-hover:bg-black/28 group-hover:opacity-100"
          aria-hidden="true"
        >
          <span
            className="flex h-12 w-12 items-center justify-center rounded-full text-white shadow-lg transition-transform duration-300 group-hover:scale-100 scale-90"
            style={{ backgroundColor: 'rgba(155, 28, 28, 0.92)' }}
          >
            <Play className="ml-0.5 h-5 w-5 fill-current" />
          </span>
        </div>

        {/* Top-left serial pill */}
        <span className="font-ui-bn absolute left-2.5 top-2.5 rounded-md bg-black/75 px-2 py-0.5 text-[11px] font-semibold text-white backdrop-blur-xs">
          {story.serialBn === 'বিশেষ' ? 'বিশেষ' : `#${story.serialBn}`}
        </span>

        {/* Top-right status pill */}
        <div className="absolute right-2.5 top-2.5">
          <StatusBadge status={story.status} subtle />
        </div>

        {/* Bottom-right YouTube-style duration/chapter timestamp badge */}
        <span className="font-ui-bn absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-md bg-black/82 px-2 py-0.5 text-[11px] font-semibold text-white backdrop-blur-xs">
          <Layers className="h-3 w-3 opacity-85" />
          {story.chapterCountBn} পর্ব · {story.readingTime.replace(' পাঠ', '')}
        </span>
      </button>

      {/* YouTube-style Channel Metadata Row */}
      <div className="mt-3 flex flex-1 items-start gap-3">
        <button
          type="button"
          onClick={() => onRead(story.slug)}
          aria-label={story.author}
          className="font-serif-bn flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white shadow-xs transition-transform hover:scale-105 cursor-pointer"
          style={{ backgroundColor: avatarBg }}
        >
          {getInitial(story.author)}
        </button>

        <div className="flex min-w-0 flex-1 flex-col h-full">
          <button
            type="button"
            onClick={() => onRead(story.slug)}
            className="text-left cursor-pointer"
          >
            <h3
              className="font-serif-bn line-clamp-2 text-[15.5px] font-bold leading-[1.38] transition-colors group-hover:text-[#9B1C1C]"
              style={{ color: 'var(--ink)' }}
            >
              {story.title}
            </h3>
          </button>

          <div className="font-ui-bn mt-1 flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-xs" style={{ color: 'var(--ink-muted)' }}>
            <span className="font-semibold">{story.author}</span>
            <span aria-hidden="true">·</span>
            <span>{story.lifespan}</span>
            {hasMultipleEditions && (
              <span
                className="ml-1 rounded px-1.5 py-0.5 text-[10px] font-semibold"
                style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
              >
                ২টি সংস্করণ
              </span>
            )}
          </div>

          <div className="mt-auto pt-2.5 flex items-center gap-2">
            <button
              type="button"
              onClick={() => onRead(story.slug)}
              className="font-ui-bn inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold transition-colors cursor-pointer hover:opacity-90"
              style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
            >
              <BookOpen className="h-3.5 w-3.5" />
              <span>পূর্ণাঙ্গ পড়ুন</span>
            </button>

            {story.youtubeUrl && (
              <a
                href={story.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-ui-bn inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-semibold transition-colors hover:opacity-80"
                style={{ borderColor: 'var(--border)', color: 'var(--ink-muted)', backgroundColor: 'var(--surface)' }}
                aria-label={`${story.author} YouTube ভিডিও`}
              >
                <PlayCircle className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
                <span>YouTube</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  )
}
