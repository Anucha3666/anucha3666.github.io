'use client'

import { cloudinaryImage } from '@/lib/cloudinary'
import Image from 'next/image'
import { useMemo, useState } from 'react'
import type { GraphEdge, GraphNode } from 'reagraph'
import { buildSkillIndex, getPath } from './skill-tree'

type SkillPanelProps = {
  nodes: GraphNode[]
  edges: GraphEdge[]
  selectedId: string | null
  onSelect: (id: string | null) => void
}

export default function SkillPanel({
  nodes,
  edges,
  selectedId,
  onSelect
}: SkillPanelProps) {
  const index = useMemo(() => buildSkillIndex(nodes, edges), [nodes, edges])
  const [query, setQuery] = useState('')

  const selected = selectedId ? index.byId.get(selectedId) : null
  const path = selectedId ? getPath(index, selectedId) : []
  const children = selectedId ? (index.childrenOf.get(selectedId) ?? []) : []
  // ครอบด้วย useMemo ให้ reference คงที่ (กัน eslint exhaustive-deps และกัน re-render ซ้ำ)
  const related = useMemo(
    () => (selectedId ? (index.relatedOf.get(selectedId) ?? []) : []),
    [selectedId, index]
  )

  // จัดกลุ่มรายการ "เกี่ยวข้อง" ตามหมวดของมัน (เช่น React -> UI Framework / State / Visualization)
  const relatedGroups = useMemo(() => {
    const groups = new Map<string, string[]>()
    for (const id of related) {
      const parentId = index.parentOf.get(id) ?? ''
      const label = index.byId.get(parentId)?.label ?? 'อื่น ๆ'
      groups.set(label as string, [...(groups.get(label as string) ?? []), id])
    }
    return [...groups.entries()]
  }, [related, index])

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return []
    return nodes.filter((n) => n.label?.toLowerCase().includes(q)).slice(0, 12)
  }, [query, nodes])

  const go = (id: string | null) => {
    setQuery('')
    onSelect(id)
  }

  const row = (id: string) => {
    const node = index.byId.get(id)
    if (!node) return null
    const count = index.childrenOf.get(id)?.length ?? 0

    return (
      <li key={id}>
        <button
          type='button'
          onClick={() => go(id)}
          className='flex w-full items-center gap-3 rounded-lg px-2 py-1.5 text-left text-sm text-slate-200 transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#00d2ef]'>
          {node.icon && (
            <Image
              src={cloudinaryImage(node.icon, 96)}
              alt='x'
              width={520}
              height={520}
              className='h-7 w-7 object-contain'
            />
          )}
          <span className='flex-1 truncate'>{node.label}</span>
          {count > 0 && (
            <span className='text-xs text-slate-500'>{count} ›</span>
          )}
        </button>
      </li>
    )
  }

  return (
    <aside className='absolute inset-x-0 bottom-0 z-20 flex max-h-[40%] w-full flex-col rounded-t-3xl border-t border-white/10 bg-slate-950/80 backdrop-blur lg:inset-x-auto lg:bottom-auto lg:right-23 lg:top-0 lg:max-h-none lg:h-full lg:w-60 lg:rounded-3xl lg:border-l lg:border-t-0 lg:bg-slate-950/45'>
      <div className='border-b border-white/10 p-3'>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder='Search skill...'
          className='w-full rounded-lg bg-white/5 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#00d2ef]'
        />
      </div>

      <div className='flex-1 overflow-y-auto p-3'>
        {query ? (
          <ul className='space-y-0.5'>
            {searchResults.length ? (
              searchResults.map((n) => row(n.id))
            ) : (
              <li className='px-2 text-sm text-slate-500'>
                This skill was not found.
              </li>
            )}
          </ul>
        ) : !selected ? (
          <ul className='space-y-0.5'>{index.roots.map(row)}</ul>
        ) : (
          <>
            <nav className='mb-3 flex flex-wrap items-center gap-x-1 text-xs text-slate-400'>
              <button
                type='button'
                onClick={() => go(null)}
                className='hover:text-[#00d2ef]'>
                All
              </button>
              {path.map((id) => (
                <span key={id} className='flex items-center gap-1'>
                  <span>/</span>
                  <button
                    type='button'
                    onClick={() => go(id)}
                    aria-current={id === selectedId}
                    className={
                      id === selectedId
                        ? 'text-[#00d2ef]'
                        : 'hover:text-[#00d2ef]'
                    }>
                    {index.byId.get(id)?.label}
                  </button>
                </span>
              ))}
            </nav>

            <div className='mb-4 flex items-center gap-3'>
              {selected.icon && (
                <Image
                  src={cloudinaryImage(selected.icon, 128)}
                  alt='x'
                  width={520}
                  height={520}
                  className='h-10 w-10 object-contain'
                />
              )}
              <h2 className='text-lg font-semibold text-slate-50'>
                {selected.label}
              </h2>
            </div>

            {children.length > 0 && (
              <section className='mb-4'>
                <h3 className='mb-1 px-2 text-xs text-slate-500'>
                  Inside ({children.length})
                </h3>
                <ul className='space-y-0.5'>{children.map(row)}</ul>
              </section>
            )}

            {relatedGroups.length > 0 && (
              <section>
                <h3 className='mb-1 px-2 text-xs text-slate-500'>
                  Related to ({related.length})
                </h3>
                {relatedGroups.map(([group, ids]) => (
                  <div key={group} className='mb-2'>
                    <p className='px-2 pt-1 text-xs text-slate-400'>{group}</p>
                    <ul className='space-y-0.5'>{ids.map(row)}</ul>
                  </div>
                ))}
              </section>
            )}
          </>
        )}
      </div>
    </aside>
  )
}
