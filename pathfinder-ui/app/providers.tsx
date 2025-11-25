'use client'

import { ThemeProvider, ChatProvider, SidebarProvider } from '@/context'
import { ReactNode } from 'react'

export function Providers({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider>
      <ChatProvider>
        <SidebarProvider>{children}</SidebarProvider>
      </ChatProvider>
    </ThemeProvider>
  )
}
