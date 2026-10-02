import type { GraphEdge, GraphNode } from 'reagraph'

// edge ที่ id ขึ้นต้นด้วย 'root-'     = พ่อ -> ลูก (โครงต้นไม้)
// edge ที่ id ขึ้นต้นด้วย 'relation-' = ความสัมพันธ์ข้ามหมวด
const HIERARCHY_PREFIX = 'root-'
const RELATION_PREFIX = 'relation-'

export type SkillIndex = {
  byId: Map<string, GraphNode>
  parentOf: Map<string, string>
  childrenOf: Map<string, string[]>
  relatedOf: Map<string, string[]>
  roots: string[]
}

export function buildSkillIndex(
  nodes: GraphNode[],
  edges: GraphEdge[]
): SkillIndex {
  const byId = new Map(nodes.map((n) => [n.id, n]))
  const parentOf = new Map<string, string>()
  const childrenOf = new Map<string, string[]>()
  const relatedOf = new Map<string, string[]>()
  const seenPairs = new Set<string>()

  const push = (map: Map<string, string[]>, key: string, value: string) => {
    const list = map.get(key)
    if (list) list.push(value)
    else map.set(key, [value])
  }

  for (const edge of edges) {
    if (!byId.has(edge.source) || !byId.has(edge.target)) continue

    if (edge.id.startsWith(HIERARCHY_PREFIX)) {
      parentOf.set(edge.target, edge.source)
      push(childrenOf, edge.source, edge.target)
    } else if (edge.id.startsWith(RELATION_PREFIX)) {
      // ข้อมูลมีคู่ซ้ำสลับทิศ (react-vite / vite-react) จึง dedupe แบบไม่สนทิศ
      const key = [edge.source, edge.target].sort().join('|')
      if (seenPairs.has(key)) continue
      seenPairs.add(key)
      push(relatedOf, edge.source, edge.target)
      push(relatedOf, edge.target, edge.source)
    }
  }

  const roots = nodes.filter((n) => !parentOf.has(n.id)).map((n) => n.id)

  return { byId, parentOf, childrenOf, relatedOf, roots }
}

// เส้นทางจาก root ลงมาถึง id (ใช้ทำ breadcrumb)
export function getPath(index: SkillIndex, id: string): string[] {
  const path: string[] = []
  const visited = new Set<string>()
  let current: string | undefined = id

  while (current && !visited.has(current)) {
    visited.add(current)
    path.unshift(current)
    current = index.parentOf.get(current)
  }

  return path
}
