import { useState } from 'react'
import { metrics } from '../utils/metrics'

export default function Overview({sent, failed, pending, campaigns}) {
  const [days, setDays] = useState(7)
  const total = sent + failed + pending
  const {label} = metrics({sent, failed, total})
  const buckets = Array.from({length:days}, (_, i) => {
    const day = new Date()
    day.setDate(day.getDate() - days + 1 + i)
    return {day, count:0}
  })
  const byDay = new Map(buckets.map(b => [b.day.toDateString(), b]))
  for (const c of campaigns) {
    const bucket = byDay.get(new Date(c.created_at).toDateString())
    if (bucket) bucket.count += c.stats.sent
  }
  const max = Math.max(1, ...buckets.map(b => b.count))
  const date = day => day.toLocaleDateString(undefined,{month:'short',day:'numeric'})
  const breakdown = [['Accepted',sent,'#4f46e5'],['Failed',failed,'#e11d48'],['Pending',pending,'#cbd5e1']]
  const end = n => total ? 100*n/total : 0
  return <>
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
      {[['Accepted by SES',sent],['Failed',failed],['Pending',pending],['Acceptance rate',label]].map(([name,value],i) =>
        <div className="sheet" key={name}>
          <p className="text-sm text-slate-600">{name}</p>
          <p className={'mt-2 text-xl sm:text-2xl font-semibold tracking-tight '+(i===0?'text-indigo-700':'')}>{value.toLocaleString()}</p>
        </div>)}
    </div>
    <div className="grid xl:grid-cols-[1.65fr_1fr] gap-4">
      <section className="sheet">
        <div className="flex justify-between gap-2 items-start">
          <h2 className="font-semibold">Accepted emails</h2>
          <select className="border rounded-lg p-1 text-sm" aria-label="Chart period" value={days} onChange={e=>setDays(Number(e.target.value))}>
            {[7,30,90].map(d=><option value={d} key={d}>{d} days</option>)}
          </select>
        </div>
        <p className="text-xs text-slate-500">By campaign creation date</p>
        <div className="bars">
          {buckets.map(({day,count})=><div key={day.getTime()} title={date(day)+' · '+count}
            className="flex-1 bg-indigo-500 rounded-t-sm hover:bg-indigo-700"
            style={{height:count?Math.max(2,count/max*100)+'%':'0%'}}>
            <span className="sr-only">{date(day)} {count} accepted</span>
          </div>)}
        </div>
        <div className="flex justify-between text-xs text-slate-500 mt-2">
          <span>{date(buckets[0].day)}</span><span>{buckets.reduce((s,b)=>s+b.count,0).toLocaleString()} accepted</span><span>Today</span>
        </div>
      </section>
      <section className="sheet">
        <h2 className="font-semibold">All campaigns</h2>
        <div className="flex items-center justify-around gap-3 mt-5 flex-wrap">
          <div className="rounded-full p-3" style={{background:'conic-gradient(#4f46e5 '+end(sent)+'%,#e11d48 0 '+end(sent+failed)+'%,#cbd5e1 0)'}}>
            <div className="rounded-full bg-white h-24 min-w-24 px-2 flex flex-col items-center justify-center">
              <strong>{total.toLocaleString()}</strong><span className="text-xs text-slate-500">Emails</span>
            </div>
          </div>
          <div className="space-y-3 text-sm">{breakdown.map(([name,n,color])=>
            <div className="flex gap-2 items-center" key={name}><span className="w-2 h-2 rounded-full" style={{background:color}}/>{name}<b className="ml-auto pl-2">{n.toLocaleString()}</b></div>)}</div>
        </div>
      </section>
    </div>
    <p className="text-xs text-slate-600">Acceptance rate excludes pending emails. SES acceptance does not confirm inbox delivery.</p>
  </>
}
