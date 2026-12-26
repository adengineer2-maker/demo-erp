'use client'
import Galaxy from '@/components/Galaxy'

const Stars = Galaxy as React.ComponentType<Record<string, unknown>>

export function GalaxyBg() {
  return (
    <div className="absolute inset-0">
      <Stars mouseInteraction={false} saturation={0.8} hueShift={220} />
    </div>
  )
}