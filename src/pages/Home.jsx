
import React from 'react'
export default function Home(){
  return (
    <div className="space-y-3">
      <h1 className="text-2xl font-bold">Live Analytics</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="card"><div className="text-zinc-400">Clicks</div><div className="text-3xl font-bold text-brand">0</div></div>
        <div className="card"><div className="text-zinc-400">Conversions</div><div className="text-3xl font-bold">0</div></div>
        <div className="card"><div className="text-zinc-400">Conv. Rate</div><div className="text-3xl font-bold">0%</div></div>
        <div className="card"><div className="text-zinc-400">Earnings</div><div className="text-3xl font-bold">$0.00</div></div>
      </div>
      <div className="card"><div className="opacity-70">График тут (placeholder)</div></div>
    </div>
  )
}
