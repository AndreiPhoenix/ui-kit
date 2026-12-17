// src/components/Card/Card.tsx
import { Button } from '../Button'

export interface CardProps {
  image: string
  title: string
  price: string
  onAction?: () => void
}

export function Card({ image, title, price, onAction }: CardProps) {
  return (
    <div style={{ border: '1px solid #e5e7eb', borderRadius: 12, overflow: 'hidden', width: 260 }}>
      <img src={image} alt={title} style={{ width: '100%', height: 160, objectFit: 'cover' }} />
      <div style={{ padding: 16 }}>
        <h3 style={{ margin: '0 0 8px', fontSize: 16 }}>{title}</h3>
        <p style={{ margin: '0 0 12px', fontWeight: 700, color: '#2563eb' }}>{price}</p>
        <Button variant="primary" size="sm" onClick={onAction}>加入购物车</Button>
      </div>
    </div>
  )
}