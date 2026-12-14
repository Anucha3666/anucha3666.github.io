'use client'

import {
  HOBBIE_EDGES,
  HOBBIE_NODES,
  SKILL_EDGES,
  SKILL_NODES
} from '@/constants'
import { RotateCcw } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import {
  GraphCanvas,
  GraphCanvasRef,
  darkTheme,
  lightTheme,
  useSelection
} from 'reagraph'

import type { GraphEdge, GraphNode } from 'reagraph'
import { BanX } from '../skills'
import SkillPanel from '../skills/skill-panel'

const AUTO_ROTATE_SPEED = 0.05

const allNodes: GraphNode[] = [...SKILL_NODES, ...HOBBIE_NODES]

const allEdges: GraphEdge[] = [...SKILL_EDGES, ...HOBBIE_EDGES]

export default function SkillsGraphCanvas() {
  const graphRef = useRef<GraphCanvasRef | null>(null)
  const stageRef = useRef<HTMLDivElement | null>(null)

  const [focusId, setFocusId] = useState<string | null>(null)
  const [isActive, setIsActive] = useState(false)

  const [isDark, setIsDark] = useState(false)

  useEffect(() => {
    const root = document.documentElement

    const updateTheme = () => {
      setIsDark(root.classList.contains('dark'))
    }

    updateTheme()

    const observer = new MutationObserver(updateTheme)

    observer.observe(root, {
      attributes: true,
      attributeFilter: ['class']
    })

    return () => observer.disconnect()
  }, [])

  const rafId = useRef<number>(0)
  const fitRafId = useRef<number>(0)
  const lastTime = useRef<number>(0)
  const isRotating = useRef(true)

  // Graph Theme
  const graphTheme = useMemo(() => {
    const baseTheme = isDark ? darkTheme : lightTheme

    return {
      ...baseTheme,
      canvas: {
        ...baseTheme?.canvas,
        background: ''
      },
      node: {
        ...baseTheme?.node,
        activeFill: '#00d2ef',
        label: {
          ...baseTheme?.node?.label,
          color: isDark ? '#e2e8f0' : '#334155',
          stroke: ''
        }
      },
      arrow: {
        ...baseTheme?.arrow,
        fill: isDark ? '#94a3b8' : '#64748b',
        activeFill: '#00d2ef'
      },
      edge: {
        ...baseTheme?.edge,
        activeFill: '#00d2ef',
        inactiveOpacity: 0.15,
        label: {
          ...baseTheme?.edge?.label,
          fontSize: 1,
          color: isDark ? '#cbd5e1' : '#475569'
        }
      }
    }
  }, [isDark])

  const { selections, actives, onNodePointerOver, onNodePointerOut } =
    useSelection({
      ref: graphRef,
      nodes: allNodes,
      edges: allEdges,
      pathSelectionType: 'all',
      pathHoverType: 'all',
      focusOnSelect: false
    })

  const { nodes, edges } = useMemo(() => {
    if (!focusId) {
      return {
        nodes: allNodes,
        edges: allEdges
      }
    }

    const relatedEdges = allEdges.filter(
      (edge) => edge.source === focusId || edge.target === focusId
    )

    const relatedIds = new Set<string>([
      focusId,
      ...relatedEdges.map((edge) =>
        edge.source === focusId ? edge.target : edge.source
      )
    ])

    return {
      nodes: allNodes.filter((node) => relatedIds.has(node.id)),
      edges: relatedEdges
    }
  }, [focusId])

  // Visibility Observer
  useEffect(() => {
    const element = stageRef.current
    let isVisible = false
    let isPageVisible = !document.hidden

    const sync = () => setIsActive(isVisible && isPageVisible)

    if (!element || typeof IntersectionObserver === 'undefined') {
      isVisible = true
      sync()
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries.some((entry) => entry.isIntersecting)
        sync()
      },
      { threshold: 0 }
    )

    observer.observe(element)

    const onVisibilityChange = () => {
      isPageVisible = !document.hidden
      sync()
    }

    document.addEventListener('visibilitychange', onVisibilityChange)

    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', onVisibilityChange)
    }
  }, [])

  // Fit Graph
  useEffect(() => {
    isRotating.current = false
    lastTime.current = 0

    cancelAnimationFrame(fitRafId.current)

    fitRafId.current = requestAnimationFrame(() => {
      fitRafId.current = requestAnimationFrame(() => {
        const ref = graphRef.current

        if (ref) {
          if (focusId) {
            ref.fitNodesInView(nodes.map((node) => node.id))
          } else {
            ref.fitNodesInView(allNodes.map((node) => node.id))
          }
        }

        isRotating.current = true
        lastTime.current = 0
      })
    })

    return () => {
      cancelAnimationFrame(fitRafId.current)
    }
  }, [focusId, nodes])

  // Auto Rotate
  useEffect(() => {
    if (!isActive) return

    isRotating.current = true
    lastTime.current = 0

    const tick = (time: number) => {
      const controls = graphRef.current?.getControls()

      if (controls && isRotating.current) {
        const delta = lastTime.current ? (time - lastTime.current) / 1000 : 0

        controls.rotate(AUTO_ROTATE_SPEED * delta, 0, false)
      }

      lastTime.current = time
      rafId.current = requestAnimationFrame(tick)
    }

    rafId.current = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(rafId.current)
      cancelAnimationFrame(fitRafId.current)
    }
  }, [isActive])

  // Touch Controls
  useEffect(() => {
    const element = stageRef.current

    if (!element) return

    let last: { x: number; y: number } | null = null

    const centre = (touches: TouchList) => ({
      x: (touches[0].clientX + touches[1].clientX) / 2,
      y: (touches[0].clientY + touches[1].clientY) / 2
    })

    const onStart = (event: TouchEvent) => {
      if (event.touches.length !== 2) return

      isRotating.current = false
      last = centre(event.touches)
    }

    const onMove = (event: TouchEvent) => {
      if (event.touches.length !== 2 || !last) return

      event.preventDefault()

      const now = centre(event.touches)

      graphRef.current
        ?.getControls()
        ?.rotate((now.x - last.x) * 0.006, (now.y - last.y) * 0.006, false)

      last = now
    }

    const onEnd = () => {
      last = null
      lastTime.current = 0
      isRotating.current = true
    }

    element.addEventListener('touchstart', onStart, { passive: true })
    element.addEventListener('touchmove', onMove, { passive: false })
    element.addEventListener('touchend', onEnd)
    element.addEventListener('touchcancel', onEnd)

    return () => {
      element.removeEventListener('touchstart', onStart)
      element.removeEventListener('touchmove', onMove)
      element.removeEventListener('touchend', onEnd)
      element.removeEventListener('touchcancel', onEnd)
    }
  }, [])

  return (
    <>
      <div ref={stageRef} className='graph-touch relative w-[82vw]'>
        <GraphCanvas
          ref={graphRef}
          nodes={nodes}
          edges={edges}
          labelType='all'
          layoutType='radialOut3d'
          cameraMode='rotate'
          actives={focusId ? [] : actives}
          selections={focusId ? [] : selections}
          glOptions={{
            alpha: true,
            premultipliedAlpha: false
          }}
          layoutOverrides={{
            nodeStrength: -500,
            linkDistance: -50
          }}
          onNodeClick={(node) => {
            if (node.id === focusId) {
              setFocusId(null)
              return
            }

            setFocusId((currentId) => (currentId === node.id ? null : node.id))
          }}
          onCanvasClick={() => {
            setFocusId(null)
          }}
          onNodePointerOver={onNodePointerOver}
          onNodePointerOut={onNodePointerOut}
          theme={graphTheme}
        />
      </div>

      {/* Reset Graph */}
      <button
        type='button'
        aria-label='Reset graph view'
        onClick={() => {
          setFocusId(null)
          graphRef.current?.fitNodesInView(allNodes.map((node) => node.id))
          lastTime.current = 0
          isRotating.current = true
        }}
        className='absolute right-3 top-3 z-30 flex h-11 w-11 items-center justify-center rounded-full border border-slate-300/70 bg-white/80 text-slate-600 shadow-sm backdrop-blur transition-colors hover:bg-slate-100 active:bg-slate-200 lg:hidden dark:border-white/15 dark:bg-slate-950/70 dark:text-slate-200 dark:hover:bg-slate-800 dark:active:bg-slate-800'>
        <RotateCcw className='h-4 w-4' />
      </button>

      {/* Graph Decoration */}
      <div className='group'>
        <BanX className='left-0 top-[10%] h-[80%] w-[10%]' />

        <BanX size='lg' className='top-0 h-[10%] w-full rounded-t-full' />

        <BanX size='lg' className='bottom-0 h-[10%] w-full rounded-b-full' />
      </div>

      {/* Skill Panel */}
      <SkillPanel
        nodes={[...SKILL_NODES, ...HOBBIE_NODES]}
        edges={[...SKILL_EDGES, ...HOBBIE_EDGES]}
        selectedId={focusId}
        onSelect={setFocusId}
      />
    </>
  )
}
