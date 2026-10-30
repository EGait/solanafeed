'use client'

import { useRouter, useParams } from 'next/navigation'
import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'
import SwapModal from '../../components/SwapModal'
import { projects } from '../../data/projects'
import { useState } from 'react'

export default function ProjectPage() {
  const router = useRouter()
  const params = useParams()
  const slug = params?.slug as string
  const project = projects.find(p => p.slug === slug)
  const [modalOpen, setModalOpen] = useState(false)

  if (!project) {
    return (
      <main className="bg-[var(--bg)] min-h-screen text-gray-100">
        <Navbar />
        <div className="text-center py-32 text-gray-600">Project not found</div>
        <Footer />
      </main>
    )
  }

  const relatedProjects = projects
    .filter(p => p.category === project.category && p.id !== project.id)
    .slice(0, 3)

  return (
    <main className="bg-[var(--bg)] min-h-screen text-gray-100">
      <Navbar />

      <div className="max-w-3xl mx-auto px-6 md:px-8 py-12">
        <div className="flex items-center justify-between mb-8">
          <button
            onClick={() => router.push('/projects')}
            className="text-xs hover:opacity-80 transition-opacity flex items-center gap-2"
            style={{ color: 'var(--gold)' }}
          >
            ← Back to projects
          </button>
          <button
            onClick={() => router.push('/projects')}
            className="w-8 h-8 flex items-center justify-center rounded-full hover:opacity-80 transition-opacity text-gray-400"
            style={{ backgroundColor: 'rgba(var(--gold-rgb),0.1)', border: '1px solid rgba(var(--gold-rgb),0.2)' }}
          >
            ✕
          </button>
        </div>

        <div className="rounded-2xl p-8 mb-6" style={{ backgroundColor: 'rgba(var(--gold-rgb),0.05)', border: '1px solid rgba(var(--gold-rgb),0.2)' }}>
          <div className="flex items-start justify-between mb-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl overflow-hidden" style={{ backgroundColor: 'rgba(var(--gold-rgb),0.1)' }}>
                {project.logo ? (
                  <img
                    src={project.logo}
                    alt={project.name}
                    className="w-full h-full object-cover rounded-2xl"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none'
                      const sibling = e.currentTarget.nextElementSibling as HTMLElement
                      if (sibling) sibling.style.display = 'block'
                    }}
                  />
                ) : null}
                <span style={{ display: project.logo ? 'none' : 'block' }}>{project.icon}</span>
              </div>
              <div>
                <h1 className="text-2xl font-medium text-gray-100">{project.name}</h1>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-xs px-2 py-0.5 rounded" style={{ backgroundColor: 'rgba(var(--gold-rgb),0.1)', color: 'var(--gold)' }}>
                    {project.category}
                  </span>
                  <span className="text-xs px-2 py-0.5 rounded" style={{ backgroundColor: 'rgba(var(--gold-rgb),0.1)', color: 'var(--gold)' }}>
                    {project.chain}
                  </span>
                </div>
              </div>
            </div>
            {project.mintAddress && (
              <button
                onClick={() => setModalOpen(true)}
                className="text-sm px-4 py-2 rounded-lg font-medium hover:opacity-90 transition-opacity flex-shrink-0"
                style={{ backgroundColor: 'var(--gold)', color: 'var(--bg)' }}
              >
                Swap → {project.symbol}
              </button>
            )}
          </div>

          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            {project.longDescription}
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
            {project.stats.tvl && (
              <div className="rounded-xl p-3 text-center" style={{ backgroundColor: 'rgba(var(--gold-rgb),0.05)', border: '1px solid rgba(var(--gold-rgb),0.15)' }}>
                <div className="text-xs text-gray-600 mb-1">TVL</div>
                <div className="text-sm font-medium" style={{ color: 'var(--gold)' }}>{project.stats.tvl}</div>
              </div>
            )}
            {project.stats.volume24h && (
              <div className="rounded-xl p-3 text-center" style={{ backgroundColor: 'rgba(var(--gold-rgb),0.05)', border: '1px solid rgba(var(--gold-rgb),0.15)' }}>
                <div className="text-xs text-gray-600 mb-1">24h Volume</div>
                <div className="text-sm font-medium" style={{ color: 'var(--gold)' }}>{project.stats.volume24h}</div>
              </div>
            )}
            {project.stats.users && (
              <div className="rounded-xl p-3 text-center" style={{ backgroundColor: 'rgba(var(--gold-rgb),0.05)', border: '1px solid rgba(var(--gold-rgb),0.15)' }}>
                <div className="text-xs text-gray-600 mb-1">Users</div>
                <div className="text-sm font-medium" style={{ color: 'var(--gold)' }}>{project.stats.users}</div>
              </div>
            )}
            <div className="rounded-xl p-3 text-center" style={{ backgroundColor: 'rgba(var(--gold-rgb),0.05)', border: '1px solid rgba(var(--gold-rgb),0.15)' }}>
              <div className="text-xs text-gray-600 mb-1">Founded</div>
              <div className="text-sm font-medium" style={{ color: 'var(--gold)' }}>{project.stats.founded}</div>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 mb-6">
            {project.tags.map((tag) => (
              <span key={tag} className="text-xs px-3 py-1 rounded-full" style={{ backgroundColor: 'rgba(var(--gold-rgb),0.08)', border: '1px solid rgba(var(--gold-rgb),0.2)', color: 'var(--gold)' }}>
                {tag}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => window.open(project.website, '_blank', 'noopener,noreferrer')}
              className="text-xs px-4 py-2 rounded-lg transition-colors"
              style={{ backgroundColor: 'rgba(var(--gold-rgb),0.1)', border: '1px solid rgba(var(--gold-rgb),0.3)', color: 'var(--gold)' }}
            >
              🌐 Website
            </button>
            {project.twitter && (
              <button
                onClick={() => window.open(project.twitter, '_blank', 'noopener,noreferrer')}
                className="text-xs px-4 py-2 rounded-lg transition-colors"
                style={{ backgroundColor: 'rgba(var(--gold-rgb),0.1)', border: '1px solid rgba(var(--gold-rgb),0.3)', color: 'var(--gold)' }}
              >
                𝕏 Twitter
              </button>
            )}
            {project.discord && (
              <button
                onClick={() => window.open(project.discord, '_blank', 'noopener,noreferrer')}
                className="text-xs px-4 py-2 rounded-lg transition-colors"
                style={{ backgroundColor: 'rgba(var(--gold-rgb),0.1)', border: '1px solid rgba(var(--gold-rgb),0.3)', color: 'var(--gold)' }}
              >
                💬 Discord
              </button>
            )}
            {project.docs && (
              <button
                onClick={() => window.open(project.docs, '_blank', 'noopener,noreferrer')}
                className="text-xs px-4 py-2 rounded-lg transition-colors"
                style={{ backgroundColor: 'rgba(var(--gold-rgb),0.1)', border: '1px solid rgba(var(--gold-rgb),0.3)', color: 'var(--gold)' }}
              >
                📄 Docs
              </button>
            )}
          </div>
        </div>

        {project.products && project.products.length > 0 && (
          <div className="mb-8">
            <div className="text-xs font-medium uppercase tracking-widest mb-4" style={{ color: 'var(--gold)' }}>
              Products & Features
            </div>
            <div className="flex flex-col gap-3">
              {project.products.map((product, index) => (
                <div
                  key={index}
                  className="rounded-xl p-4"
                  style={{ backgroundColor: 'rgba(var(--gold-rgb),0.03)', border: '1px solid rgba(var(--gold-rgb),0.12)' }}
                >
                  <div className="text-sm font-medium text-gray-200 mb-1">{product.name}</div>
                  <div className="text-xs text-gray-500 leading-relaxed">{product.description}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {relatedProjects.length > 0 && (
          <div>
            <div className="text-xs font-medium uppercase tracking-widest mb-4" style={{ color: 'var(--gold)' }}>
              Related Projects
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {relatedProjects.map((related) => (
                <div
                  key={related.id}
                  onClick={() => router.push(`/projects/${related.slug}`)}
                  className="rounded-2xl p-4 cursor-pointer transition-all hover:scale-[1.02]"
                  style={{ backgroundColor: 'rgba(var(--gold-rgb),0.03)', border: '1px solid rgba(var(--gold-rgb),0.15)' }}
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center text-base overflow-hidden" style={{ backgroundColor: 'rgba(var(--gold-rgb),0.1)' }}>
                      {related.logo ? (
                        <img
                          src={related.logo}
                          alt={related.name}
                          className="w-full h-full object-cover rounded-lg"
                          onError={(e) => {
                            e.currentTarget.style.display = 'none'
                            const sibling = e.currentTarget.nextElementSibling as HTMLElement
                            if (sibling) sibling.style.display = 'block'
                          }}
                        />
                      ) : null}
                      <span style={{ display: related.logo ? 'none' : 'block' }}>{related.icon}</span>
                    </div>
                    <div className="text-sm font-medium text-gray-200">{related.name}</div>
                  </div>
                  <div className="text-xs text-gray-600 line-clamp-2">{related.description}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <SwapModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        defaultToMint={project.mintAddress}
        defaultToSymbol={project.symbol}
      />

      <Footer />
    </main>
  )
}