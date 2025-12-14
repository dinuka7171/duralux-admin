import React from 'react'

/**
 * Simple SVG sparkline - no external deps
 * props: values: number[], stroke: color
 */
export default function Sparkline({ values = [], stroke = '#60A5FA', width = 160, height = 48 }) {
  if (!values || values.length === 0) return null
  const max = Math.max(...values)
  const min = Math.min(...values)
  const len = values.length
  const getX = i => (i / (len - 1)) * width
  const getY = v => height - ((v - min) / (max - min || 1)) * height
  const d = values.map((v, i) => `${i === 0 ? 'M' : 'L'} ${getX(i)} ${getY(v)}`).join(' ')

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none">
      <path d={d} fill="none" stroke={stroke} strokeWidth="2" strokeOpacity="0.9" strokeLinecap="round" strokeLinejoin="round" />
      <path d={`${d} L ${width} ${height} L 0 ${height} Z`} fill={stroke} fillOpacity="0.06" />
    </svg>
  )
}