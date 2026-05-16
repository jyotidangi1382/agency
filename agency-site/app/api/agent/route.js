import { NextResponse } from 'next/server'
import { getAgentContent, getAgentsForCategory } from '../../../lib/agents'

export async function GET(request) {
  const { searchParams } = new URL(request.url)
  const category = searchParams.get('category')
  const agentSlug = searchParams.get('agent')

  if (!category || !agentSlug) {
    return NextResponse.json({ error: 'Missing params' }, { status: 400 })
  }

  const content = getAgentContent(category, agentSlug)
  if (!content) {
    return NextResponse.json({ error: 'Not found' }, { status: 404 })
  }

  const firstLine = content.split('\n').find(l => l.startsWith('#')) || agentSlug
  const title = firstLine.replace(/^#+\s*/, '').trim()

  return NextResponse.json({ content, title })
}
