'use client'
import Link from 'next/link'
import { useState, useEffect } from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'

export default function AgentPage({ params }) {
  const { category, agent } = params
  const [content, setContent] = useState('')
  const [title, setTitle] = useState('')
  const [copied, setCopied] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch(`/api/agent?category=${category}&agent=${agent}`)
      .then(r => r.json())
      .then(d => {
        setContent(d.content || '')
        setTitle(d.title || agent)
        setLoading(false)
      })
  }, [category, agent])

  const handleCopy = () => {
    navigator.clipboard.writeText(content)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div style={{ minHeight: '100vh' }}>
      {/* Header */}
      <header style={{
        borderBottom: '1px solid var(--border)',
        padding: '0 2rem',
        height: '60px',
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        position: 'sticky',
        top: 0,
        background: 'rgba(13,13,15,0.85)',
        backdropFilter: 'blur(12px)',
        zIndex: 50,
      }}>
        <Link href="/" style={{ color: 'var(--muted)', fontSize: '0.9rem' }}>🎭 The Agency</Link>
        <span style={{ color: 'var(--border2)' }}>/</span>
        <Link href={`/${category}`} style={{ color: 'var(--muted)', fontSize: '0.9rem', textTransform: 'capitalize' }}>
          {category.replace(/-/g, ' ')}
        </Link>
        <span style={{ color: 'var(--border2)' }}>/</span>
        <span style={{ fontWeight: 600, fontSize: '0.9rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{title}</span>
        <div style={{ marginLeft: 'auto' }}>
          <button
            onClick={handleCopy}
            style={{
              background: copied ? 'rgba(99,153,34,0.15)' : 'var(--surface2)',
              border: `1px solid ${copied ? '#639922' : 'var(--border2)'}`,
              color: copied ? '#97C459' : 'var(--muted)',
              borderRadius: '8px',
              padding: '6px 14px',
              fontSize: '0.8rem',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              transition: 'all 0.15s',
            }}
          >
            {copied ? '✓ Copied!' : '📋 Copy Prompt'}
          </button>
        </div>
      </header>

      <div style={{ maxWidth: '860px', margin: '0 auto', padding: '48px 2rem 80px' }}>
        {loading ? (
          <div style={{ color: 'var(--muted)', textAlign: 'center', padding: '80px 0' }}>Loading...</div>
        ) : (
          <div className="prose">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>{content}</ReactMarkdown>
          </div>
        )}
        <div style={{ marginTop: '48px', paddingTop: '24px', borderTop: '1px solid var(--border)' }}>
          <Link href={`/${category}`} style={{ color: 'var(--muted)', fontSize: '0.85rem' }}>← Back to {category.replace(/-/g, ' ')}</Link>
        </div>
      </div>
    </div>
  )
}
