import type { Metadata } from 'next'
import { Providers } from './providers'

export const metadata: Metadata = {
  title: 'Pathfinder – Brand AI Gateway',
  description: 'Your enterprise AI assistant.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
        <link href="https://fonts.googleapis.com" rel="preconnect" />
        <link crossOrigin="anonymous" href="https://fonts.gstatic.com" rel="preconnect" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700;900&display=swap" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined" rel="stylesheet" />
        <style dangerouslySetInnerHTML={{__html: `
          :root {
            --dark-bg: #050A0F;
            --dark-surface: #0E1720;
            --dark-text: #E1E3E6;
            --dark-text-secondary: #9abcae;
            --light-bg: #ffffff;
            --light-surface: #f5f5f5;
            --light-text: #000000;
            --light-text-secondary: #666666;
            --primary: #004C97;
            --secondary: #6AE1FF;
          }

          .material-symbols-outlined {
            font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
          }

          .glow-shadow {
            box-shadow: 0 0 15px 0px rgba(69, 255, 180, 0.2);
          }

          .card-hover-glow:hover {
            box-shadow: 0 0 20px 0px rgba(106, 225, 255, 0.15);
            border-color: rgba(106, 225, 255, 0.5);
          }

          html.dark {
            --bg: var(--dark-bg);
            --surface: var(--dark-surface);
            --text: var(--dark-text);
            --text-secondary: var(--dark-text-secondary);
          }

          html:not(.dark) {
            --bg: var(--light-bg);
            --surface: var(--light-surface);
            --text: var(--light-text);
            --text-secondary: var(--light-text-secondary);
          }

          html:not(.dark) .border-\\[\\#1c2a38\\] {
            border-color: #e0e0e0 !important;
          }

          html:not(.dark) .bg-background-dark {
            background-color: var(--light-bg) !important;
          }

          html:not(.dark) .bg-surface-dark {
            background-color: var(--light-surface) !important;
          }

          html:not(.dark) .text-text-primary {
            color: var(--light-text) !important;
          }

          html:not(.dark) .text-text-secondary {
            color: var(--light-text-secondary) !important;
          }

          html:not(.dark) .text-white {
            color: var(--light-text) !important;
          }

          html:not(.dark) .bg-\\[\\#1c2a38\\] {
            background-color: #f0f0f0 !important;
          }

          html:not(.dark) .hover\\:bg-\\[\\#273a32\\]:hover {
            background-color: #e8e8e8 !important;
          }

          html:not(.dark) .hover\\:bg-surface-dark\\/50:hover {
            background-color: rgba(245, 245, 245, 0.5) !important;
          }

          html:not(.dark) body {
            background-color: var(--light-surface) !important;
            color: var(--light-text) !important;
          }
        `}} />
        <script dangerouslySetInnerHTML={{__html: `
          tailwind.config = {
            darkMode: "class",
            theme: {
              extend: {
                colors: {
                  "primary": "#004C97",
                  "secondary": "#6AE1FF",
                  "background-dark": "#050A0F",
                  "surface-dark": "#0E1720",
                  "text-primary": "#E1E3E6",
                  "text-secondary": "#9abcae"
                },
                fontFamily: {
                  "display": ["Inter", "sans-serif"]
                },
                borderRadius: {"DEFAULT": "0.75rem", "lg": "1rem", "xl": "1.5rem", "full": "9999px"}
              }
            }
          }
        `}} />
      </head>
      <body className="font-display bg-background-dark text-text-primary">
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
