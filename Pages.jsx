import React, { useState } from 'react'
import { site } from './siteConfig'

export function Home({ t, go }) {
  const [pin, setPin] = useState('')
  const ok = /^[56]\d{5}$/.test(pin)
  return <div className="space-y-6">
    <h1 className="text-3xl font-extrabold text-brand-900">{t.hero}</h1>
    <button className="btn" onClick={() => go('tests')}>{t.book}</button>
    <div className="box space-y-2">
      <label className="font-semibold">{t.pin}
        <input className="field mt-1" inputMode="numeric" maxLength={6} value={pin} onChange={e => setPin(e.target.value)} />
      </label>
      {pin.length === 6 && <p>{ok ? t.yes : t.no}</p>}
    </div>
  </div>
}

export function Tests({ t, cart, toggle, go }) {
  const [q, setQ] = useState(''), [dept, setDept] = useState(''), [fast, setFast] = useState(''), [max, setMax] = useState('')
  const list = site.tests.filter(x => x.name.toLowerCase().includes(q.toLowerCase()) && (!dept || x.dept === dept) && (!fast || String(x.fasting) === fast) && (!max || x.price <= +max))
  const total = site.tests.filter(x => cart.includes(x.id)).reduce((s, x) => s + x.price, 0)
  return <div className="space-y-3">
    <input className="field" aria-label="Search tests" placeholder="Search" value={q} onChange={e => setQ(e.target.value)} />
    <div className="flex gap-2">
      <select className="field" aria-label="Department" value={dept} onChange={e => setDept(e.target.value)}>
        <option value="">All departments</option>{[...new Set(site.tests.map(x => x.dept))].map(d => <option key={d}>{d}</option>)}
      </select>
      <select className="field" aria-label="Fasting" value={fast} onChange={e => setFast(e.target.value)}>
        <option value="">Fasting: any</option><option value="true">Yes</option><option value="false">No</option>
      </select>
      <input className="field" type="number" aria-label="Maximum price" placeholder="Max ₹" value={max} onChange={e => setMax(e.target.value)} />
    </div>
    {list.map(x => <div key={x.id} className="box flex items-center justify-between gap-2">
      <div><b>{x.name}</b><p className="text-sm text-slate-600">{x.dept}, fasting: {x.fasting ? 'Yes' : 'No'}, ₹{x.price}</p></div>
      <button className="btn" onClick={() => toggle(x.id)}>{cart.includes(x.id) ? '✓ ' + t.added : t.add}</button>
    </div>)}
    {cart.length > 0 && <button className="btn w-full" onClick={() => go('book')}>{t.book}: ₹{total}</button>}
  </div>
}

export function Book({ t, cart }) {
  const [f, setF] = useState({ name: '', phone: '', type: 'Visit centre', when: '', pin: '', pay: 'UPI' })
  const [done, setDone] = useState(false)
  const set = k => e => { setF({ ...f, [k]: e.target.value }); setDone(false) }
  const names = site.tests.filter(x => cart.includes(x.id)).map(x => x.name).join(', ')
  const home = f.type === 'Home collection'
  const ready = names && f.name && /^\d{10}$/.test(f.phone) && f.when && (!home || /^[56]\d{5}$/.test(f.pin))
  const msg = encodeURIComponent(`Booking: ${names}. ${f.name}, ${f.phone}, ${f.type} ${f.pin}, ${f.when}`)
  return <div className="box space-y-3">
    <p>{names || 'Choose a test on the Tests page first.'}</p>
    <input className="field" placeholder="Name" value={f.name} onChange={set('name')} />
    <input className="field" placeholder="10-digit mobile" value={f.phone} onChange={set('phone')} />
    <select className="field" value={f.type} onChange={set('type')}><option>Visit centre</option><option>Home collection</option></select>
    {home && <input className="field" placeholder="PIN code" value={f.pin} onChange={set('pin')} />}
    <input className="field" type="datetime-local" value={f.when} onChange={set('when')} />
    <select className="field" aria-label="Payment (demo)" value={f.pay} onChange={set('pay')}><option>UPI</option><option>Card</option><option>Pay at centre</option></select>
    <p className="text-sm">Demo: no money is taken and the booking is not saved.</p>
    <button className="btn" disabled={!ready} onClick={() => setDone(true)}>{t.confirm}</button>
    {done && <a className="block underline" href={`https://wa.me/${site.whatsapp}?text=${msg}`} target="_blank" rel="noreferrer">Send on WhatsApp</a>}
  </div>
}

export function Reports() {
  const [otp, setOtp] = useState('')
  return <div className="box space-y-3">
    <p>Demo portal. Enter OTP 1234. Do not use real patient details.</p>
    <input className="field" placeholder="Mobile number" />
    <input className="field" placeholder="OTP" value={otp} onChange={e => setOtp(e.target.value)} />
    {otp === '1234' && <a className="btn inline-block" download="sample-report.txt" href="data:text/plain,SAMPLE%20REPORT%20-%20not%20a%20real%20result">Download sample report</a>}
  </div>
}

export function Contact() {
  return <div className="box space-y-2">
    <b>{site.name}</b><p>{site.address}</p><p>{site.phone}</p>
    <a className="underline" href={'https://maps.google.com/?q=' + encodeURIComponent(site.name + ' ' + site.address)} target="_blank" rel="noreferrer">Google Maps</a>
  </div>
}
