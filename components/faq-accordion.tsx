"use client"

import { useState } from "react"
import { ChevronDown } from "lucide-react"

interface FAQItem {
  id: string
  question: string
  answer: string
}

const faqItems: FAQItem[] = [
  {
    id: "faq-1",
    question: "貴公司提供哪些保險商品？",
    answer: "富邦科技保險代理提供多樣化的保險商品，包括汽機車險、醫療保障、癌症保險等。我們與多家保險公司合作，為您客製化保險組合。",
  },
  {
    id: "faq-2",
    question: "如何查詢保代服務人員？",
    answer: "您可以在首頁的查詢表單中輸入姓名、編號，完成驗證碼後點擊搜尋按鈕，系統將為您列出相應的服務人員資訊。",
  },
  {
    id: "faq-3",
    question: "提出索賠需要準備哪些文件？",
    answer: "索賠文件通常需要包括保單、身分證明、相關的事故或就醫證明。具體所需文件因保險類型而異，建議與服務人員聯繫詳詢。",
  },
  {
    id: "faq-4",
    question: "保費計算如何收費？",
    answer: "保費根據保險商品、年齡、保障額度及個人風險狀況而定。我們的服務人員會根據您的需求提供個別報價。",
  },
  {
    id: "faq-5",
    question: "如何聯繫客服或投訴？",
    answer: "您可以撥打客服電話、寄送郵件至客服信箱，或在本網站使用檢舉信箱功能。我們會在工作日內回覆您的反饋。",
  },
]

interface FAQAccordionProps {
  onClose?: () => void
}

export function FAQAccordion({ onClose }: FAQAccordionProps) {
  const [expanded, setExpanded] = useState<string | null>(null)

  const toggleExpand = (id: string) => {
    setExpanded(expanded === id ? null : id)
  }

  return (
    <div className="w-full space-y-3">
      {faqItems.map((item) => (
        <div
          key={item.id}
          className="overflow-hidden rounded-lg border border-border bg-card transition-all"
        >
          <button
            onClick={() => toggleExpand(item.id)}
            className="w-full px-4 py-3 text-left font-medium text-foreground transition-colors hover:bg-muted flex items-center justify-between"
          >
            <span className="text-sm">{item.question}</span>
            <ChevronDown
              className={`h-4 w-4 flex-shrink-0 transition-transform ${
                expanded === item.id ? "rotate-180" : ""
              }`}
            />
          </button>

          {expanded === item.id && (
            <div className="border-t border-border bg-muted/30 px-4 py-3">
              <p className="text-sm leading-relaxed text-muted-foreground">
                {item.answer}
              </p>
            </div>
          )}
        </div>
      ))}
    </div>
  )
}
