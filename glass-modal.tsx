import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

export const glassModalVariants = cva('overflow-hidden shadow-2xl', {
  variants: {
    theme: { light: 'text-neutral-900', dark: 'text-white' },
    blur: { none: '', sm: 'backdrop-blur-sm', md: 'backdrop-blur-md', lg: 'backdrop-blur-lg', xl: 'backdrop-blur-xl' },
    rounded: { none: 'rounded-none', md: 'rounded-md', lg: 'rounded-lg', xl: 'rounded-xl', '2xl': 'rounded-2xl', '3xl': 'rounded-3xl', full: 'rounded-full' },
    intensity: { subtle: '', medium: '', strong: '' },
    border: { none: '', subtle: 'border', strong: 'border-2' },
    padding: { sm: 'p-6', md: 'p-8', lg: 'p-10' },
    shadow: { none: '', sm: 'shadow-sm', md: 'shadow-md', lg: 'shadow-xl' },
    tint: { none: '', blue: '', pink: '', orange: '', teal: '' },
  },
  compoundVariants: [
    { theme: 'light', intensity: 'subtle', className: 'bg-white/20' },
    { theme: 'light', intensity: 'medium', className: 'bg-white/40' },
    { theme: 'light', intensity: 'strong', className: 'bg-white/70' },
    { theme: 'dark', intensity: 'subtle', className: 'bg-black/30' },
    { theme: 'dark', intensity: 'medium', className: 'bg-black/60' },
    { theme: 'dark', intensity: 'strong', className: 'bg-black/80' },
    { theme: 'light', border: 'subtle', className: 'border-white/30' },
    { theme: 'light', border: 'strong', className: 'border-white/50' },
    { theme: 'dark', border: 'subtle', className: 'border-white/10' },
    { theme: 'dark', border: 'strong', className: 'border-white/20' },
    { tint: 'blue', intensity: 'subtle', className: 'bg-blue-500/15' }, { tint: 'blue', intensity: 'medium', className: 'bg-blue-500/25' }, { tint: 'blue', intensity: 'strong', className: 'bg-blue-500/40' },
    { tint: 'pink', intensity: 'subtle', className: 'bg-pink-500/15' }, { tint: 'pink', intensity: 'medium', className: 'bg-pink-500/25' }, { tint: 'pink', intensity: 'strong', className: 'bg-pink-500/40' },
    { tint: 'pink', intensity: 'subtle', className: 'bg-pink-500/15' }, { tint: 'pink', intensity: 'medium', className: 'bg-pink-500/25' }, { tint: 'pink', intensity: 'strong', className: 'bg-pink-500/40' },
    { tint: 'orange', intensity: 'subtle', className: 'bg-orange-500/20' }, { tint: 'orange', intensity: 'medium', className: 'bg-orange-500/30' }, { tint: 'orange', intensity: 'strong', className: 'bg-orange-500/45' },
    { tint: 'teal', intensity: 'subtle', className: 'bg-teal-500/15' }, { tint: 'teal', intensity: 'medium', className: 'bg-teal-500/25' }, { tint: 'teal', intensity: 'strong', className: 'bg-teal-500/40' },
  ],
  defaultVariants: { theme: 'dark', blur: 'xl', rounded: '3xl', intensity: 'medium', border: 'subtle', padding: 'lg', shadow: 'lg', tint: 'none' },
})

export interface GlassModalProps extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof glassModalVariants> {}

export const GlassModal = React.forwardRef<HTMLDivElement, GlassModalProps>(
  ({ className, theme, blur, rounded, intensity, border, padding, shadow, tint, ...props }, ref) => (
    <div ref={ref} className={cn(glassModalVariants({ theme, blur, rounded, intensity, border, padding, shadow, tint }), className)} {...props} />
  ),
)
GlassModal.displayName = 'GlassModal'
