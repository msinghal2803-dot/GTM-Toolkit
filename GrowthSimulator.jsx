import { useState } from 'react'
import GrowthSimulator from './GrowthSimulator'
import GTMGenerator from './GTMGenerator'

const s = {
  page: { minHeight: '100vh', background: '#0d0d0d', color: '#e0e0e0', fontFamily: "'DM Sans', sans-serif" },
  nav: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 32px', borderBottom: '1px solid #1e1e1e' },
  logo: { fontSize: 15, fontWeight: 700, color: '#fff', letterSpacing: '-0.02em', cursor: 'pointer' },
  navLinks: { display: 'flex', gap: 8 },
  navBtn: (active) => ({
    padding: '8px 16px', fontSize: 13, fontWeight: active ? 600 : 400,
    color: active ? '#0d0d0d' : '#888', background: active ? '#fff' : 'transparent',
    border: active ? 'none' : '1px solid #333', borderRadius: 6, cursor: 'pointer', transition: 'all 0.2s',
  }),
  hero: {
    textAlign: 'center', padding: '100px 32px 80px', maxWidth: 600, margin: '0 auto',
  },
  tag: {
    display: 'inline-block', background: 'rgba(124,92,252,0.15)', color: '#a78bfa',
    fontSize: 11, fontWeight: 600, padding: '5px 12px', borderRadius: 4,
    letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 20,
  },
  h1: { fontSize: 44, fontWeight: 700, color: '#fff', margin: '0 0 16px', lineHeight: 1.1, letterSpacing: '-0.03em' },
  sub: { fontSize: 16, color: '#888', lineHeight: 1.6, margin: '0 0 40px' },
  cards: { display: 'flex', gap: 20, justifyContent: 'center', flexWrap: 'wrap', padding: '0 32px' },
  card: {
    background: '#111', border: '1px solid #1e1e1e', borderRadius: 16, padding: '32px 28px',
    width: 280, cursor: 'pointer', transition: 'all 0.25s', textAlign: 'left',
  },
  cardIcon: { fontSize: 32, marginBottom: 16 },
  cardTitle: { fontSize: 18, fontWeight: 600, color: '#fff', marginBottom: 8 },
  cardDesc: { fontSize: 13, color: '#888', lineHeight: 1.5 },
  footer: {
    textAlign: 'center', padding: '60px 32px 40px', fontSize: 12, color: '#444',
    fontFamily: "'Space Mono', monospace",
  },
}

export default function App() {
  const [page, setPage] = useState('home')

  if (page === 'growth') return (
    <div style={s.page}>
      <div style={s.nav}>
        <div style={s.logo} onClick={() => setPage('home')}>muskan/gtm-toolkit</div>
        <div style={s.navLinks}>
          <button style={s.navBtn(page === 'growth')} onClick={() => setPage('growth')}>Growth Simulator</button>
          <button style={s.navBtn(page === 'gtm')} onClick={() => setPage('gtm')}>GTM Generator</button>
        </div>
      </div>
      <GrowthSimulator />
    </div>
  )

  if (page === 'gtm') return (
    <div>
      <div style={{ ...s.nav, background: '#faf9f7', borderBottom: '1px solid #e0ddd8' }}>
        <div style={{ ...s.logo, color: '#1a1a1a' }} onClick={() => setPage('home')}>muskan/gtm-toolkit</div>
        <div style={s.navLinks}>
          <button style={s.navBtn(page === 'growth')} onClick={() => setPage('growth')}>Growth Simulator</button>
          <button style={{ ...s.navBtn(true), background: '#1a1a1a', color: '#fff' }} onClick={() => setPage('gtm')}>GTM Generator</button>
        </div>
      </div>
      <GTMGenerator />
    </div>
  )

  return (
    <div style={s.page}>
      <div style={s.nav}>
        <div style={s.logo}>muskan/gtm-toolkit</div>
        <div style={s.navLinks}>
          <button style={s.navBtn(false)} onClick={() => setPage('growth')}>Growth Simulator</button>
          <button style={s.navBtn(false)} onClick={() => setPage('gtm')}>GTM Generator</button>
        </div>
      </div>

      <div style={s.hero}>
        <div style={s.tag}>open source</div>
        <h1 style={s.h1}>GTM Toolkit</h1>
        <p style={s.sub}>
          AI-powered tools for startup go-to-market strategy. Built by a product &amp; strategy operator who's spent 3+ years at early-stage startups.
        </p>
      </div>

      <div style={s.cards}>
        <div
          style={s.card}
          onClick={() => setPage('growth')}
          onMouseEnter={(e) => { e.currentTarget.style.borderColor = '#7c5cfc'; e.currentTarget.style.transform = 'translateY(-4px)' }}
          onMouseLeave={(e) => { e.currentTarget.style.borderColor = '#1e1e1e'; e.currentTarget.style.transform = 'translateY(0)' }}
        >
          <div style={s.cardIcon}>📈</div>
          <div style={s.cardTitle}>Growth Simulator</div>
          <div style={s.cardDesc}>
            Model how retention, virality, and organic growth compound over 12 months. Adjust levers and see the impact in real time.
          </div>
        </div>

        <div
          style={s.card}
          onClick={() => setPage('gtm')}
          onMouseEnter={(e) => { e.currentTarget.style.borderColor = '#7c5cfc'; e.currentTarget.style.transform = 'translateY(-4px)' }}
          onMouseLeave={(e) => { e.currentTarget.style.borderColor = '#1e1e1e'; e.currentTarget.style.transform = 'translateY(0)' }}
        >
          <div style={s.cardIcon}>🎯</div>
          <div style={s.cardTitle}>GTM Strategy Generator</div>
          <div style={s.cardDesc}>
            Enter any startup's details. Get AI-generated positioning, channel strategy, messaging, and a 30-day action plan.
          </div>
        </div>
      </div>

      <div style={s.footer}>
        built by muskan — product & strategy
      </div>
    </div>
  )
}
