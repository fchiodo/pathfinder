'use client'

import { useEffect, useState } from 'react'
import { Sidebar, SearchBar, UseCaseCard, Header } from '@/components'
import { useChat } from '@/hooks'
import { chatService } from '@/services'
import { DEFAULT_USE_CASES } from '@/utils/useCases'
import { UseCase } from '@/types'

export default function Home() {
  const { currentConversation } = useChat()
  const [useCases, setUseCases] = useState<UseCase[]>(DEFAULT_USE_CASES)

  useEffect(() => {
    const loadUseCases = async () => {
      try {
        const cases = await chatService.getUseCases()
        if (cases && cases.length > 0) {
          setUseCases(cases)
        }
      } catch (error) {
        console.error('Failed to load use cases:', error)
      }
    }

    loadUseCases()
  }, [])

  const handleUseCaseClick = (useCase: UseCase) => {
    console.log('Selected use case:', useCase)
  }

  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col">
      <div className="flex h-full min-h-screen grow">
        {/* Sidebar */}
        <Sidebar />

        {/* Main Content */}
        <main className="flex-1 flex flex-col bg-surface-dark">
          {/* Header */}
          <Header />

          {/* Content Area */}
          {!currentConversation ? (
            <div className="flex-1 flex flex-col items-center justify-center p-6 lg:p-10 overflow-y-auto">
              <div className="w-full max-w-4xl mx-auto flex flex-col gap-12">
                {/* Hero Section */}
                <div className="flex flex-col items-center text-center">
                  <h1 className="text-white tracking-tight text-[32px] font-bold leading-tight pb-3 pt-6">
                    Welcome to Pathfinder
                  </h1>
                  <p className="text-text-primary text-base font-normal leading-normal pb-8">
                    Your enterprise AI assistant.
                  </p>

                  {/* Search Bar */}
                  <div className="w-full max-w-2xl">
                    <SearchBar />
                  </div>
                </div>

                {/* Use Case Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {useCases.map((useCase) => (
                    <UseCaseCard
                      key={useCase.id}
                      useCase={useCase}
                      onClick={() => handleUseCaseClick(useCase)}
                    />
                  ))}
                </div>

                {/* Information Strips */}
                <div className="flex flex-col gap-8">
                  <div>
                    <h4 className="text-sm font-semibold text-white mb-4 text-center">
                      Connected Data Sources
                    </h4>
                    <div className="flex items-center justify-center gap-8 opacity-60">
                      <div className="text-xs text-text-secondary">Salesforce</div>
                      <div className="text-xs text-text-secondary">Shopify</div>
                      <div className="text-xs text-text-secondary">NielsenIQ</div>
                      <div className="text-xs text-text-secondary">Gartner</div>
                    </div>
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-white mb-4 text-center">
                      AI Models & Tools Used Behind the Scenes
                    </h4>
                    <div className="flex items-center justify-center gap-8 opacity-40">
                      <div className="text-xs text-text-secondary">OpenAI</div>
                      <div className="text-xs text-text-secondary">Anthropic</div>
                      <div className="text-xs text-text-secondary">Google AI</div>
                      <div className="text-xs text-text-secondary">Midjourney</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Footer */}
              <footer className="w-full text-center mt-auto pt-10">
                <p className="text-xs text-text-secondary">
                  © 2024 VF Corporation. All Rights Reserved. | Terms of Use | Privacy Policy
                </p>
              </footer>
            </div>
          ) : (
            /* Conversation View */
            <div className="flex-1 flex flex-col">
              <div className="flex-1 overflow-y-auto p-10">
                <h2 className="text-white text-2xl font-bold mb-6">{currentConversation.title}</h2>
                <div className="flex flex-col gap-4">
                  {currentConversation.messages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={`max-w-lg rounded-lg p-4 ${
                          message.role === 'user'
                            ? 'bg-primary text-background-dark'
                            : 'bg-surface-dark text-text-primary border border-[#1c2a38]'
                        }`}
                      >
                        {message.content}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Search Bar at Bottom */}
              <div className="border-t border-[#1c2a38] bg-surface-dark">
                <div className="max-w-4xl mx-auto">
                  <SearchBar />
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  )
}
