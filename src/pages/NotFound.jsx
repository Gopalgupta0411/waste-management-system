import React from 'react'
import { Link } from 'react-router-dom'

export default function NotFound(){
  return (
    <div className="text-center mt-24">
      <h1 className="text-4xl font-bold text-primary">404</h1>
      <p className="mt-2">Page not found.</p>
      <Link to="/dashboard" className="mt-4 inline-block px-4 py-2 border rounded">Go to Dashboard</Link>
    </div>
  )
}
