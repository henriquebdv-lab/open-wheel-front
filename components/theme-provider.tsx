'use client'

import { createContext, useContext, useEffect, useState } from 'react'

type Theme = 'default' | 'crimson' | 'velocity' | 'sunset' | 'silver' | 'emerald'

interface ThemeContextType {
  theme: Theme
  setTheme: (theme: Theme) => void
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined)

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<Theme>('default')
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const saved = localStorage.getItem('open-wheel-theme') as Theme | null
    if (saved) {
      setThemeState(saved)
      applyTheme(saved)
    } else {
      applyTheme('default')
    }
  }, [])

  const setTheme = (newTheme: Theme) => {
    setThemeState(newTheme)
    localStorage.setItem('open-wheel-theme', newTheme)
    applyTheme(newTheme)
  }

  const applyTheme = (t: Theme) => {
    const html = document.documentElement
    html.classList.remove('theme-crimson', 'theme-velocity', 'theme-sunset', 'theme-silver', 'theme-emerald')
    if (t !== 'default') {
      html.classList.add(`theme-${t}`)
    }
  }

  if (!mounted) return <>{children}</>

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  const context = useContext(ThemeContext)
  if (context === undefined) {
    throw new Error('useTheme must be used within ThemeProvider')
  }
  return context
}
