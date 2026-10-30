'use client'

import { useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { ownArticles } from '../data/ownArticles'
import { track } from '../lib/analytics'

const MAX_CARDS = 8

export default function FeaturedResearch() {
  const router = useRouter()
  const trackRef = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)
  const [atStart, setAtStart] = useState(true)
  const [atEnd, setAtEnd] = useState(false)

  const featured = [...ownArticles]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, MAX_CARDS)

  // Track which card is first in view, and whether we can scroll further.
  const onScroll = () => {
    const el = trackRef.current
    if (!el) return
    const card = el.firstElementChild as HTMLElement | null
    const step = card ? card.offsetWidth + 20 : el.clientWidth
    setActive(Math.min(featured.length - 1, Math.round(el.scrollLeft / step)))
    setAtStart(el.scrollLeft <= 4)
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 4)
  }

  const scrollByPage = (dir: 1 | -1) => {
    const el = trackRef.current
    if (el) el.scrollBy({ left: dir * el.clientWidth, behavior: 'smooth' })
  }

  const scrollToCard = (i: number) => {
    const el = trackRef.current
    const card = el?.children[i] as HTMLElement | undefined
    if (el && card) el.scrollTo({ left: card.offsetLeft - el.offsetLeft, behavior: 'smooth' })
  }

  const arrowStyle = (disabled: boolean) => ({
    borderColor: 'rgba(var(--gold-rgb),0.6)',
    backgroundColor: 'rgba(var(--gold-rgb),0.12)',
    color: 'var(--gold)',
    opacity: disabled ? 0.3 : 1,
  })

  const chevron = (d: string) => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  )

  return (
    <div className="px-6 py-12 border-b" style={{ borderColor: 'rgba(var(--gold-rgb),0.2)' }}>
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center gap-3 mb-5">
          <div className="text-xs font-medium uppercase tracking-widest" style={{ color: 'var(--gold)' }}>
            Featured Research
          </div>
          <div
            className="text-[10px] px-2 py-0.5 rounded-full border"
            style={{ backgroundColor: 'rgba(var(--gold-rgb),0.1)', borderColor: 'rgba(var(--gold-rgb),0.3)', color: 'var(--gold)' }}
          >
            Written in-house by SolanaFeed
          </div>

          {/* Arrows on tablet and desktop. Phones swipe. */}
          <div className="hidden md:flex items-center gap-2 ml-auto">
            <button
              onClick={() => scrollByPage(-1)}
              disabled={atStart}
              aria-label="Previous articles"
              className="w-10 h-10 rounded-full border flex items-center justify-center hover:brightness-125 transition disabled:cursor-default"
              style={arrowStyle(atStart)}
            >
              {chevron('M15 18l-6-6 6-6')}
            </button>
            <button
              onClick={() => scrollByPage(1)}
              disabled={atEnd}
              aria-label="Next articles"
              className="w-10 h-10 rounded-full border flex items-center justify-center hover:brightness-125 transition disabled:cursor-default"
              style={arrowStyle(atEnd)}
            >
              {chevron('M9 18l6-6-6-6')}
            </button>
          </div>
        </div>

        <div
          ref={trackRef}
          onScroll={onScroll}
          className="flex gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-1 [&::-webkit-scrollbar]:hidden"
          style={{ scrollbarWidth: 'none' }}
        >
          {featured.map((a, i) => (
            <div
              key={a.link}
              onClick={() => {
                track('featured_click', { article: a.link, position: i + 1 })
                router.push(a.link)
              }}
              className="shrink-0 basis-[85%] md:basis-[calc((100%-20px)/2)] lg:basis-[calc((100%-60px)/4)] snap-start cursor-pointer rounded-lg overflow-hidden border transition-colors group"
              style={{ borderColor: 'rgba(var(--gold-rgb),0.2)', backgroundColor: 'rgba(var(--gold-rgb),0.04)' }}
            >
              <img
                src={a.image}
                alt={a.title}
                className="w-full aspect-[1200/630] object-cover group-hover:opacity-90 transition-opacity"
              />
              <div className="p-4">
                <div className="flex items-center gap-2 mb-2 flex-wrap">
                  <span className="text-[10px] font-medium uppercase tracking-widest" style={{ color: 'var(--gold)' }}>
                    Research
                  </span>
                  <span className="text-[10px] text-gray-600">·</span>
                  <span className="text-[10px] text-gray-500 uppercase tracking-widest">
                    SolanaFeed Original
                  </span>
                </div>
                <div
                  className="text-sm text-gray-200 leading-snug group-hover:opacity-80 transition-opacity"
                  style={{
                    display: '-webkit-box',
                    WebkitLineClamp: 3,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden',
                  }}
                >
                  {a.title}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center gap-2 mt-5">
          {featured.map((a, i) => (
            <button
              key={a.link}
              onClick={() => scrollToCard(i)}
              aria-label={`Go to article ${i + 1}`}
              className="h-1.5 rounded-full transition-all"
              style={{
                width: i === active ? 18 : 6,
                backgroundColor: i === active ? 'var(--gold)' : 'rgba(var(--gold-rgb),0.25)',
              }}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
