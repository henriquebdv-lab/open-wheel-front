'use client'

import dynamic from 'next/dynamic'
import { StatCard, RaceCard, PerformanceIndicator, RankingRow } from '@/components/cards'
import { BarChart3, Zap, Users, Gauge, TrendingUp, Calendar } from 'lucide-react'

const Sidebar = dynamic(() => import('@/components/sidebar').then(mod => ({ default: mod.Sidebar })), { ssr: false })
const Header = dynamic(() => import('@/components/header').then(mod => ({ default: mod.Header })), { ssr: false })

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-background flex">
      <Sidebar />

      <div className="flex-1 flex flex-col">
        <Header />

        {/* Main Content */}
        <main className="flex-1 overflow-auto">
          <div className="p-4 lg:p-8 max-w-7xl mx-auto space-y-8">
            {/* Seção de Ações Rápidas */}
            <section className="space-y-4">
              <div>
                <h2 className="text-sm lg:text-base text-muted-foreground mb-1">Temporada 2024</h2>
                <p className="text-2xl lg:text-3xl font-bold text-foreground mb-4">
                  Rodada 8 de 24
                </p>
              </div>

              {/* Quick Actions */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                {[
                  { icon: <BarChart3 size={18} />, label: 'Relatório de Engenharia' },
                  { icon: <Zap size={18} />, label: 'Iniciar Briefing' },
                  { icon: <Gauge size={18} />, label: 'Estratégia da Corrida' },
                  { icon: <TrendingUp size={18} />, label: 'Desenvolvimento' },
                ].map((action, i) => (
                  <button
                    key={i}
                    className="p-3 lg:p-4 rounded-lg border border-border bg-surface-3 hover:bg-surface-4 hover:border-theme-primary/50 transition-all duration-200 group"
                  >
                    <div className="text-theme-primary mb-2 group-hover:scale-110 transition-transform">
                      {action.icon}
                    </div>
                    <p className="text-xs lg:text-sm font-semibold text-foreground text-left">
                      {action.label}
                    </p>
                  </button>
                ))}
              </div>
            </section>

            {/* Card da Próxima Corrida */}
            <section>
              <RaceCard
                raceName="Grand Prix de Mônaco"
                circuit="Circuit de Monaco"
                country="Mônaco"
                distance="3.337 km"
                laps={78}
                weather="Parcialmente Nublado"
                temperature={22}
                countdownDays={12}
                countdownHours={14}
              />
            </section>

            {/* Estatísticas da Equipe */}
            <section>
              <h3 className="text-lg lg:text-xl font-bold text-foreground mb-4">Estatísticas da Equipe</h3>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <StatCard
                  label="Orçamento Disponível"
                  value="$4.2M"
                  change={{ value: 8.5, isPositive: true }}
                  icon={<TrendingUp size={20} />}
                />
                <StatCard
                  label="Posição no Campeonato"
                  value="3º lugar"
                  change={{ value: 2, isPositive: false }}
                  icon={<BarChart3 size={20} />}
                  highlight
                />
                <StatCard
                  label="Desenvolvimento do Carro"
                  value="87%"
                  change={{ value: 12, isPositive: true }}
                  icon={<Gauge size={20} />}
                />
                <StatCard
                  label="Eficiência dos Boxes"
                  value="94%"
                  change={{ value: 3.2, isPositive: true }}
                  icon={<Zap size={20} />}
                />
              </div>
            </section>

            {/* Performance Indicadores */}
            <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div>
                <h3 className="text-lg font-bold text-foreground mb-6">Performance do Motor</h3>
                <div className="space-y-4">
                  <PerformanceIndicator label="Potência" percentage={92} color="success" />
                  <PerformanceIndicator label="Confiabilidade" percentage={88} color="success" />
                  <PerformanceIndicator label="Eficiência de Combustível" percentage={85} color="info" />
                  <PerformanceIndicator label="Refrigeração" percentage={79} color="warning" />
                </div>
              </div>

              <div>
                <h3 className="text-lg font-bold text-foreground mb-6">Diagnóstico Técnico</h3>
                <div className="space-y-4">
                  <PerformanceIndicator label="Suspensão" percentage={91} color="success" />
                  <PerformanceIndicator label="Pneus" percentage={86} color="success" />
                  <PerformanceIndicator label="Sistemas Eletrônicos" percentage={95} color="success" />
                  <PerformanceIndicator label="Aerodinâmica" percentage={82} color="warning" />
                </div>
              </div>
            </section>

            {/* Classificação */}
            <section>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-foreground">Classificação Campeonato</h3>
                <button className="text-xs text-theme-primary hover:text-theme-primary-light transition-colors">
                  Ver completo →
                </button>
              </div>
              <div className="space-y-2">
                {[
                  { position: 1, team: 'Red Bull Racing', points: 285, gap: '-' },
                  { position: 2, team: 'Mercedes AMG', points: 278, gap: '-7' },
                  { position: 3, team: 'Henrique Team (Você)', points: 265, gap: '-20' },
                  { position: 4, team: 'Ferrari Scuderia', points: 252, gap: '-33' },
                  { position: 5, team: 'McLaren Racing', points: 240, gap: '-45' },
                ].map((entry) => (
                  <RankingRow
                    key={entry.position}
                    position={entry.position}
                    team={entry.team}
                    points={entry.points}
                    gap={entry.gap}
                    isPodium={entry.position <= 3}
                  />
                ))}
              </div>
            </section>

            {/* Timeline de Temporada */}
            <section>
              <h3 className="text-lg font-bold text-foreground mb-4">Timeline da Temporada</h3>
              <div className="flex overflow-x-auto gap-3 pb-4 lg:pb-0">
                {[
                  { number: 1, name: 'Bahrein', status: 'completed' },
                  { number: 2, name: 'Arábia', status: 'completed' },
                  { number: 3, name: 'Austrália', status: 'completed' },
                  { number: 4, name: 'Japão', status: 'completed' },
                  { number: 5, name: 'China', status: 'completed' },
                  { number: 6, name: 'Miami', status: 'completed' },
                  { number: 7, name: 'Emília', status: 'completed' },
                  { number: 8, name: 'Mônaco', status: 'current' },
                  { number: 9, name: 'Canadá', status: 'upcoming' },
                  { number: 10, name: 'Espanha', status: 'upcoming' },
                ].map((race) => (
                  <div
                    key={race.number}
                    className={`flex-shrink-0 w-16 h-20 rounded-lg border-2 flex flex-col items-center justify-center transition-all duration-200 ${
                      race.status === 'current'
                        ? 'bg-gradient-to-br from-theme-primary to-theme-primary-dark border-theme-primary glow-primary'
                        : race.status === 'completed'
                          ? 'bg-surface-3 border-border'
                          : 'bg-surface-2 border-border hover:border-theme-primary/50'
                    }`}
                  >
                    <p className="text-xs font-bold text-muted-foreground">R{race.number}</p>
                    <p className="text-xs font-semibold text-foreground text-center leading-tight mt-1">
                      {race.name}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Minha Equipe - Fornecedores */}
            <section className="pb-8">
              <h3 className="text-lg font-bold text-foreground mb-4">Componentes da Equipe</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {[
                  { name: 'Motor', supplier: 'Ferrari Engines', cost: '$850K/ano', efficiency: 92 },
                  { name: 'Combustível', supplier: 'Shell Fuel', cost: '$200K/ano', efficiency: 85 },
                  { name: 'Pneus', supplier: 'Pirelli', cost: '$450K/ano', efficiency: 88 },
                  { name: 'Chassi', supplier: 'Dallara', cost: '$1.2M/ano', efficiency: 95 },
                  { name: 'Câmbio', supplier: 'Graziano', cost: '$380K/ano', efficiency: 91 },
                  { name: 'Suspensão', supplier: 'Williams', cost: '$320K/ano', efficiency: 89 },
                ].map((component, i) => (
                  <div
                    key={i}
                    className="p-4 rounded-lg border border-border bg-surface-3 hover:bg-surface-4 transition-all duration-200"
                  >
                    <h4 className="text-sm font-bold text-foreground mb-2">{component.name}</h4>
                    <p className="text-xs text-muted-foreground mb-3">{component.supplier}</p>
                    <div className="space-y-2">
                      <div className="flex justify-between text-xs">
                        <span className="text-muted-foreground">Custo anual:</span>
                        <span className="text-foreground font-semibold">{component.cost}</span>
                      </div>
                      <div>
                        <div className="flex justify-between items-center mb-1">
                          <span className="text-xs text-muted-foreground">Eficiência</span>
                          <span className="text-xs font-bold text-theme-primary">{component.efficiency}%</span>
                        </div>
                        <div className="h-1.5 rounded-full bg-surface-4 overflow-hidden">
                          <div
                            className="h-full bg-theme-primary rounded-full transition-all"
                            style={{ width: `${component.efficiency}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </main>
      </div>
    </div>
  )
}
