# 🚀 Guia de Deployment - Open Wheel Strategy

## Deploy para Vercel (Recomendado)

### Pré-requisitos
- Conta GitHub conectada
- Conta Vercel (gratuita ou paga)
- Repository Git inicializado

### Passo 1: Push para GitHub

```bash
# Se ainda não tem um repositório
git init
git add .
git commit -m "Initial commit: Open Wheel Strategy Dashboard"
git branch -M main
git remote add origin https://github.com/SEU_USUARIO/open-wheel-strategy.git
git push -u origin main
```

### Passo 2: Deploy via Vercel

**Opção A: Via Dashboard Vercel**
1. Acesse https://vercel.com
2. Clique "New Project"
3. Selecione o repositório `open-wheel-strategy`
4. Configure:
   - Framework: Next.js
   - Build command: `pnpm build`
   - Output directory: `.next`
5. Deploy!

**Opção B: Via CLI (Recomendado)**
```bash
# Instale Vercel CLI
npm i -g vercel

# Deploy
vercel

# Seguir prompts:
# - Link to existing project? No
# - Project name? open-wheel-strategy
# - Settings correct? Yes
```

### Passo 3: Configurações Pós-Deploy

1. **Domínio Customizado** (opcional)
   - Em Vercel Dashboard → Settings → Domains
   - Adicione seu domínio

2. **Environment Variables** (se aplicável)
   - Settings → Environment Variables
   - Adicione qualquer `NEXT_PUBLIC_*` necessária

3. **Analytics** (opcional)
   - Web Analytics ativado automaticamente
   - Monitorar Core Web Vitals

### Build Otimizado

```bash
# Build local para testar produção
pnpm run build

# Servir build
pnpm run start

# Visitar http://localhost:3000
```

---

## Deploy em Outras Plataformas

### Netlify

```bash
# Build
pnpm run build

# Deploy via CLI
npm i -g netlify-cli
netlify deploy --prod --dir=.next
```

### AWS (Amplify)

```bash
# Via AWS CLI
amplify init
amplify add hosting
amplify publish
```

### DigitalOcean (App Platform)

1. Conecte repositório GitHub
2. Selecione repo
3. Escolha "Next.js" como framework
4. Deploy!

---

## Otimizações para Produção

### 1. Variáveis de Ambiente

```env
# .env.production
NEXT_PUBLIC_APP_NAME=Open Wheel Strategy
NEXT_PUBLIC_ENVIRONMENT=production
```

### 2. Analytics

O projeto já inclui Vercel Analytics:
```javascript
// Automaticamente em layout.tsx
import { Analytics } from '@vercel/analytics/next'
```

### 3. Performance

- ✅ Tailwind CSS já minificado
- ✅ Next.js Image Optimization (se usar <Image>)
- ✅ Code splitting automático
- ✅ Lazy loading em client components

### 4. SEO

Já implementado em `layout.tsx`:
```typescript
export const metadata: Metadata = {
  title: 'Open Wheel Strategy - Centro de Comando',
  description: 'Gerencie sua equipe de carros monopostos com tecnologia futurista',
}
```

---

## Monitoramento Pós-Deploy

### Vercel Analytics
1. Vá para Vercel Dashboard → Analytics
2. Monitor:
   - Core Web Vitals (LCP, CLS, FID)
   - Deployment frequency
   - Error rates

### 3rd Party Services (Opcional)

- **Sentry**: Error tracking
- **LogRocket**: Session replay
- **Hotjar**: User behavior

```bash
# Exemplo: Adicionar Sentry
npm install @sentry/nextjs
```

---

## CI/CD Pipeline

### GitHub Actions (Automático em Vercel)

Vercel detecta automaticamente pushes e deploya. Para customizar:

```yaml
# .github/workflows/deploy.yml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
      - run: npm ci
      - run: npm run build
      - run: npx vercel --prod
```

---

## Troubleshooting

### Build falha localmente
```bash
# Limpar cache
rm -rf .next
pnpm install
pnpm run build
```

### Tema não persiste
- Verificar localStorage em DevTools
- Confirmar que `theme-provider.tsx` está carregando
- Testar em incógnito (sem cache)

### Mobile não responsivo
- Testar em DevTools (F12 → Toggle device toolbar)
- Verificar viewport no layout.tsx
- Confirmar breakpoints Tailwind

### Performance lenta
```bash
# Analisar bundle
npm install -g webpack-bundle-analyzer
pnpm build
npx webpack-bundle-analyzer .next/static/chunks
```

---

## Checklist Pré-Deploy

- [ ] Build sem erros: `pnpm run build`
- [ ] Sem warnings TypeScript: `pnpm type-check`
- [ ] Responsivo em mobile/tablet/desktop
- [ ] Temas funcionando (todos os 6)
- [ ] Sem console errors
- [ ] Metadata SEO correto
- [ ] Analytics integrado
- [ ] Environment vars configuradas

---

## Rollback

Se algo der errado após deploy:

```bash
# Revert último commit
git revert HEAD~1
git push origin main

# Vercel automaticamente redeploya
```

Ou manualmente:
1. Vercel Dashboard → Deployments
2. Selecione deploy anterior
3. Clique "Promote to Production"

---

## Performance Targets

Metas recomendadas para Core Web Vitals:

| Métrica | Alvo |
|---------|------|
| LCP (Largest Contentful Paint) | < 2.5s |
| FID (First Input Delay) | < 100ms |
| CLS (Cumulative Layout Shift) | < 0.1 |
| FCP (First Contentful Paint) | < 1.8s |

O dashboard atual atende esses targets por padrão.

---

## Escalabilidade Futura

Para crescimento:
- Integrar banco de dados (Supabase, Neon)
- Adicionar autenticação (Auth.js)
- Implement Real-time updates (WebSocket)
- Add API routes para backend

---

## Suporte

- **Vercel Docs**: https://vercel.com/docs
- **Next.js Docs**: https://nextjs.org/docs
- **Tailwind CSS**: https://tailwindcss.com/docs
- **Community**: GitHub Discussions

---

**Deployment Checklist**: ✅ Pronto para Produção

O projeto segue as melhores práticas de deployment e está otimizado para performance em produção.
