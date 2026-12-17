// src/components/Accordion/Accordion.tsx
import React, { useState } from 'react'

export interface AccordionItem {
  title: string
  content: React.ReactNode
}

export interface AccordionProps {
  items: AccordionItem[]
  defaultOpenIndex?: number
}

export function Accordion({ items, defaultOpenIndex = -1 }: AccordionProps) {
  const [openIndex, setOpenIndex] = useState(defaultOpenIndex)
  return (
    <div style={{ border: '1px solid #e5e7eb', borderRadius: 8, overflow: 'hidden' }}>
      {items.map((item, i) => (
        <div key={i} style={{ borderBottom: i < items.length - 1 ? '1px solid #e5e7eb' : 'none' }}>
          <button
            onClick={() => setOpenIndex(openIndex === i ? -1 : i)}
            style={{
              width: '100%', padding: '12px 16px', textAlign: 'left',
              background: openIndex === i ? '#f9fafb' : '#fff',
              border: 'none', cursor: 'pointer', fontWeight: 500,
            }}
          >
            {item.title} {openIndex === i ? '▲' : '▼'}
          </button>
          {openIndex === i && (
            <div style={{ padding: '12px 16px', background: '#fff' }}>{item.content}</div>
          )}
        </div>
      ))}
    </div>
  )
}