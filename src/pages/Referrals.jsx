
import React, { useState } from 'react'

export default function Referrals(){
  const [invite, setInvite] = useState('')
  const myCode = "APE-XYZ123"

  const copy = async () => {
    await navigator.clipboard.writeText(myCode)
    alert('Скопировано: ' + myCode)
  }
  const onSubmit = (e) => {
    e.preventDefault()
    if(!invite.trim()) return alert('Введите код')
    alert('Отправил: ' + invite)
  }

  return (
    <div className="space-y-3">
      <h1 className="text-2xl font-bold">Referrals</h1>
      <div className="card space-y-3">
        <p className="text-zinc-300">Получай до <b className="text-white">10%</b> дохода со своих реффералов.</p>

        <div className="font-semibold">Твой реферальный код</div>
        <div className="flex gap-3 flex-col sm:flex-row">
          <input className="input flex-1" value={myCode} readOnly />
          <button onClick={copy} className="h-14 px-4 rounded-xl bg-black/60 border border-zinc-800">📋</button>
        </div>

        <div className="font-semibold">Введи код пригласившего</div>
        <form onSubmit={onSubmit} className="flex gap-3 flex-col sm:flex-row">
          <input className="input flex-1" placeholder="Например: APE-ABCD12" value={invite} onChange={e=>setInvite(e.target.value)} />
          <button type="submit" className="btn-brand w-full sm:w-auto">Подтвердить</button>
        </form>
      </div>
    </div>
  )
}
