import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

export const glassTabBarVariants = cva('items-center justify-around gap-1 border backdrop-blur-xl', {
  variants: {
    theme: { light: 'text-slate-800', dark: 'text-white' },
    blur: { none: 'backdrop-blur-none', sm: 'backdrop-blur-sm', md: 'backdrop-blur-md', lg: 'backdrop-blur-lg', xl: 'backdrop-blur-xl' },
    rounded: { none: 'rounded-none', md: 'rounded-md', lg: 'rounded-lg', xl: 'rounded-xl', '2xl': 'rounded-2xl', '3xl': 'rounded-3xl', full: 'rounded-full' },
    intensity: { subtle: '', medium: '', strong: '' },
    border: { none: 'border-transparent', subtle: 'border', strong: 'border-2' },
    padding: { sm: 'p-1.5', md: 'p-2', lg: 'p-3' },
    shadow: { none: 'shadow-none', sm: 'shadow-sm', md: 'shadow-md', lg: 'shadow-xl' },
  },
  compoundVariants: [
    { theme: 'light', intensity: 'subtle', className: 'bg-white/35' },
    { theme: 'light', intensity: 'medium', className: 'bg-white/65' },
    { theme: 'light', intensity: 'strong', className: 'bg-white/85' },
    { theme: 'dark', intensity: 'subtle', className: 'bg-black/25' },
    { theme: 'dark', intensity: 'medium', className: 'bg-black/50' },
    { theme: 'dark', intensity: 'strong', className: 'bg-black/70' },
    { theme: 'light', border: 'subtle', className: 'border-white/65' },
    { theme: 'light', border: 'strong', className: 'border-white/85' },
    { theme: 'dark', border: 'subtle', className: 'border-white/25' },
    { theme: 'dark', border: 'strong', className: 'border-white/40' },
  ],
  defaultVariants: { theme: 'dark', blur: 'xl', rounded: 'full', intensity: 'medium', border: 'subtle', padding: 'md', shadow: 'lg' },
})

export interface GlassTabBarProps extends React.HTMLAttributes<HTMLElement>, VariantProps<typeof glassTabBarVariants> {}

export const GlassTabBar = React.forwardRef<HTMLElement, GlassTabBarProps>(function GlassTabBar({
  className, theme, blur, rounded, intensity, border, padding, shadow, ...props
}, ref) {
  return <nav ref={ref} className={cn('mobile-tabbar', glassTabBarVariants({ theme, blur, rounded, intensity, border, padding, shadow }), className)} {...props}/>
})
