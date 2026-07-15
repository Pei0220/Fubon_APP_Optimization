"use client"

import { useState } from "react"
import { HelpCircle, MessageSquare, X } from "lucide-react"
import { FAQAccordion } from "./faq-accordion"
import { FeedbackModal } from "./feedback-modal"

export function FloatingHelpButton() {
  const [isOpen, setIsOpen] = useState(false)
  const [showFAQ, setShowFAQ] = useState(false)
  const [showFeedback, setShowFeedback] = useState(false)

  const handleFeedbackOpen = () => {
    setShowFeedback(true)
    setIsOpen(false)
  }

  const handleFAQOpen = () => {
    setShowFAQ(true)
    setIsOpen(false)
  }

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 left-6 z-40 inline-flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-lg transition-all hover:shadow-xl hover:scale-110 hover:-translate-y-1"
        aria-label="打開幫助選單"
      >
        {isOpen ? (
          <X className="h-6 w-6" />
        ) : (
          <HelpCircle className="h-6 w-6" />
        )}
      </button>

      {/* Popover Menu */}
      {isOpen && (
        <div className="fixed bottom-20 left-6 z-40 w-80 rounded-lg bg-card shadow-xl border border-border overflow-hidden animate-in fade-in slide-in-from-bottom-2">
          {/* Header */}
          <div className="border-b border-border bg-gradient-to-r from-blue-50 to-cyan-50 px-4 py-3">
            <h3 className="font-semibold text-foreground text-sm">有什麼我可以協助的？</h3>
          </div>

          {/* Menu Items */}
          <div className="divide-y divide-border">
            {/* FAQ Item */}
            <button
              onClick={handleFAQOpen}
              className="w-full px-4 py-3 text-left transition-colors hover:bg-muted flex items-center gap-3 group"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-md bg-blue-100 group-hover:bg-blue-200 transition-colors">
                <HelpCircle className="h-4 w-4 text-blue-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">常見問題</p>
                <p className="text-xs text-muted-foreground">查看常見問題解答</p>
              </div>
            </button>

            {/* Feedback Item */}
            <button
              onClick={handleFeedbackOpen}
              className="w-full px-4 py-3 text-left transition-colors hover:bg-muted flex items-center gap-3 group"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-md bg-cyan-100 group-hover:bg-cyan-200 transition-colors">
                <MessageSquare className="h-4 w-4 text-cyan-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">檢舉信箱</p>
                <p className="text-xs text-muted-foreground">提交意見反饋</p>
              </div>
            </button>
          </div>

          {/* Footer Info */}
          <div className="bg-muted/30 px-4 py-2 text-xs text-muted-foreground">
            <p>我們會在工作日內回覆您的反饋</p>
          </div>
        </div>
      )}

      {/* FAQ Modal */}
      {showFAQ && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* 背景 */}
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => setShowFAQ(false)}
            aria-hidden="true"
          />

          {/* FAQ Modal */}
          <div className="relative z-10 w-full max-w-2xl rounded-lg bg-card shadow-xl">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-border px-6 py-4">
              <h2 className="text-lg font-semibold text-foreground">常見問題</h2>
              <button
                onClick={() => setShowFAQ(false)}
                className="rounded-md p-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                aria-label="關閉"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Body */}
            <div className="max-h-96 overflow-y-auto px-6 py-4">
              <FAQAccordion onClose={() => setShowFAQ(false)} />
            </div>
          </div>
        </div>
      )}

      {/* Feedback Modal */}
      <FeedbackModal isOpen={showFeedback} onClose={() => setShowFeedback(false)} />
    </>
  )
}
