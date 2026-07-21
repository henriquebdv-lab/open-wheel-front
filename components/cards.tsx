'use client'

import { cn } from '@/lib/utils'
import { ArrowUp, ArrowDown, TrendingUp, Zap, Target, AlertCircle } from 'lucide-react'
import { useEffect, useState } from 'react'

interface StatCardProps {
  label: string
  value: string | number
  change?: {
    value: number
    isPositive: boolean
  }
  icon?: React.ReactNode
  className?: string
  highlight?: boolean
}

export function StatCard({ label, value, change, icon, className, highlight }: StatCardProps) {
  return (
    <div
      className={cn(
        'p-4 lg:p-6 rounded-lg border border-border bg-surface-3 hover:bg-surface-4 transition-all duration-200',
        highlight && 'glow-primary bg-surface-4 border-theme-primary/30',
        className
      )}
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-xs lg:text-sm text-muted-foreground mb-1">{label}</p>
          <p className="text-2xl lg:text-3xl font-bold text-foreground mb-2">{value}</p>
          {change && (
            <div className="flex items-center gap-1">
              {change.isPositive ? (
                <>
                  <ArrowUp size={14} className="text-status-success" />
                  <span className="text-xs text-status-success font-medium">
                    +{change.value}% vs última corrida
                  </span>
                </>
              ) : (
                <>
                  <ArrowDown size={14} className="text-status-warning" />
                  <span className="text-xs text-status-warning font-medium">
                    {change.value}% vs última corrida
                  </span>
                </>
              )}
            </div>
          )}
        </div>
        {icon && (
          <div className="ml-2 p-2 rounded-lg bg-theme-primary/10 text-theme-primary">
            {icon}
          </div>
        )}
      </div>
    </div>
  )
}

interface RaceCardProps {
  raceName: string
  circuit: string
  country: string
  distance: string
  laps: number
  weather: string
  temperature: number
  countdownDays: number
  countdownHours: number
}

export function RaceCard({
  raceName,
  circuit,
  country,
  distance,
  laps,
  weather,
  temperature,
  countdownDays,
  countdownHours,
}: RaceCardProps) {
  return (
    <div className="p-6 lg:p-8 rounded-lg border border-theme-primary/30 bg-gradient-to-br from-surface-3 to-surface-2 glow-primary">
      <div className="mb-6">
        <p className="text-xs text-theme-primary font-semibold uppercase tracking-wider mb-1">Próxima Corrida</p>
        <h3 className="text-2xl lg:text-4xl font-bold text-foreground">{raceName}</h3>
        <p className="text-sm text-muted-foreground mt-2">{circuit}, {country}</p>
      </div>

      {/* Grid de informações */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6 py-6 border-t border-b border-border/50">
        <div>
          <p className="text-xs text-muted-foreground mb-1">Extensão</p>
          <p className="text-lg font-bold text-foreground">{distance}</p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground mb-1">Voltas</p>
          <p className="text-lg font-bold text-foreground">{laps}</p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground mb-1">Clima</p>
          <p className="text-lg font-bold text-foreground">{weather}</p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground mb-1">Temperatura</p>
          <p className="text-lg font-bold text-foreground">{temperature}°C</p>
        </div>
      </div>

      {/* Countdown */}
      <div className="flex items-center justify-between">
        <span className="text-sm text-muted-foreground">Largada em</span>
        <div className="flex gap-4">
          <div className="text-center">
            <p className="text-2xl lg:text-3xl font-bold text-theme-primary">{countdownDays}</p>
            <p className="text-xs text-muted-foreground">dias</p>
          </div>
          <div className="text-center">
            <p className="text-2xl lg:text-3xl font-bold text-theme-primary">{countdownHours}</p>
            <p className="text-xs text-muted-foreground">horas</p>
          </div>
        </div>
      </div>
    </div>
  )
}

interface IndicatorProps {
  label: string
  percentage: number
  color?: 'success' | 'warning' | 'danger' | 'info'
}

export function PerformanceIndicator({ label, percentage, color = 'info' }: IndicatorProps) {
  const colorMap = {
    success: 'bg-status-success',
    warning: 'bg-status-warning',
    danger: 'bg-status-danger',
    info: 'bg-status-info',
  }

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-sm text-foreground font-medium">{label}</span>
        <span className="text-sm font-bold text-theme-primary">{percentage}%</span>
      </div>
      <div className="h-2 rounded-full bg-surface-3 overflow-hidden">
        <div
          className={cn('h-full rounded-full transition-all duration-300', colorMap[color])}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  )
}

interface RankingRowProps {
  position: number
  team: string
  points: number
  gap: number | string
  isPodium?: boolean
}

export function RankingRow({ position, team, points, gap, isPodium }: RankingRowProps) {
  const podiumColors = {
    1: 'from-yellow-500/20 to-transparent border-yellow-500/30',
    2: 'from-gray-400/20 to-transparent border-gray-400/30',
    3: 'from-orange-600/20 to-transparent border-orange-600/30',
  }

  return (
    <div
      className={cn(
        'p-4 rounded-lg border border-border bg-surface-3 hover:bg-surface-4 transition-all duration-200',
        isPodium && position <= 3 && `bg-gradient-to-r ${podiumColors[position as 1 | 2 | 3]}`
      )}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3 flex-1">
          <div
            className={cn(
              'w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm',
              isPodium && position <= 3
                ? 'bg-theme-primary text-background'
                : 'bg-surface-4 text-foreground'
            )}
          >
            {position}
          </div>
          <div>
            <p className="text-sm font-semibold text-foreground">{team}</p>
            <p className="text-xs text-muted-foreground">{points} pontos</p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-xs text-muted-foreground">Diferença</p>
          <p className="text-sm font-bold text-theme-primary">{gap}</p>
        </div>
      </div>
    </div>
  )
}

interface GaugeProps {
  label: string
  value: number
  max?: number
  unit?: string
  icon?: React.ReactNode
}

export function GaugeIndicator({ label, value, max = 100, unit = '%', icon }: GaugeProps) {
  const percentage = (value / max) * 100
  const isWarning = percentage > 80
  const isDanger = percentage > 95

  return (
    <div className="p-4 lg:p-6 rounded-lg border border-border bg-surface-3 hover:bg-surface-4 transition-all duration-200">
      <div className="flex items-start justify-between mb-4">
        <div>
          <p className="text-xs lg:text-sm text-muted-foreground mb-1">{label}</p>
          <div className="flex items-baseline gap-2">
            <p className="text-2xl lg:text-3xl font-bold text-foreground">{value}</p>
            <p className="text-xs text-muted-foreground">{unit}</p>
          </div>
        </div>
        {icon && (
          <div className={cn(
            'p-2 rounded-lg',
            isDanger ? 'bg-status-danger/20 text-status-danger' : isWarning ? 'bg-status-warning/20 text-status-warning' : 'bg-theme-primary/10 text-theme-primary'
          )}>
            {icon}
          </div>
        )}
      </div>

      <div className="h-2 rounded-full bg-surface-4 overflow-hidden">
        <div
          className={cn(
            'h-full rounded-full transition-all duration-500',
            isDanger ? 'bg-status-danger' : isWarning ? 'bg-status-warning' : 'bg-status-success'
          )}
          style={{ width: `${Math.min(percentage, 100)}%` }}
        />
      </div>
    </div>
  )
}

interface LiveStatusProps {
  status: 'online' | 'offline' | 'warning'
  title: string
  subtitle?: string
}

export function LiveStatus({ status, title, subtitle }: LiveStatusProps) {
  const statusConfig = {
    online: { color: 'bg-status-success', pulse: true, label: 'Conectado' },
    offline: { color: 'bg-status-danger', pulse: false, label: 'Desconectado' },
    warning: { color: 'bg-status-warning', pulse: true, label: 'Atenção' },
  }

  const config = statusConfig[status]

  return (
    <div className="p-4 lg:p-6 rounded-lg border border-border bg-surface-3 hover:bg-surface-4 transition-all">
      <div className="flex items-start gap-3">
        <div className="relative">
          <div className={cn('w-3 h-3 rounded-full', config.color, config.pulse && 'animate-pulse')} />
          <div className={cn('absolute inset-0 w-3 h-3 rounded-full', config.color, config.pulse && 'animate-pulse opacity-50')} />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold text-foreground truncate">{title}</p>
          {subtitle && <p className="text-xs text-muted-foreground mt-1">{subtitle}</p>}
          <p className="text-xs text-muted-foreground mt-2">{config.label}</p>
        </div>
      </div>
    </div>
  )
}

interface AlertCardProps {
  type: 'info' | 'warning' | 'danger' | 'success'
  title: string
  message: string
  action?: {
    label: string
    onClick: () => void
  }
}

export function AlertCard({ type, title, message, action }: AlertCardProps) {
  const typeConfig = {
    info: { bg: 'bg-status-info/10', border: 'border-status-info/30', text: 'text-status-info', icon: '📊' },
    warning: { bg: 'bg-status-warning/10', border: 'border-status-warning/30', text: 'text-status-warning', icon: '⚠️' },
    danger: { bg: 'bg-status-danger/10', border: 'border-status-danger/30', text: 'text-status-danger', icon: '🚨' },
    success: { bg: 'bg-status-success/10', border: 'border-status-success/30', text: 'text-status-success', icon: '✓' },
  }

  const config = typeConfig[type]

  return (
    <div className={cn('p-4 lg:p-6 rounded-lg border', config.bg, config.border)}>
      <div className="flex items-start gap-3">
        <span className="text-lg">{config.icon}</span>
        <div className="flex-1">
          <h4 className={cn('font-semibold text-sm mb-1', config.text)}>{title}</h4>
          <p className="text-xs text-muted-foreground mb-3">{message}</p>
          {action && (
            <button
              onClick={action.onClick}
              className={cn('text-xs font-medium px-3 py-1 rounded-md transition-colors', config.text, 'hover:opacity-80')}
            >
              {action.label}
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

interface PilotCardProps {
  name: string
  number: number
  abbr: string
  points: number
  position: number
  imgColor: string
}

export function PilotCard({ name, number, abbr, points, position, imgColor }: PilotCardProps) {
  return (
    <div className="p-4 lg:p-6 rounded-lg border border-border bg-surface-3 hover:bg-surface-4 transition-all duration-200">
      <div className="flex items-start justify-between mb-4">
        <div>
          <p className="text-xs text-muted-foreground mb-2">Piloto #{number}</p>
          <h4 className="text-lg lg:text-xl font-bold text-foreground">{name}</h4>
          <p className="text-xs text-muted-foreground mt-1">{abbr}</p>
        </div>
        <div
          className="w-10 h-10 lg:w-12 lg:h-12 rounded-lg flex items-center justify-center text-lg font-bold text-white"
          style={{ backgroundColor: imgColor }}
        >
          {abbr.substring(0, 1)}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 pt-4 border-t border-border/50">
        <div>
          <p className="text-xs text-muted-foreground">Posição</p>
          <p className="text-lg font-bold text-theme-primary">#{position}</p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground">Pontos</p>
          <p className="text-lg font-bold text-foreground">{points}</p>
        </div>
      </div>
    </div>
  )
}
