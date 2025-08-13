
import React, { useState } from 'react'
import Home from './pages/Home.jsx'
import Offers from './pages/Offers.jsx'
import Referrals from './pages/Referrals.jsx'
import Levels from './pages/Levels.jsx'

export default function App(){
  const [tab, setTab] = useState('home')
  return (
    <div className="min-h-screen flex flex-col">
      <header className="p-4 flex items-center justify-between">
        <div className="text-2xl font-extrabold"><span className="text-white">APE</span> <span className="text-brand">TRAFF</span></div>
        <div className="badge">Balance: <b className="text-brand">$5.00</b></div>
      </header>

      <main className="flex-1 px-3 pb-24 max-w-4xl w-full mx-auto">
        {tab==='home' && <Home/>}
        {tab==='offers' && <Offers/>}
        {tab==='referrals' && <Referrals/>}
        {tab==='levels' && <Levels/>}
      </main>

      <nav className="fixed left-0 right-0 bottom-0 bg-black/50 backdrop-blur-md border-t border-zinc-800">
        <div className="max-w-4xl mx-auto grid grid-cols-4 py-2">
          <button className={"navbtn " + (tab==='home'?'active':'')} onClick={()=>setTab('home')}>
            <span>🏠</span><span className={tab==='home'?'text-brand':'text-zinc-400'}>Home</span>
          </button>
          <button className={"navbtn " + (tab==='offers'?'active':'')} onClick={()=>setTab('offers')}>
            <span>🎁</span><span className={tab==='offers'?'text-brand':'text-zinc-400'}>Offers</span>
          </button>
          <button className={"navbtn " + (tab==='referrals'?'active':'')} onClick={()=>setTab('referrals')}>
            <span>👥</span><span className={tab==='referrals'?'text-brand':'text-zinc-400'}>Referrals</span>
          </button>
          <button className={"navbtn " + (tab==='levels'?'active':'')} onClick={()=>setTab('levels')}>
            <span>🏆</span><span className={tab==='levels'?'text-brand':'text-zinc-400'}>Levels</span>
          </button>
        </div>
      </nav>
    </div>
  )
}
