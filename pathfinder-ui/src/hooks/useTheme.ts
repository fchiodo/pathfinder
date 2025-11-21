'use client'

import { useThemeContext } from '@/context'
import type { ThemeContextType } from '@/context/ThemeContext'

export function useTheme(): ThemeContextType {
  return useThemeContext()
}
