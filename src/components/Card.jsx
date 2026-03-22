import React from 'react'
export default function Card({title, children}) {
  return (
    <div className="bg-white shadow-sm rounded-2xl p-4">
      {title && <h3 className="text-md font-semibold mb-2">{title}</h3>}
      <div>{children}</div>
    </div>
  )
}
