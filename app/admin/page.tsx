'use client'

import { useCallback, useEffect, useState } from 'react'
import type { Session } from '@supabase/supabase-js'
import { supabase } from '@/lib/supabase'
import { CURRENCY, type CakeRow } from '@/lib/cakes'

const BUCKET = 'cake-images'
const field =
  'w-full rounded-xl border border-border bg-background px-4 py-3 text-base outline-none focus:ring-2 focus:ring-primary'
const btn = 'rounded-full px-5 py-2.5 text-sm font-medium transition active:scale-95 disabled:opacity-50'

// Phone photos are huge; shrink to max 1200px before upload so the site stays fast.
async function shrink(file: File): Promise<Blob> {
  const bmp = await createImageBitmap(file)
  const scale = Math.min(1, 1200 / Math.max(bmp.width, bmp.height))
  const c = document.createElement('canvas')
  c.width = Math.round(bmp.width * scale)
  c.height = Math.round(bmp.height * scale)
  c.getContext('2d')!.drawImage(bmp, 0, 0, c.width, c.height)
  return new Promise((res, rej) =>
    c.toBlob((b) => (b ? res(b) : rej(new Error('Photo could not be read'))), 'image/jpeg', 0.85),
  )
}

function storagePath(url: string | null) {
  return url ? url.split(`/${BUCKET}/`)[1] ?? null : null
}

export default function AdminPage() {
  const [session, setSession] = useState<Session | null>(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session)
      setReady(true)
    })
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => setSession(s))
    return () => sub.subscription.unsubscribe()
  }, [])

  if (!ready) return <p className="p-8 text-muted-foreground">Loading…</p>
  return <div className="mx-auto max-w-3xl px-4 py-8">{session ? <Dashboard /> : <Login />}</div>
}

function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [err, setErr] = useState('')
  const [busy, setBusy] = useState(false)

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    setBusy(true)
    setErr('')
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) setErr('Email ya password galat hai.')
    setBusy(false)
  }

  return (
    <form onSubmit={submit} className="mx-auto mt-16 flex max-w-sm flex-col gap-4">
      <h1 className="font-serif text-3xl">Owner login</h1>
      <input className={field} type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
      <input className={field} type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
      {err && <p className="text-sm text-red-600">{err}</p>}
      <button disabled={busy} className={`${btn} bg-primary text-primary-foreground`}>
        {busy ? 'Please wait…' : 'Login'}
      </button>
    </form>
  )
}

function Dashboard() {
  const [isAdmin, setIsAdmin] = useState<boolean | null>(null)
  const [cakes, setCakes] = useState<CakeRow[]>([])
  const [editing, setEditing] = useState<Partial<CakeRow> | null>(null)

  const load = useCallback(async () => {
    const { data } = await supabase
      .from('cakes')
      .select('*')
      .order('sort_order')
      .order('created_at', { ascending: false })
    setCakes((data as CakeRow[]) ?? [])
  }, [])

  useEffect(() => {
    supabase
      .from('admin_profiles')
      .select('user_id')
      .maybeSingle()
      .then(({ data }) => {
        setIsAdmin(!!data)
        if (data) load()
      })
  }, [load])

  async function toggle(c: CakeRow) {
    await supabase.from('cakes').update({ is_available: !c.is_available }).eq('id', c.id)
    load()
  }

  async function remove(c: CakeRow) {
    if (!confirm(`"${c.name}" delete karna hai?`)) return
    const { error } = await supabase.from('cakes').delete().eq('id', c.id)
    if (error) return alert(error.message)
    const p = storagePath(c.image_url)
    if (p) await supabase.storage.from(BUCKET).remove([p])
    load()
  }

  const header = (
    <div className="mb-6 flex items-center justify-between gap-3">
      <h1 className="font-serif text-3xl">Your cakes</h1>
      <button onClick={() => supabase.auth.signOut()} className={`${btn} bg-muted`}>
        Logout
      </button>
    </div>
  )

  if (isAdmin === null) return <p className="text-muted-foreground">Loading…</p>
  if (!isAdmin)
    return (
      <>
        {header}
        <p>Yeh account admin nahi hai. Sahi owner email se login karein.</p>
      </>
    )

  return (
    <>
      {header}
      <button onClick={() => setEditing({ is_available: true })} className={`${btn} mb-6 bg-primary text-primary-foreground`}>
        + Add new cake
      </button>

      {cakes.length === 0 && <p className="text-muted-foreground">Abhi koi cake nahi hai. “Add new cake” dabayein.</p>}

      <ul className="flex flex-col gap-3">
        {cakes.map((c) => (
          <li key={c.id} className="flex items-center gap-3 rounded-2xl bg-card p-3 shadow-sm">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            {c.image_url ? <img src={c.image_url} alt="" className="size-16 shrink-0 rounded-xl object-cover" /> : <div className="size-16 shrink-0 rounded-xl bg-muted" />}
            <div className="min-w-0 flex-1">
              <p className="truncate font-medium">{c.name}</p>
              <p className="text-sm text-muted-foreground">
                {CURRENCY}
                {Number(c.price)} {c.is_available ? '' : '· Hidden'}
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap justify-end gap-2">
              <button onClick={() => setEditing(c)} className={`${btn} bg-muted`}>Edit</button>
              <button onClick={() => toggle(c)} className={`${btn} bg-muted`}>{c.is_available ? 'Hide' : 'Show'}</button>
              <button onClick={() => remove(c)} className={`${btn} bg-red-100 text-red-700`}>Delete</button>
            </div>
          </li>
        ))}
      </ul>

      {editing && (
        <Editor
          initial={editing}
          categories={Array.from(new Set(cakes.map((c) => c.category).filter(Boolean)))}
          onClose={() => setEditing(null)}
          onSaved={() => {
            setEditing(null)
            load()
          }}
        />
      )}
    </>
  )
}

function Editor({
  initial,
  categories,
  onClose,
  onSaved,
}: {
  initial: Partial<CakeRow>
  categories: string[]
  onClose: () => void
  onSaved: () => void
}) {
  const [name, setName] = useState(initial.name ?? '')
  const [description, setDescription] = useState(initial.description ?? '')
  const [price, setPrice] = useState(initial.price != null ? String(initial.price) : '')
  const [category, setCategory] = useState(initial.category ?? '')
  const [available, setAvailable] = useState(initial.is_available ?? true)
  const [file, setFile] = useState<File | null>(null)
  const [preview, setPreview] = useState<string | null>(initial.image_url ?? null)
  const [saving, setSaving] = useState(false)
  const [err, setErr] = useState('')

  async function save(e: React.FormEvent) {
    e.preventDefault()
    const p = Number(price)
    if (!name.trim()) return setErr('Cake ka naam likhein.')
    if (!Number.isFinite(p) || p < 0) return setErr('Sahi price likhein.')
    setSaving(true)
    setErr('')
    try {
      let image_url = initial.image_url ?? null
      if (file) {
        const path = `${crypto.randomUUID()}.jpg`
        const up = await supabase.storage
          .from(BUCKET)
          .upload(path, await shrink(file), { contentType: 'image/jpeg', cacheControl: '31536000' })
        if (up.error) throw up.error
        const old = storagePath(image_url)
        image_url = supabase.storage.from(BUCKET).getPublicUrl(path).data.publicUrl
        if (old) await supabase.storage.from(BUCKET).remove([old])
      }
      const row = { name: name.trim(), description: description.trim(), price: p, category: category.trim(), is_available: available, image_url }
      const { error } = initial.id
        ? await supabase.from('cakes').update(row).eq('id', initial.id)
        : await supabase.from('cakes').insert(row)
      if (error) throw error
      onSaved()
    } catch (e) {
      setErr(e instanceof Error ? e.message : 'Save nahi hua, dobara try karein.')
      setSaving(false)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 sm:items-center">
      <form onSubmit={save} className="flex max-h-[92vh] w-full max-w-lg flex-col gap-4 overflow-y-auto rounded-t-3xl bg-background p-6 sm:rounded-3xl">
        <h2 className="font-serif text-2xl">{initial.id ? 'Edit cake' : 'New cake'}</h2>

        <label className="flex flex-col gap-2 text-sm font-medium">
          Photo
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {preview && <img src={preview} alt="" className="aspect-square w-40 rounded-2xl object-cover" />}
          <input
            type="file"
            accept="image/*"
            onChange={(e) => {
              const f = e.target.files?.[0]
              if (f) {
                setFile(f)
                setPreview(URL.createObjectURL(f))
              }
            }}
          />
        </label>

        <label className="flex flex-col gap-2 text-sm font-medium">
          Name
          <input className={field} value={name} onChange={(e) => setName(e.target.value)} />
        </label>
        <label className="flex flex-col gap-2 text-sm font-medium">
          Description
          <textarea className={field} rows={3} value={description} onChange={(e) => setDescription(e.target.value)} />
        </label>
        <label className="flex flex-col gap-2 text-sm font-medium">
          Price ({CURRENCY})
          <input className={field} type="number" inputMode="decimal" min="0" step="any" value={price} onChange={(e) => setPrice(e.target.value)} />
        </label>
        <label className="flex flex-col gap-2 text-sm font-medium">
          Category (e.g. Layer Cakes)
          <input className={field} list="cats" value={category} onChange={(e) => setCategory(e.target.value)} />
          <datalist id="cats">
            {categories.map((c) => (
              <option key={c} value={c} />
            ))}
          </datalist>
        </label>
        <label className="flex items-center gap-2 text-sm font-medium">
          <input type="checkbox" checked={available} onChange={(e) => setAvailable(e.target.checked)} />
          Show on website
        </label>

        {err && <p className="text-sm text-red-600">{err}</p>}
        <div className="flex gap-3">
          <button disabled={saving} className={`${btn} flex-1 bg-primary text-primary-foreground`}>
            {saving ? 'Saving…' : 'Save'}
          </button>
          <button type="button" onClick={onClose} disabled={saving} className={`${btn} bg-muted`}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  )
}
