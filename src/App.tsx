import { useState } from 'react'
import type { FormEvent } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Link, Route, Switch } from 'wouter'
import './App.css'
import './forms.css'

type Evidence = { id: number; title: string; owner: string; status: 'Draft' | 'Review' | 'Approved'; priority: 'Low' | 'Medium' | 'High' }
const api = '/api/items'

async function readEvidence(): Promise<Evidence[]> {
  const response = await fetch(api)
  if (!response.ok) throw new Error('The evidence service is unavailable.')
  return response.json()
}

async function createEvidence(item: Omit<Evidence, 'id'>): Promise<Evidence> {
  const response = await fetch(api, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(item) })
  if (!response.ok) throw new Error('The evidence could not be saved.')
  return response.json()
}

async function advanceEvidence(item: Evidence): Promise<Evidence> {
  const status = item.status === 'Draft' ? 'Review' : 'Approved'
  const response = await fetch(`${api}/${item.id}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...item, status }) })
  if (!response.ok) throw new Error('The aviation fuel case could not be updated.')
  return response.json()
}

function Register() {
  const cache = useQueryClient()
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const { data = [], isPending, error } = useQuery({ queryKey: ['evidence'], queryFn: readEvidence })
  const save = useMutation({ mutationFn: createEvidence, onSuccess: () => { cache.invalidateQueries({ queryKey: ['evidence'] }); setOpen(false) } })
  const advance = useMutation({ mutationFn: advanceEvidence, onSuccess: () => cache.invalidateQueries({ queryKey: ['evidence'] }) })
  const visible = data.filter((item) => `${item.title} ${item.owner} ${item.status}`.toLowerCase().includes(query.toLowerCase())).sort((a, b) => a.title.localeCompare(b.title))
  const approved = data.filter((item) => item.status === 'Approved').length
  const high = data.filter((item) => item.priority === 'High').length

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const values = new FormData(event.currentTarget)
    save.mutate({ title: String(values.get('title')), owner: String(values.get('owner')), status: 'Draft', priority: String(values.get('priority')) as Evidence['priority'] })
  }

  return <main>
    <header className="hero"><div><span className="eyebrow">Coordinate sustainable aviation fuel reviews across Europe</span><h1>Sustainable Aviation Fuel Office</h1><p>Bring fuel suppliers, airport teams and blend decisions into one clear workspace.</p></div><button className="primary" onClick={() => setOpen(!open)}>{open ? 'Close form' : 'Add fuel compliance case'}</button></header>
    <section className="metrics" aria-label="aviation fuel case summary"><article><span>Cases tracked</span><strong>{isPending ? '…' : data.length}</strong><small>Shared review view</small></article><article><span>Approved</span><strong>{approved}</strong><small>Review completed</small></article><article><span>High priority</span><strong>{high}</strong><small>Needs urgent attention</small></article></section>
    {open && <form className="panel form" onSubmit={submit}><h2>Add a fuel compliance case</h2><label>Airport or fuel delivery<input required name="title" placeholder="Example: Brussels airport SAF delivery review" /></label><label>Responsible fuel team<input required name="owner" placeholder="Example: Aviation Fuel Team" /></label><label>Priority<select name="priority"><option>High</option><option>Medium</option><option>Low</option></select></label><button className="primary" disabled={save.isPending}>{save.isPending ? 'Saving…' : 'Save fuel compliance case'}</button>{save.error && <p role="alert">{save.error.message}</p>}</form>}
    <section className="panel"><div className="panel-title"><h2>SAF review pipeline</h2><span>{error ? 'Connection problem' : 'Live API data'}</span></div><label className="search">Find a fuel compliance case<input aria-label="Find a fuel compliance case" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search by product, team or status" /></label>{error && <p role="alert">{error.message}</p>}{!isPending && !error && visible.length === 0 && <p>No fuel compliance cases match this view.</p>}{visible.map((item) => <div className="row" key={item.id}><span className={`dot ${item.status === 'Approved' ? '' : 'degraded'}`} /><div><b>{item.title}</b><small>{item.owner} · {item.status}</small></div><strong>{item.priority}</strong>{item.status !== 'Approved' && <button className="secondary" disabled={advance.isPending} onClick={() => advance.mutate(item)}>Move to {item.status === 'Draft' ? 'review' : 'approved'}</button>}</div>)}</section>
  </main>
}

function About() { return <main><header className="hero"><div><span className="eyebrow">Why it matters</span><h1>Aviation teams can coordinate reliable fuel evidence</h1></div></header><section className="panel prose"><h2>A clear path from fuel delivery to verified blend</h2><p>Teams can see who owns each fuel delivery, which evidence was checked and what still needs attention.</p></section></main> }

export default function App() { return <div className="shell"><nav><b>SkyFuelEU<span>/SAF operations</span></b><div><Link href="/">Fuel cases</Link><Link href="/about">About</Link></div></nav><Switch><Route path="/" component={Register} /><Route path="/about" component={About} /></Switch></div> }
