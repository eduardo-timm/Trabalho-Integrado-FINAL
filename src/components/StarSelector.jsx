import React from 'react'
import { Star } from 'lucide-react'

export default function StarSelector({ valor, aoAlterar }) {
  const estrelas = [1, 2, 3, 4, 5]

  return (
    <div className="flex gap-1">
      {estrelas.map((n) => (
        <Star
          key={n}
          size={22}
          onClick={() => aoAlterar(n)}
          className={`cursor-pointer transition-colors ${
            n <= valor ? 'text-yellow-500 fill-yellow-400' : 'text-gray-400'
          }`}
        />
      ))}
    </div>
  )
}
