import Link from 'next/link'
import { getAllCategories } from '../lib/agents'

export default function Home() {
  const categories = getAllCategories()
  const totalAgents = categories.reduce((s, c) => s + c.count, 0)
  return (
    <div style={{ minHeight: '100vh' }}>
      <style>{`.cat-card{background:var(--surface);border:1px solid var(--border);border-radius:14px;padding:20px 22px;cursor:pointer;transition:border-color 0.15s,transform 0.15s;display:flex;flex-direction:column;gap:12px}.cat-card:hover{border-color:var(--border2);transform:translateY(-2px)}`}</style>
      <header style={{borderBottom:'1px solid var(--border)',padding:'0 2rem',height:'60px',display:'flex',alignItems:'center',justifyContent:'space-between',position:'sticky',top:0,background:'rgba(13,13,15,0.85)',backdropFilter:'blur(12px)',zIndex:50}}>
        <Link href="/" style={{display:'flex',alignItems:'center',gap:'10px'}}>
          <span style={{fontSize:'1.3rem'}}>🎭</span>
          <span style={{fontWeight:700,fontSize:'1rem',letterSpacing:'-0.01em'}}>The Agency</span>
        </Link>
        <span style={{fontSize:'0.8rem',color:'var(--muted)',background:'var(--surface2)',padding:'4px 12px',borderRadius:'20px',border:'1px solid var(--border)'}}>{totalAgents} agents</span>
      </header>
      <div style={{textAlign:'center',padding:'80px 2rem 60px'}}>
        <div style={{display:'inline-block',background:'var(--accent-bg)',border:'1px solid rgba(127,119,221,0.3)',borderRadius:'20px',padding:'6px 16px',fontSize:'0.8rem',color:'var(--accent)',marginBottom:'1.5rem',letterSpacing:'0.05em',textTransform:'uppercase',fontWeight:600}}>AI Specialist Collection</div>
        <h1 style={{fontSize:'clamp(2.2rem, 5vw, 3.5rem)',fontWeight:800,letterSpacing:'-0.03em',lineHeight:1.1,marginBottom:'1.2rem',background:'linear-gradient(135deg, #f0f0f2 0%, #888890 100%)',WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent'}}>Your Dream AI Team,<br/>Ready to Deploy</h1>
        <p style={{color:'var(--muted)',fontSize:'1.1rem',maxWidth:'500px',margin:'0 auto'}}>{categories.length} categories · {totalAgents}+ specialized agents · Production-ready system prompts</p>
      </div>
      <div style={{maxWidth:'1100px',margin:'0 auto',padding:'0 2rem 80px'}}>
        <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill, minmax(300px, 1fr))',gap:'16px'}}>
          {categories.map(cat => (
            <Link key={cat.slug} href={`/${cat.slug}`}>
              <div className="cat-card">
                <div style={{display:'flex',alignItems:'center',justifyContent:'space-between'}}>
                  <div style={{display:'flex',alignItems:'center',gap:'10px'}}>
                    <div style={{width:'38px',height:'38px',borderRadius:'10px',background:cat.bg+'22',border:`1px solid ${cat.color}33`,display:'flex',alignItems:'center',justifyContent:'center',fontSize:'1.2rem'}}>{cat.icon}</div>
                    <span style={{fontWeight:600,fontSize:'0.95rem'}}>{cat.label}</span>
                  </div>
                  <span style={{fontSize:'0.75rem',background:cat.bg+'18',color:cat.color,border:`1px solid ${cat.color}33`,padding:'3px 10px',borderRadius:'20px',fontWeight:600}}>{cat.count}</span>
                </div>
                <p style={{color:'var(--muted)',fontSize:'0.85rem',lineHeight:1.5}}>{cat.desc}</p>
                <div style={{fontSize:'0.78rem',color:cat.color,fontWeight:500}}>Browse agents →</div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
