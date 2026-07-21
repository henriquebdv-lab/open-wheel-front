'use client'

import { Bell, User } from 'lucide-react'

export function Header() {
  return (
    <header className="sticky top-0 right-0 left-0 lg:left-64 h-16 bg-surface-2 border-b border-border flex items-center justify-between px-4 lg:px-8 z-30">
      {/* Espaçador para mobile */}
      <div className="w-12 lg:hidden" />

      {/* Título */}
      <div className="hidden sm:block">
        <p className="text-xs text-muted-foreground">Bem-vindo de volta</p>
        <h2 className="text-lg font-bold text-foreground">Boa corrida, Henrique</h2>
      </div>

      {/* Ações */}
      <div className="flex items-center gap-2 lg:gap-4">
        <button className="relative p-2 rounded-lg hover:bg-surface-3 transition-colors group">
          <Bell size={20} className="text-muted-foreground group-hover:text-theme-primary transition-colors" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-status-danger rounded-full animate-pulse" />
        </button>
        <button className="p-2 rounded-lg hover:bg-surface-3 transition-colors group">
          <User size={20} className="text-muted-foreground group-hover:text-theme-primary transition-colors" />
        </button>
      </div>
    </header>
  )
}
