import {useState} from 'react'
import {fillTemplate} from '../utils/template'

export default function RecipientPreview({contacts,subject,body}) {
  const [index,setIndex] = useState(0)
  const person = contacts[index] || contacts[0]
  return <div className="min-w-0">
    <div className="flex items-center justify-between mb-3 gap-2">
      <button type="button" className="navbtn" disabled={!index} onClick={()=>setIndex(index-1)}>Previous</button>
      <label className="text-sm">Row <input aria-label="Preview row" type="number" min="1" max={contacts.length}
        className="border rounded p-1 w-16" value={index+1}
        onChange={e=>setIndex(Math.min(contacts.length-1,Math.max(0,Math.floor(Number(e.target.value))-1)))}/> / {contacts.length}</label>
      <button type="button" className="navbtn" disabled={index>=contacts.length-1} onClick={()=>setIndex(index+1)}>Next</button>
    </div>
    <article aria-live="polite" className="rounded-xl border bg-slate-50 p-4 text-sm break-words">
      <p className="text-slate-600 mb-2">To {person.email}</p>
      <strong>{fillTemplate(subject,person)}</strong>
      <p className="whitespace-pre-wrap border-t mt-3 pt-4">{fillTemplate(body,person)}</p>
    </article>
  </div>
}
