'use client'

import React from 'react'
import { UseCase } from '@/types'

interface UseCaseCardProps {
  useCase: UseCase
  onClick?: () => void
}

const iconMap: { [key: string]: string } = {
  'Market Trend Analysis': 'insights',
  'Creative Copywriting': 'edit',
  'Data Synthesis': 'summarize',
  'Code Generation': 'code',
  'Marketing Strategy': 'campaign',
  'Image Ideation': 'image',
}

export function UseCaseCard({ useCase, onClick }: UseCaseCardProps) {
  const icon = iconMap[useCase.name] || 'lightbulb'

  return (
    <div
      onClick={onClick}
      className="flex flex-col gap-3 rounded-lg border border-[#1c2a38] bg-background-dark p-5 transition-all card-hover-glow cursor-pointer"
    >
      <span className="material-symbols-outlined text-primary text-3xl">{icon}</span>
      <h3 className="text-base font-bold text-white">{useCase.name}</h3>
      <p className="text-sm text-text-secondary leading-relaxed">{useCase.description}</p>
    </div>
  )
}
