'use client'
import Galaxy from '@/components/Galaxy'

export function GalaxyBg() {
  return (
    <div className="absolute inset-0">
      <Galaxy mouseInteraction={false} saturation={0.8} hueShift={220} />
    </div>
  )
}