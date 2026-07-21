'use client'

import { useState } from 'react'
import { Menu, X, Trophy, Gauge, BarChart3, Users, Settings, Zap } from 'lucide-react'
import { useTheme } from './theme-provider'
import { cn } from '@/lib/utils'

const menuItems = [
  { icon: Trophy, label: 'Centro de Comando', href: '#', id: 'command' },
  { icon: Gauge, label: 'Telemetria', href: '#', id: 'telemetry' },
  { icon: BarChart3, label: 'Estratégia', href: '#', id: 'strategy' },
  { icon: Users, label: 'Equipe', href: '#', id: 'team' },
  { icon: Zap, label: 'Desenvolvimento', href: '#', id: 'development' },
  { icon: Settings, label: 'Configurações', href: '#', id: 'settings' },
]

const themes = [
  { id: 'default', name: 'Padrão', color: '#3b82f6' },
  { id: 'crimson', name: 'Crimson', color: '#dc2626' },
  { id: 'velocity', name: 'Velocity', color: '#0ea5e9' },
  { id: 'sunset', name: 'Sunset', color: '#f97316' },
  { id: 'silver', name: 'Silver', color: '#d1d5db' },
  { id: 'emerald', name: 'Emerald', color: '#10b981' },
] as const

export function Sidebar() {
  const [open, setOpen] = useState(false)
  const { theme, setTheme } = useTheme()

  return (
    <>
      {/* Menu toggle para mobile */}
      <button
        onClick={() => setOpen(!open)}
        className="fixed top-4 left-4 z-50 lg:hidden p-2 rounded-lg bg-surface-2 border border-border hover:bg-surface-3 transition-colors"
        aria-label="Abrir menu"
      >
        {open ? <X size={20} /> : <Menu size={20} />}
      </button>

      {/* Overlay mobile */}
      {open && (
        <div
          className="fixed inset-0 bg-black/50 lg:hidden z-40"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          'fixed left-0 top-0 h-screen w-64 bg-surface-2 border-r border-border transition-transform duration-300 z-40 lg:translate-x-0 flex flex-col',
          open ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        {/* Logo */}
        <div className="p-6 border-b border-border">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-theme-primary to-theme-primary-dark flex items-center justify-center">
              <Trophy size={20} className="text-white" />
            </div>
            <div>
              <h1 className="text-sm font-bold text-foreground">OPEN WHEEL</h1>
              <p className="text-xs text-muted-foreground">Strategy</p>
            </div>
          </div>
        </div>

        {/* Menu Items */}
        <nav className="flex-1 p-4 space-y-2">
          {menuItems.map((item) => (
            <a
              key={item.id}
              href={item.href}
              onClick={() => setOpen(false)}
              className={cn(
                'flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200',
                'text-muted-foreground hover:text-foreground',
                'hover:bg-surface-3 border border-transparent hover:border-border/50',
                item.id === 'command' && 'bg-surface-3 text-theme-primary border-theme-primary/30 glow-primary'
              )}
            >
              <item.icon size={18} />
              <span className="text-sm font-medium">{item.label}</span>
            </a>
          ))}
        </nav>

        {/* Themes */}
        <div className="p-4 border-t border-border space-y-3">
          <p className="text-xs font-semibold text-muted-foreground uppercase">Identidade Visual</p>
          <div className="grid grid-cols-3 gap-2">
            {themes.map((t) => (
              <button
                key={t.id}
                onClick={() => setTheme(t.id as any)}
                title={t.name}
                className={cn(
                  'w-full aspect-square rounded-lg border-2 transition-all duration-200 hover:scale-110',
                  theme === t.id ? 'border-theme-primary scale-110 glow-primary' : 'border-border'
                )}
                style={{
                  backgroundColor: t.color,
                }}
              />
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-border">
          <div className="p-3 rounded-lg bg-surface-3 border border-border">
            <p className="text-xs text-muted-foreground">Henrique</p>
            <p className="text-xs font-semibold text-foreground">Piloto Chefe</p>
          </div>
        </div>
      </aside>

      {/* Espaçador */}
      <div className="hidden lg:block w-64" />
    </>
  )
}
