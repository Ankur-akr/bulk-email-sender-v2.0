import Brand from '../components/Brand'
import {useEffect, useState} from 'react'
import Overview from '../components/Overview'
import RecipientPreview from '../components/RecipientPreview'

const contacts = ['Asha','Noah','Maya','Ravi','Ada'].map(name=>({name,email:name.toLowerCase()+'@example.com'}))
function sampleCampaigns() {
  return ['Winter newsletter','Workshop invitations','Campus updates','Alumni meetup','Product launch','Community digest'].map((name,i)=>{
    const day = new Date()
    day.setDate(day.getDate()-[0,1,3,4,6,12][i])
    return {name,created_at:day,stats:{sent:[940,620,1100,384,852,320][i],failed:[2,8,0,1,5,0][i]}}
  })
}

// No authentication, storage or network transport. Reloading resets the sample workspace.
export default function DemoPage() {
  const [rows,setRows] = useState(sampleCampaigns)
  const [subject,setSubject] = useState('Welcome to the workshop, {name}!')
  const [body,setBody] = useState('Hi {name},\n\nYour place is reserved. See you on Friday at 10 AM!\n\nThe events team')
  const [count,setCount] = useState(null)
  const busy = count !== null && count < contacts.length
  useEffect(()=>{
    if (!busy) return
    const timer = setTimeout(()=>{
      const next=count+1
      if (next===contacts.length) {
        const row = {name:subject,created_at:new Date(),stats:{sent:next,failed:0}}
        setRows(old=>[row,...old])
      }
      setCount(next)
    },450)
    return ()=>clearTimeout(timer)
  },[count,busy,subject])
  const sum = key=>rows.reduce((n,c)=>n+c.stats[key],0)
  return <main className="max-w-6xl mx-auto px-4 py-6 space-y-5">
    <header className="flex justify-between items-center border-b pb-5">
      <Brand /><a className="navbtn" href="/login">Exit demo →</a>
    </header>
    <div className="bg-indigo-50 text-indigo-900 rounded-xl px-4 py-3 text-sm">
      <b>Interactive demo</b> · Sample data only. No email leaves this browser. Reload to reset.
    </div>
    <div className="flex justify-between items-center gap-2">
      <h1 className="text-2xl font-bold tracking-tight">Overview</h1>
      <a className="action" href="#compose">Try a campaign ↓</a>
    </div>
    <Overview campaigns={rows} sent={sum('sent')} failed={sum('failed')} pending={0}/>
    <section className="sheet">
      <h2 className="font-semibold mb-2">Recent campaigns</h2>
      {rows.slice(0,4).map((c,i)=><div key={i} className="flex justify-between items-center gap-4 py-3 border-t text-sm">
        <span className="truncate">{c.name}</span>
        <span className="shrink-0 text-slate-600">{c.stats.sent} accepted · {c.stats.failed} failed</span>
      </div>)}
    </section>
    <section id="compose" className="sheet grid md:grid-cols-2 gap-6">
      <div className="space-y-4">
        <h2 className="font-semibold">Compose for five sample contacts</h2>
        <label className="block text-sm">Subject<input disabled={busy} value={subject} onChange={e=>setSubject(e.target.value)}
          className="mt-1 w-full border rounded-lg p-3"/></label>
        <label className="block text-sm">Message<textarea disabled={busy} value={body} rows={6} onChange={e=>setBody(e.target.value)}
          className="mt-1 w-full border rounded-lg p-3"/></label>
        <button disabled={busy||!subject.trim()||!body.trim()} className="action" onClick={()=>setCount(0)}>Simulate sending</button>
        <p role="status" className="text-sm text-indigo-800">{busy ? count+' of 5 processed' : count===5 ? 'Simulation complete. 5 accepted. Overview updated.' : 'Use {name} or {email} to personalize.'}</p>
      </div>
      <RecipientPreview contacts={contacts} subject={subject} body={body}/>
    </section>
  </main>
}
