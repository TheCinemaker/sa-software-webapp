'use client'

import { useEffect, useRef, useState, type FormEvent } from 'react'
import { money } from '@/lib/crm/quote'
import { PROJECT_STATUSES, type Currency, type Project } from '@/lib/crm/types'
import { confirmDiscard, Field, Panel, Select, useAdmin, useUnsaved } from './ui'

const today = () => new Date().toISOString().slice(0, 10)

function ProjectForm({ project, contactId, close, onDirty }: { project?: Project; contactId?: string; close: () => void; onDirty: () => void }) {
  const { db, store, run } = useAdmin()
  const [dirty, setDirty] = useState(false)
  useUnsaved(dirty)
  const form = useRef<HTMLFormElement>(null)
  // a kártyáról megnyitott űrlap legyen látható
  // a kapcsos zárójel kell: az újabb böngészőkben a scrollIntoView visszaad valamit, amit a React takarítónak nézne
  useEffect(() => { form.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' }) }, [])

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const f = Object.fromEntries(new FormData(event.currentTarget)) as Record<string, string>
    const status = f.status
    const row = {
      title: f.title, contact_id: f.contact_id || null, status, currency: f.currency as Currency,
      value: f.value ? Number(f.value) : null, start_date: f.start_date || null, due_date: f.due_date || null,
      done_date: f.done_date || (status === 'kész' ? today() : null), notes: f.notes || null,
      website_url: f.website_url || null, order_details: f.order_details || null,
    }
    if (await run(() => (project ? store.update('projects', project.id, row) : store.insert('projects', row)))) close()
  }

  return (
    <form ref={form} className="a-form" onSubmit={submit} onChange={() => { setDirty(true); onDirty() }}>
      <Field label="Projekt neve" wide><input name="title" required defaultValue={project?.title} /></Field>
      <Field label="Ügyfél">
        <select name="contact_id" defaultValue={project?.contact_id ?? contactId ?? ''}>
          <option value="">– nincs –</option>
          {db.contacts.map((c) => <option key={c.id} value={c.id}>{c.name}{c.company ? ` (${c.company})` : ''}</option>)}
        </select>
      </Field>
      <Field label="Állapot"><select name="status" defaultValue={project?.status ?? 'érdeklődés'}>{PROJECT_STATUSES.map((s) => <option key={s}>{s}</option>)}</select></Field>
      <Field label="Érték"><input name="value" type="number" min="0" step="any" defaultValue={project?.value ?? ''} /></Field>
      <Field label="Pénznem"><select name="currency" defaultValue={project?.currency ?? 'HUF'}><option>HUF</option><option>EUR</option></select></Field>
      <Field label="Kezdés"><input name="start_date" type="date" defaultValue={project?.start_date ?? ''} /></Field>
      <Field label="Határidő"><input name="due_date" type="date" defaultValue={project?.due_date ?? ''} /></Field>
      <Field label="Átadás"><input name="done_date" type="date" defaultValue={project?.done_date ?? ''} /></Field>
      <Field label="Ügyfél weboldala / éles URL" wide><input name="website_url" type="url" placeholder="https://…" defaultValue={project?.website_url ?? ''} /></Field>
      <Field label="Megrendelt szolgáltatás / vállalt tartalom" wide><textarea name="order_details" rows={3} defaultValue={project?.order_details ?? ''} /></Field>
      <Field label="Projektjegyzetek" wide><textarea name="notes" rows={4} defaultValue={project?.notes ?? ''} /></Field>
      <div className="a-actions a-wide">
        <button type="submit" className="a-primary">Mentés</button>
        <button type="button" onClick={close}>Mégse</button>
        {project && <button type="button" className="a-danger" onClick={async () => {
          if (window.confirm(`Törlöd a projektet: ${project.title}?`) && (await run(() => store.remove('projects', project.id)))) close()
        }}>Törlés</button>}
      </div>
    </form>
  )
}

export function Projects({ contactId }: { contactId?: string }) {
  const { db, store, run } = useAdmin()
  const [editing, setEditing] = useState<string | null>(null)
  const list = db.projects.filter((p) => !contactId || p.contact_id === contactId)
  const dirty = useRef(false)
  const open = (id: string | null) => {
    if (id !== editing && dirty.current && !confirmDiscard()) return
    dirty.current = false
    setEditing(id)
  }
  const close = () => { dirty.current = false; setEditing(null) }

  return (
    <Panel title="Projektek" actions={<button type="button" className="a-primary" onClick={() => open('new')}>+ Új projekt</button>}>
      {editing && <ProjectForm key={editing} project={list.find((p) => p.id === editing)} contactId={contactId} close={close} onDirty={() => { dirty.current = true }} />}
      {!list.length && !editing && <p className="a-empty">Még nincs projekt.</p>}
      {list.length > 0 && (
        <div className="a-board">
          {PROJECT_STATUSES.map((status) => {
            const items = list.filter((p) => p.status === status)
            return (
              <div key={status} className="a-column">
                <h3>{status} <small>{items.length}</small></h3>
                {items.map((p) => (
                  <article key={p.id}>
                    <button type="button" className="a-cardtitle" onClick={() => open(p.id)}>{p.title}</button>
                    <span>{db.contacts.find((c) => c.id === p.contact_id)?.name ?? 'nincs ügyfél'}</span>
                    {p.value != null && <strong>{money(Number(p.value), p.currency)}</strong>}
                    {p.due_date && <small>Határidő: {p.due_date}</small>}{p.website_url && <a href={p.website_url} target="_blank" rel="noreferrer">Weboldal ↗</a>}
                    <Select label={`${p.title} állapota`} value={p.status} options={PROJECT_STATUSES}
                      onChange={(next) => run(() => store.update('projects', p.id, {
                      status: next,
                      // az átadás dátuma a "kész" állapottal együtt jön és megy
                      ...(next === 'kész' ? { done_date: p.done_date ?? today() } : p.status === 'kész' ? { done_date: null } : {}),
                    }))} />
                    <button type="button" onClick={() => open(p.id)}>Szerkesztés</button>
                  </article>
                ))}
              </div>
            )
          })}
        </div>
      )}
    </Panel>
  )
}
