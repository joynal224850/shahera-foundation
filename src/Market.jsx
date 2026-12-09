import { useEffect, useMemo, useState } from 'react'

const starterItems = [
  ['চাল', 8, 'কেজি'], ['ডাল', 3, 'কেজি'], ['আলু', 5, 'কেজি'],
  ['পেঁয়াজ', 3, 'কেজি'], ['সয়াবিন তেল', 2, 'লিটার'], ['মিশ্র সবজি', 5, 'কেজি'],
  ['মুরগির মাংস', 10, 'কেজি'], ['রসুন', 0.5, 'কেজি'], ['আদা', 0.5, 'কেজি'],
  ['কাঁচা মরিচ', 0.25, 'কেজি'], ['লবণ', 1, 'কেজি'], ['মসলা (মোট)', 1, 'সেট'],
  ['খাবারের প্যাকেট/প্লেট/চামচ', 60, 'পিস'],
]
const units = ['কেজি', 'গ্রাম', 'মন', 'লিটার', 'পিস', 'সেট']
const unitEnglish = ['kg', 'g', 'maund', 'L', 'pcs', 'set']
const itemEnglish = {
  'চাল': 'Rice', 'ডাল': 'Lentils', 'আলু': 'Potatoes', 'পেঁয়াজ': 'Onions',
  'সয়াবিন তেল': 'Soybean oil', 'মিশ্র সবজি': 'Mixed vegetables',
  'মুরগির মাংস': 'Chicken', 'রসুন': 'Garlic', 'আদা': 'Ginger',
  'কাঁচা মরিচ': 'Green chilies', 'লবণ': 'Salt', 'মসলা (মোট)': 'Spices (set)',
  'খাবারের প্যাকেট/প্লেট/চামচ': 'Food packets/plates/spoons',
}
const localToday = () => {
  const d = new Date()
  return [d.getFullYear(), String(d.getMonth() + 1).padStart(2, '0'), String(d.getDate()).padStart(2, '0')].join('-')
}

export default function Market({ supabase, user, lang }) {
  const bn = lang === 'bn'
  const [date, setDate] = useState(localToday())
  const [rows, setRows] = useState([])
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState('')
  const [newItem, setNewItem] = useState({ item_name: '', quantity: '1', unit: 'কেজি', unit_price: '' })
  const money = (n) => new Intl.NumberFormat(bn ? 'bn-BD' : 'en-BD', { maximumFractionDigits: 2 }).format(n)
  const total = useMemo(() => rows.reduce((sum, row) => sum + (Number(row.quantity || 0) * (row.unit_price === null || row.unit_price === '' ? 0 : Number(row.unit_price))), 0), [rows])
  const pricedCount = rows.filter((r) => r.unit_price !== null && r.unit_price !== '').length

  async function load() {
    if (!supabase) return
    setBusy(true)
    const { data, error } = await supabase.from('shopping_items').select('*').eq('shopping_date', date).order('created_at', { ascending: true })
    if (error) setMessage(error.message)
    else setRows(data || [])
    setBusy(false)
  }

  useEffect(() => { load() }, [date, user?.id])

  async function createStarterList() {
    setBusy(true); setMessage('')
    const values = starterItems.map(([item_name, quantity, unit]) => ({
      item_name, quantity, unit, shopping_date: date, created_by: user.id,
    }))
    const { error } = await supabase.from('shopping_items').insert(values)
    setBusy(false)
    if (error) setMessage(error.message)
    else { setMessage(bn ? 'সাপ্তাহিক বাজারের তালিকা তৈরি হয়েছে।' : 'Weekly shopping list created.'); await load() }
  }

  async function addItem(e) {
    e.preventDefault(); setBusy(true); setMessage('')
    const { error } = await supabase.from('shopping_items').insert({
      ...newItem, quantity: Number(newItem.quantity),
      unit_price: newItem.unit_price === '' ? null : Number(newItem.unit_price),
      shopping_date: date, created_by: user.id,
    })
    setBusy(false)
    if (error) setMessage(error.message)
    else { setNewItem({ item_name: '', quantity: '1', unit: 'কেজি', unit_price: '' }); await load() }
  }

  async function saveRow(row, changes) {
    const { error } = await supabase.from('shopping_items').update(changes).eq('id', row.id)
    if (error) setMessage(error.message)
    else await load()
  }

  async function toggleBought(row) {
    const next = !row.purchased
    setRows((old) => old.map((item) => item.id === row.id ? { ...item, purchased: next } : item))
    await saveRow(row, { purchased: next })
  }

  async function removeRow(row) {
    if (!window.confirm(bn ? 'এই পণ্যটি তালিকা থেকে বাদ দেবেন?' : 'Remove this item from the list?')) return
    const { error } = await supabase.from('shopping_items').delete().eq('id', row.id)
    if (error) setMessage(error.message)
    else await load()
  }

  return <section className="market-card">
    <div className="market-heading">
      <div><span className="eyebrow">{bn ? 'বাজার ব্যবস্থাপনা' : 'SHOPPING MANAGEMENT'}</span><h2>{bn ? 'সাপ্তাহিক বাজারের তালিকা' : 'Weekly shopping list'}</h2></div>
      <button className="outline" onClick={load} disabled={busy}>{busy ? (bn ? 'লোড হচ্ছে…' : 'Loading…') : '↻'}</button>
    </div>
    <label className="market-date">{bn ? 'বাজারের তারিখ' : 'Shopping date'}<input type="date" value={date} onChange={(e) => setDate(e.target.value)} /></label>
    {!rows.length && <div className="market-empty">
      <p>{bn ? 'এই তারিখে এখনো বাজারের তালিকা নেই।' : 'There is no shopping list for this date yet.'}</p>
      <button className="primary" onClick={createStarterList} disabled={busy}>{bn ? 'প্রস্তাবিত তালিকা তৈরি করুন (৫০–৬০ জন)' : 'Create suggested list (50–60 people)'}</button>
    </div>}
    {!!rows.length && <>
      <div className="market-summary">
        <div><small>{bn ? 'সর্বমোট বাজার খরচ' : 'Total shopping cost'}</small><strong>৳ {money(total)}</strong></div>
        <div><small>{bn ? 'দাম লেখা হয়েছে' : 'Prices entered'}</small><strong>{money(pricedCount)} / {money(rows.length)}</strong></div>
      </div>
      <div className="market-table-wrap"><table className="market-table">
        <thead><tr><th>{bn ? 'পণ্য' : 'Item'}</th><th>{bn ? 'পরিমাণ' : 'Quantity'}</th><th>{bn ? 'একক' : 'Unit'}</th><th>{bn ? 'একক দাম (৳)' : 'Unit price (৳)'}</th><th>{bn ? 'মোট (৳)' : 'Total (৳)'}</th><th>{bn ? 'কেনা' : 'Bought'}</th><th></th></tr></thead>
        <tbody>{rows.map((row) => {
          const line = row.unit_price === null || row.unit_price === '' ? null : Number(row.quantity) * Number(row.unit_price)
          return <tr key={row.id}>
            <td><input className="market-name" value={bn ? row.item_name : (itemEnglish[row.item_name] || row.item_name)} onChange={(e) => setRows((old) => old.map((x) => x.id === row.id ? { ...x, item_name: e.target.value } : x))} onBlur={(e) => { const shown = bn ? row.item_name : (itemEnglish[row.item_name] || row.item_name); if (e.target.value !== shown) saveRow(row, { item_name: e.target.value }) }} /></td>
            <td><input className="market-number" type="number" min="0.001" step="0.001" value={row.quantity} onChange={(e) => setRows((old) => old.map((x) => x.id === row.id ? { ...x, quantity: e.target.value } : x))} onBlur={(e) => saveRow(row, { quantity: Number(e.target.value) })} /></td>
            <td><select value={row.unit} onChange={(e) => { setRows((old) => old.map((x) => x.id === row.id ? { ...x, unit: e.target.value } : x)); saveRow(row, { unit: e.target.value }) }}>{units.map((u, i) => <option key={u} value={u}>{bn ? u : unitEnglish[i]}</option>)}</select></td>
            <td><input className="market-number" type="number" min="0" step="0.01" placeholder="—" value={row.unit_price ?? ''} onChange={(e) => setRows((old) => old.map((x) => x.id === row.id ? { ...x, unit_price: e.target.value } : x))} onBlur={(e) => saveRow(row, { unit_price: e.target.value === '' ? null : Number(e.target.value) })} /></td>
            <td className="market-line-total">{line === null ? '—' : money(line)}</td>
            <td><input aria-label={bn ? 'কেনা হয়েছে' : 'Bought'} type="checkbox" checked={Boolean(row.purchased)} onChange={() => toggleBought(row)} /></td>
            <td><button className="market-remove" onClick={() => removeRow(row)} aria-label={bn ? 'বাদ দিন' : 'Remove'}>×</button></td>
          </tr>
        })}</tbody>
      </table></div>
      <form className="market-add-form" onSubmit={addItem}>
        <label>{bn ? 'নতুন পণ্যের নাম' : 'New item'}<input required value={newItem.item_name} onChange={(e) => setNewItem({ ...newItem, item_name: e.target.value })} /></label>
        <label>{bn ? 'পরিমাণ' : 'Quantity'}<input required type="number" min="0.001" step="0.001" value={newItem.quantity} onChange={(e) => setNewItem({ ...newItem, quantity: e.target.value })} /></label>
        <label>{bn ? 'একক' : 'Unit'}<select value={newItem.unit} onChange={(e) => setNewItem({ ...newItem, unit: e.target.value })}>{units.map((u) => <option key={u}>{u}</option>)}</select></label>
        <label>{bn ? 'একক দাম (৳)' : 'Unit price (BDT)'}<input type="number" min="0" step="0.01" value={newItem.unit_price} onChange={(e) => setNewItem({ ...newItem, unit_price: e.target.value })} /></label>
        <button className="primary" disabled={busy}>{bn ? 'পণ্য যোগ করুন' : 'Add item'}</button>
      </form>
      <p className="market-note">{bn ? 'প্রতি এককের দাম লিখলেই মোট দাম হিসাব হবে। ১ মন = ৪০ কেজি। দাম না দিলে ওই পণ্যের মোট ঘর ফাঁকা থাকবে।' : 'Enter the unit price to calculate each line. 1 maund = 40 kg. Items without a price are excluded from the total.'}</p>
    </>}
    {message && <p className="notice" role="status">{message}</p>}
  </section>
}
