import React, { useState } from 'react'
import { site } from './config/siteConfig'
import { langs, words } from './i18n'
import { samples, reply } from './voice/voiceEngine'
import { Home, Tests, Book, Reports, Contact } from './components/Pages'

const pages = { home: Home, tests: Tests, book: Book, reports: Reports, contact: Contact }

export default function App() {
  const [lang, setLang] = useState('en'), [page, go] = useState('home'), [cart, setCart] = useState([])
  const [voice, setVoice] = useState(false), [said, setSaid] = useState('')
  const t = words(lang), Page = pages[page]
  const toggle = id => setCart(c => c.includes(id) ? c.filter(x => x !== id) : [...c, id])
  const ask = s => {
    const r = reply(s); setSaid(r.say)
    if (r.add) setCart(c => [...new Set([...c, r.add])])
    if (r.page) go(r.page)
    if (r.lang) setLang(r.lang)
  }
  return <div lang={lang} className="mx-auto max-w-2xl p-4 pb-24">
    <header className="mb-6 space-y-3">
      <div className="flex justify-between gap-2"><b className="text-brand-700">{site.name}</b>
        <select aria-label="Language" value={lang} onChange={e => setLang(e.target.value)}>{Object.entries(langs).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select>
      </div>
      <nav className="flex flex-wrap gap-4">{Object.keys(pages).map(p => <button key={p} className={p === page ? 'font-bold underline' : ''} onClick={() => go(p)}>{t[p]}</button>)}</nav>
    </header>
    <Page t={t} go={go} cart={cart} toggle={toggle} />
    <div className="fixed bottom-4 right-4 max-w-xs space-y-2 text-right">
      {voice && <div className="box space-y-2 text-left shadow-lg">
        <p className="text-sm">Demo. Bookings and test prep only, not medical advice.</p>
        {samples.map(s => <button key={s} className="field text-left" onClick={() => ask(s)}>{s}</button>)}
        <p aria-live="polite">{said}</p>
      </div>}
      <button className="btn" onClick={() => setVoice(!voice)}>{t.voice}</button>
    </div>
  </div>
}
