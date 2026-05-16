import fs from 'fs'
import path from 'path'

const contentDir = path.join(process.cwd(), 'content')

export const CATEGORY_META = {
  academic: { label: 'Academic', icon: '🎓', color: '#7F77DD', bg: '#EEEDFE', desc: 'Research, analysis & scholarly expertise' },
  design: { label: 'Design', icon: '🎨', color: '#D4537E', bg: '#FBEAF0', desc: 'UI/UX, branding & visual storytelling' },
  engineering: { label: 'Engineering', icon: '⚙️', color: '#185FA5', bg: '#E6F1FB', desc: 'Full-stack, DevOps, security & more' },
  finance: { label: 'Finance', icon: '💹', color: '#3B6D11', bg: '#EAF3DE', desc: 'Analysis, tax strategy & bookkeeping' },
  'game-development': { label: 'Game Dev', icon: '🎮', color: '#BA7517', bg: '#FAEEDA', desc: 'Unity, Unreal, Godot & Roblox specialists' },
  marketing: { label: 'Marketing', icon: '📣', color: '#D85A30', bg: '#FAECE7', desc: 'SEO, social media & growth hacking' },
  'paid-media': { label: 'Paid Media', icon: '💰', color: '#0F6E56', bg: '#E1F5EE', desc: 'PPC, programmatic & ad strategy' },
  product: { label: 'Product', icon: '📦', color: '#533AB7', bg: '#EEEDFE', desc: 'Product management & sprint planning' },
  'project-management': { label: 'Project Mgmt', icon: '📋', color: '#5F5E5A', bg: '#F1EFE8', desc: 'Workflows, Jira & team coordination' },
  sales: { label: 'Sales', icon: '🤝', color: '#993556', bg: '#FBEAF0', desc: 'Pipeline, coaching & deal strategy' },
  specialized: { label: 'Specialized', icon: '⚡', color: '#A32D2D', bg: '#FCEBEB', desc: 'Legal, healthcare, real estate & more' },
  support: { label: 'Support', icon: '🛡️', color: '#0C447C', bg: '#E6F1FB', desc: 'Analytics, compliance & infrastructure' },
  testing: { label: 'Testing', icon: '🧪', color: '#3B6D11', bg: '#EAF3DE', desc: 'QA, performance & accessibility' },
  strategy: { label: 'Strategy', icon: '🧭', color: '#3C3489', bg: '#EEEDFE', desc: 'Nexus strategy, playbooks & runbooks' },
  'spatial-computing': { label: 'Spatial Computing', icon: '🥽', color: '#0F6E56', bg: '#E1F5EE', desc: 'VisionOS, XR & spatial engineering' },
}

function slugify(name) {
  return name.replace(/\.md$/, '').replace(/\s+/g, '-').toLowerCase()
}

function formatName(filename) {
  return filename
    .replace(/\.md$/, '')
    .replace(/^[\w]+-/, '')  // remove category prefix
    .split('-')
    .map(w => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ')
}

export function getAllCategories() {
  const cats = []
  for (const [slug, meta] of Object.entries(CATEGORY_META)) {
    const dir = path.join(contentDir, slug)
    if (!fs.existsSync(dir)) continue
    const files = fs.readdirSync(dir).filter(f => f.endsWith('.md') && !fs.statSync(path.join(dir, f)).isDirectory())
    // also count nested subdirs
    const all = getAllMdFiles(dir)
    cats.push({ slug, ...meta, count: all.length })
  }
  return cats
}

function getAllMdFiles(dir) {
  let results = []
  const entries = fs.readdirSync(dir, { withFileTypes: true })
  for (const entry of entries) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      results = results.concat(getAllMdFiles(full))
    } else if (entry.name.endsWith('.md')) {
      results.push(full)
    }
  }
  return results
}

export function getAgentsForCategory(categorySlug) {
  const dir = path.join(contentDir, categorySlug)
  if (!fs.existsSync(dir)) return []
  const files = getAllMdFiles(dir)
  return files.map(f => {
    const filename = path.basename(f)
    const content = fs.readFileSync(f, 'utf8')
    const firstLine = content.split('\n').find(l => l.startsWith('#')) || filename
    const title = firstLine.replace(/^#+\s*/, '').trim()
    const desc = content.split('\n').filter(l => l.trim() && !l.startsWith('#')).slice(0, 2).join(' ').slice(0, 150)
    return {
      slug: slugify(filename),
      filename,
      title,
      desc: desc + (desc.length >= 150 ? '...' : ''),
    }
  }).sort((a,b) => a.title.localeCompare(b.title))
}

export function getAgentContent(categorySlug, agentSlug) {
  const dir = path.join(contentDir, categorySlug)
  if (!fs.existsSync(dir)) return null
  const files = getAllMdFiles(dir)
  const file = files.find(f => slugify(path.basename(f)) === agentSlug)
  if (!file) return null
  return fs.readFileSync(file, 'utf8')
}
