"use client"
import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

type YardObject = {
  id: number
  type: string
  fillLevel: number
  x?: number
  y?: number
}

export default function InteractiveMap({ onSelect }: { onSelect?: (obj: YardObject) => void }) {
  const [objects, setObjects] = useState<YardObject[]>([])

  useEffect(() => {
    fetch('/api/yard-objects')
      .then(r => r.json())
      .then(d => setObjects(d.data || []))
      .catch(() => setObjects([]))
  }, [])

  function colorFor(level: number) {
    if (level < 50) return '#2ecc71' // green
    if (level < 80) return '#f1c40f' // yellow
    return '#e74c3c' // red
  }

  return (
    <div className="w-full h-[520px] bg-[#f8f7f3] border-2 border-black shadow-md p-4">
      <svg viewBox="0 0 1000 600" className="w-full h-full">
        {/* Simple lawn background */}
        <rect x={0} y={0} width={1000} height={600} fill="#e6f7ef" />

        {objects.map((o, i) => {
          const cx = (o.x ?? (100 + i * 120))
          const cy = (o.y ?? 200 + (i % 2) * 100)
          const fill = colorFor(o.fillLevel ?? 0)
          return (
            <motion.g key={o.id} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }} className="cursor-pointer" onClick={() => onSelect?.(o)}>
              <motion.rect x={cx - 30} y={cy - 30} width={60} height={60} rx={6} ry={6} fill={fill} stroke="#000" strokeWidth={3} />
              <text x={cx} y={cy + 55} fontSize={14} textAnchor="middle" fontFamily="monospace">{o.type}</text>
              <text x={cx} y={cy + 70} fontSize={12} textAnchor="middle" fontFamily="monospace">{Math.round(o.fillLevel)}%</text>
            </motion.g>
          )
        })}
      </svg>
    </div>
  )
}
