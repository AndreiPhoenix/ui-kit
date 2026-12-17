// src/components/Button/Button.tsx
import React from 'react'

export interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  isLoading?: boolean
  children: React.ReactNode
  onClick?: () => void
}

export function Button({
  variant = 'primary',
  size = 'md',
  isLoading = false,
  children,
  onClick,
}: ButtonProps) {
  return (
    <button
      data-variant={variant}
      data-size={size}
      disabled={isLoading}
      onClick={onClick}
      style={{
        padding: size === 'sm' ? '4px 12px' : size === 'lg' ? '12px 24px' : '8px 16px',
        background: variant === 'primary' ? '#2563eb' : variant === 'secondary' ? '#e5e7eb' : 'transparent',
        color: variant === 'primary' ? '#fff' : '#111',
        border: variant === 'ghost' ? '1px solid #d1d5db' : 'none',
        borderRadius: 6,
        cursor: isLoading ? 'not-allowed' : 'pointer',
        opacity: isLoading ? 0.6 : 1,
      }}
    >
      {isLoading ? '加载中...' : children}
    </button>
  )
}