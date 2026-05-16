import Link from 'next/link'
import { getAgentsForCategory, CATEGORY_META, getAllCategories } from '../../lib/agents'
import { notFound } from 'next/navigation'

export async function generateStaticParams() {
  return getAllCategories().map(c => ({ category: c.slug }))
}

export default function CategoryPage({ params }) {
  const { category } = params
  const meta = CATEGORY_META[category]
  if (!meta) notFound()
  const agents = getAgentsForCategory(category)
  return (
    <div style={{minHeight:'100vh'}}>
      <style>{`.agent-row{background:var(--surface);border:1px solid var(--border);border-radius:12px;padding:16px 20px;display:flex;align-items:center;justify-content:space-between;gap:16px;cursor:pointer;transition:border-color 0.15s}.agent-row:hover{border-color:var(--border2)}`}</style>
      <header style={{borderBottom:'1px solid var(--border)',padding:'0 2rem',height:'60px',display:'flex',alignItems:'center',gap:'12px',position:'sticky',top:0,background:'rgba(13,13,15,0.85)',backdropFilter:'blur(12px)',zIndex:50}}>
        <Link href="/" style={{color:'var(--muted)',fontSize:'0.9rem'}}>🎭 The Agency</Link>
        <span style={{color:'var(--border2)'}}>/ </span>
        <span style={{fontWeight:600,fontSize:'0.9rem'}}>{meta.label}</span>
      </header>
      <div style={{maxWidth:'1000px',margin:'0 auto',padding:'48px 2rem 80px'}}>
        <div style={{marginBottom:'40px',display:'flex',alignItems:'flex-start',gap:'18px'}}>
          <div style={{width:'56px',height:'56px',borderRadius:'14px',background:meta.bg+'22',border:`1px solid ${meta.color}44`,display:'flex',alignItems:'center',justifyContent:'center',fontSize:'1.7rem',flexShrink:0}}>{meta.icon}</div>
          <div>
            <h1 style={{fontSize:'1.7rem',fontWeight:700,letterSpacing:'-0.02em',marginBottom:'6px'}}>{meta.label}</h1>
            <p style={{color:'var(--muted)',fontSize:'0.95rem'}}>{meta.desc} · <strong style={{color:meta.color}}>{agents.length} agents</strong></p>
          </div>
        </div>
        <div style={{display:'flex',flexDirection:'column',gap:'10px'}}>
          {agents.map(agent => (
            <Link key={agent.slug} href={`/${category}/${agent.slug}`}>
              <div className="agent-row">
                <div style={{flex:1,minWidth:0}}>
                  <div style={{fontWeight:600,fontSize:'0.95rem',marginBottom:'4px'}}>{agent.title}</div>
                  <div style={{color:'var(--muted)',fontSize:'0.82rem',overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'}}>{agent.desc}</div>
                </div>
                <div style={{color:'var(--muted)',fontSize:'1.1rem',flexShrink:0}}>→</div>
              </div>
            </Link>
          ))}
        </div>
        <div style={{marginTop:'40px'}}>
          <Link href="/" style={{color:'var(--muted)',fontSize:'0.85rem'}}>← Back to all categories</Link>
        </div>
      </div>
    </div>
  )
}
