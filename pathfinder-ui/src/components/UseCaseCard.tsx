'use client'

import React, { useEffect, useState } from 'react'
import { UseCase } from '@/types'

interface UseCaseCardProps {
  useCase: UseCase
  onClick?: () => void
}

export function UseCaseCard({ useCase, onClick }: UseCaseCardProps) {
  const [isDark, setIsDark] = useState(true)

  useEffect(() => {
    const html = document.documentElement
    const initialIsDark = html.classList.contains('dark')
    setIsDark(initialIsDark)

    const observer = new MutationObserver(() => {
      setIsDark(document.documentElement.classList.contains('dark'))
    })

    observer.observe(html, { attributes: true, attributeFilter: ['class'] })
    return () => observer.disconnect()
  }, [])

  return (
    <div
      onClick={onClick}
      className={`flex flex-col gap-4 rounded-lg border p-5 transition-all card-hover-glow cursor-pointer h-full ${
        isDark
          ? 'border-[#1c2a38] bg-background-dark'
          : 'border-[#d0d0d0] bg-background-light hover:border-secondary'
      }`}
    >
      {/* Header with Icon and Title */}
      <div className="flex items-start gap-3">
        <span className="material-symbols-outlined text-primary text-3xl flex-shrink-0">{useCase.icon}</span>
        <h3 className={`text-base font-bold ${isDark ? 'text-white' : 'text-text-primary-light'}`}>{useCase.name}</h3>
      </div>

      {/* Description */}
      <p className={`text-sm leading-relaxed ${isDark ? 'text-text-secondary' : 'text-text-secondary-light'}`}>
        {useCase.description}
      </p>

      {/* Functions/Capabilities - Green badges */}
      {useCase.functions && useCase.functions.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {useCase.functions.map((func) => (
            <span
              key={func}
              className={`text-xs font-semibold px-2 py-1 rounded-DEFAULT ${
                isDark
                  ? 'bg-primary/20 text-primary'
                  : 'bg-green-100 text-green-700 border border-green-200'
              }`}
            >
              {func}
            </span>
          ))}
        </div>
      )}

      {/* Divider */}
      <div className={`h-px ${isDark ? 'bg-surface-dark' : 'bg-[#e0e0e0]'}`}></div>

      {/* Data Sources - Teal badges */}
      {useCase.dataSources && useCase.dataSources.length > 0 && (
        <div className="flex flex-col gap-2">
          <p className={`text-xs font-semibold ${isDark ? 'text-text-secondary' : 'text-text-secondary-light'}`}>
            Data Sources
          </p>
          <div className="flex flex-wrap gap-2">
            {useCase.dataSources.map((source) => (
              <span
                key={source}
                className={`text-xs font-semibold px-2 py-1 rounded-DEFAULT ${
                  isDark
                    ? 'bg-secondary/20 text-secondary'
                    : 'bg-blue-100 text-blue-700 border border-blue-200'
                }`}
              >
                {source}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Tools */}
      {useCase.tools && useCase.tools.length > 0 && (
        <div className="flex flex-col gap-2 mt-auto">
          <p className={`text-xs font-semibold ${isDark ? 'text-text-secondary' : 'text-text-secondary-light'}`}>
            Tools
          </p>
          <div className="flex flex-wrap gap-2">
            {useCase.tools.map((tool) => (
              <span
                key={tool}
                className={`text-xs font-semibold px-2 py-1 rounded-DEFAULT ${
                  isDark
                    ? 'bg-[#1c2a38] text-text-primary border border-surface-dark'
                    : 'bg-gray-100 text-gray-800 border border-gray-300'
                }`}
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
