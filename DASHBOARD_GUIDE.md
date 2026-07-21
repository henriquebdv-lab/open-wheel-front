# Open Wheel Strategy - Centro de Comando Tático Futurista

## Visão Geral

Dashboard tático futurista para gerenciamento de equipes de Fórmula 1, com forte foco em cards premium, painéis operacionais, indicadores em tempo real e experiência otimizada para desktop e mobile.

## ✨ Características Principais

### 🎨 Sistema de Temas Dinâmicos
O dashboard inclui 5 temas customizáveis que podem ser alternados instantaneamente:

- **Padrão** - Azul clean (RGB: 59, 130, 246)
- **Crimson** - Vermelho vibrante para alertas (RGB: 220, 38, 38)
- **Velocity** - Ciano futurista (RGB: 14, 165, 233)
- **Sunset** - Laranja quente (RGB: 249, 115, 22)
- **Silver** - Cinza profissional (RGB: 209, 213, 219)
- **Emerald** - Verde success (RGB: 16, 185, 129)

Cada tema redefine dinamicamente as cores primárias mantendo a coerência visual.

### 📊 Componentes Premium

#### 1. **Cards de Estatísticas (StatCard)**
- Valores em destaque com setas de trending
- Ícones contextuais com fundo colorido
- Mudanças percentuais com indicadores positivos/negativos
- Efeito hover com brilho primário (highlight mode)

#### 2. **Card de Corrida (RaceCard)**
- Informações detalhadas da próxima corrida
- Grid de dados técnicos (distância, voltas, clima, temperatura)
- Countdown de largada em tempo real
- Fundo com gradiente e efeito glow

#### 3. **Indicadores de Performance (PerformanceIndicator)**
- Barras de progresso animadas
- Percentuais em código de cores (sucesso, aviso, perigo)
- Transições suaves de 300ms

#### 4. **Medidores Críticos (GaugeIndicator)**
- Indicadores com detecção de limites (warning > 80%, danger > 95%)
- Cores dinâmicas baseadas em thresholds
- Ícones contextuais com fundo colorido

#### 5. **Status em Tempo Real (LiveStatus)**
- Indicadores com animação pulse
- Estados: online, offline, warning
- Subtítulos informativos

#### 6. **Cards de Alerta (AlertCard)**
- 4 tipos: info, warning, danger, success
- Ícones emojis e texto customizável
- Botões de ação opcional
- Cores temáticas por tipo

#### 7. **Cards de Pilotos (PilotCard)**
- Avatar colorido com iniciais
- Número do piloto
- Posição e pontos no campeonato
- Layout compacto e elegante

#### 8. **Linhas de Classificação (RankingRow)**
- Podium highlighting (ouro, prata, bronze)
- Diferenças de pontos
- Efeitos hover interativos

### 🎯 Layout Responsivo

**Desktop (1920px+)**
- Menu lateral fixo expandido
- Grid 4 colunas para cards
- Layout 2 colunas para seções grandes
- Scroll horizontal para timeline

**Tablet (768px - 1024px)**
- Grid 2-3 colunas
- Menu lateral colapsável
- Menos espaçamento

**Mobile (< 768px)**
- Menu sandwich com drawer
- Grid 1-2 colunas
- Cards adaptáveis
- Scroll vertical otimizado

### 🎬 Animações & Transições

- **Duration**: 200-500ms para interações suaves
- **Hover Effects**: Mudança de background, scale de ícones
- **Pulse Animation**: Indicadores de status ao vivo
- **Glow Effects**: Efeito de brilho em cards destacados
- **Progress Bars**: Transições suaves em barras de progresso

## 📁 Estrutura de Arquivos

```
/components
├── cards.tsx              # Todos os componentes de card
├── sidebar.tsx            # Menu lateral com navegação
├── header.tsx             # Header com saudação e ícones
└── theme-provider.tsx     # Gerenciador de temas

/app
├── page.tsx              # Página principal (dashboard)
├── layout.tsx            # Layout raiz
└── globals.css           # Estilos globais e temas
```

## 🎨 Sistema de Temas (CSS)

Os temas são aplicados via classe `html` dinâmica:

```html
<!-- Tema ativo é controlado via JavaScript -->
<html class="theme-crimson">
  <!-- Cores mudam automaticamente -->
</html>
```

Cada tema define:
- `--theme-primary`: Cor principal
- `--theme-primary-light`: Variação clara
- `--theme-primary-dark`: Variação escura
- `--theme-secondary`: Cor secundária
- `--theme-accent`: Cor de destaque

## 🚀 Como Usar

### 1. Alterar Temas
Clique em um dos botões de tema no header:
- **Padrão** → Volta ao azul original
- **Crimson** → Tema vermelho
- **Velocity** → Tema ciano
- **Sunset** → Tema laranja
- **Silver** → Tema cinza
- **Emerald** → Tema verde

### 2. Navegação
Use o menu lateral para navegar entre seções:
- Centro de Comando (Dashboard)
- Telemetria
- Estratégia
- Equipe
- Desenvolvimento
- Configurações

### 3. Menu Mobile
Em mobile, clique no ícone hamburger (☰) para abrir o menu

### 4. Componentes Interativos
- Hover em cards para ver transições
- Clique em botões de alerta para executar ações
- Timeline de corridas é horizontalmente scrollável

## 📱 Responsividade Testada

✅ Desktop (1920x1080)
✅ Mobile Portrait (375x812)
✅ Tablets diversos

Todos os componentes se adaptam automaticamente com:
- Breakpoints Tailwind (sm, md, lg)
- Grid responsivo
- Typography escalável
- Espaçamento adaptativo

## 🎯 Indicadores de Dados

### Status em Tempo Real
- Simulador conectado
- Telemetria ativa
- Combustível crítico (28L)
- Pit crew pronto

### Alertas Operacionais
- ⚠️ Temperatura motor elevada (98°C)
- ℹ️ Estratégia otimizada disponível
- ✓ Pit stop perfeito (2.1s)
- 🚨 Desgaste crítico de pneus

### Medidores
- Consumo: 28L / 100L
- Desgaste: 68%
- Temperatura: 98°C / 120°C
- Carga DRS: 85%

### Classificação
1º - Max Verstappen (290 pts)
2º - Lewis Hamilton (278 pts)
3º - Henrique Bettega (265 pts)
4º - Charles Leclerc (252 pts)

## 🎨 Paleta de Cores

### Superfícies
- `--surface-1`: #0f1419 (Fundo)
- `--surface-2`: #1a1f27 (Cards)
- `--surface-3`: #252d38 (Hover)
- `--surface-4`: #303a47 (Deep)

### Status
- Success: #10b981 (Verde)
- Warning: #f59e0b (Amarelo)
- Danger: #ef4444 (Vermelho)
- Info: #3b82f6 (Azul)

## 💾 Persistência de Tema

O tema selecionado é armazenado em `localStorage` como `selectedTheme` e é restaurado no carregamento.

## 📊 Performance

- Transições otimizadas (<300ms)
- Animações GPU-accelerated
- Nenhuma re-renderização desnecessária
- Responsive design sem overhead

## 🔧 Customização

Para adicionar um novo tema, edite `globals.css`:

```css
/* Novo Tema */
html.theme-customizado {
  --theme-primary: #seu-color;
  --theme-primary-light: #variacao-clara;
  --theme-primary-dark: #variacao-escura;
  --theme-secondary: #cor-secundaria;
  --theme-accent: #cor-destaque;
  --accent: #seu-color;
  --primary: #seu-color;
}
```

E adicione o botão em `header.tsx`.

## 📚 Tecnologias Utilizadas

- **Next.js 16**: React framework com App Router
- **Tailwind CSS v4**: Utility-first CSS
- **TypeScript**: Type safety
- **Lucide React**: Icons (24x24)
- **Local Storage**: Persistência de tema

## 🎓 Aprendizados

Este dashboard demonstra:
- Sistema de temas dinâmicos em React
- Componentes reutilizáveis bem tipados
- Design responsivo mobile-first
- Animações CSS e Tailwind
- UX de centro de comando esportivo
- Hierarquia visual clara
- Feedback visual imediato

---

**Criado com v0** • Dashboard Tático Futurista • Open Wheel Strategy
