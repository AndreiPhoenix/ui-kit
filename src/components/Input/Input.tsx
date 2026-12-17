// src/components/Input/Input.tsx
import React from 'react'

export interface InputProps {
  label?: string
  placeholder?: string
  error?: string
  size?: 'sm' | 'md' | 'lg'
  value?: string
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void
}

export function Input({ label, placeholder, error, size = 'md', value, onChange }: InputProps) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
      {label && <label style={{ fontSize: 14, fontWeight: 500 }}>{label}</label>}
      <input
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        style={{
          padding: size === 'sm' ? '6px 10px' : size === 'lg' ? '12px 14px' : '8px 12px',
          border: `1px solid ${error ? '#ef4444' : '#d1d5db'}`,
          borderRadius: 6, fontSize: 14, outline: 'none',
        }}
      />
      {error && <span style={{ fontSize: 12, color: '#ef4444' }}>{error}</span>}
    </div>
  )
}