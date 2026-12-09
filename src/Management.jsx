import { useEffect, useState } from 'react'

const labels = {
  bn: {
    requests: 'সহায়তার আবেদন', requestType: 'সহায়তার ধরন', area: 'এলাকা', details: 'বিস্তারিত লিখুন',
    send: 'আবেদন জমা দিন', requestSent: 'আবেদন জমা হয়েছে', myRequests: 'আমার আবেদনসমূহ',
    food: 'খাদ্য', education: 'শিক্ষা', medical: 'চিকিৎসা', clothing: 'পোশাক', emergency: 'জরুরি', other: 'অন্যান্য',
    pending: 'অপেক্ষমাণ', reviewing: 'পর্যালোচনাধীন', approved: 'অনুমোদিত', declined: 'বাতিল', completed: 'সম্পন্ন',
    management: 'ফাউন্ডেশন পরিচালনা', donations: 'অনুদান', expenses: 'ব্যয়', beneficiaries: 'উপকারভোগী',
    activities: 'কার্যক্রম', volunteers: 'স্বেচ্ছাসেবক', members: 'সদস্য ও ভূমিকা',
    donor: 'দাতার নাম/পরিচয়', amount: 'পরিমাণ (৳)', date: 'তারিখ', note: 'মন্তব্য',
    category: 'খরচের খাত', description: 'বিবরণ', code: 'পরিচিতি কোড', support: 'সহায়তার ধরন',
    name: 'নাম', phone: 'মোবাইল', availability: 'সময়/প্রাপ্যতা', publish: 'প্রকাশ করুন',
    addDonation: 'অনুদান যোগ করুন', addExpense: 'ব্যয় যোগ করুন', addBeneficiary: 'উপকারভোগী যোগ করুন',
    addActivity: 'কার্যক্রম যোগ করুন', addVolunteer: 'স্বেচ্ছাসেবক যোগ করুন', save: 'সংরক্ষণ',
    titleBn: 'শিরোনাম (বাংলা)', titleEn: 'শিরোনাম (ইংরেজি)', detailsBn: 'বিবরণ (বাংলা)', detailsEn: 'বিবরণ (ইংরেজি)',
    status: 'অবস্থা', update: 'অবস্থা পরিবর্তন', empty: 'এখনো কোনো তথ্য নেই।',
    role: 'ভূমিকা', member: 'সদস্য', admin: 'অ্যাডমিন', promote: 'অ্যাডমিন করুন', demote: 'সদস্য করুন',
    superOnly: 'শুধু প্রধান অ্যাডমিন অন্য কাউকে অ্যাডমিন করতে পারবেন।',
    totalIn: 'মোট অনুদান', totalOut: 'মোট ব্যয়', balance: 'অবশিষ্ট', loading: 'লোড হচ্ছে…',
    error: 'তথ্য সংরক্ষণ করা যায়নি। আবার চেষ্টা করুন।',
  },
  en: {
    requests: 'Aid requests', requestType: 'Support type', area: 'Area', details: 'Describe the request',
    send: 'Submit request', requestSent: 'Request submitted', myRequests: 'My requests',
    food: 'Food', education: 'Education', medical: 'Medical', clothing: 'Clothing', emergency: 'Emergency', other: 'Other',
    pending: 'Pending', reviewing: 'Reviewing', approved: 'Approved', declined: 'Declined', completed: 'Completed',
    management: 'Foundation management', donations: 'Donations', expenses: 'Expenses', beneficiaries: 'Beneficiaries',
    activities: 'Activities', volunteers: 'Volunteers', members: 'Members & roles',
    donor: 'Donor name/label', amount: 'Amount (BDT)', date: 'Date', note: 'Note',
    category: 'Expense category', description: 'Description', code: 'Reference code', support: 'Support type',
    name: 'Name', phone: 'Mobile', availability: 'Availability', publish: 'Publish',
    addDonation: 'Add donation', addExpense: 'Add expense', addBeneficiary: 'Add beneficiary',
    addActivity: 'Add activity', addVolunteer: 'Add volunteer', save: 'Save',
    titleBn: 'Title (Bengali)', titleEn: 'Title (English)', detailsBn: 'Details (Bengali)', detailsEn: 'Details (English)',
    status: 'Status', update: 'Change status', empty: 'No records yet.',
    role: 'Role', member: 'Member', admin: 'Admin', promote: 'Make admin', demote: 'Make member',
    superOnly: 'Only the Super Admin can assign other admins.',
    totalIn: 'Total donations', totalOut: 'Total expenses', balance: 'Balance', loading: 'Loading…',
    error: 'Could not save the record. Please try again.',
  },
}

const today = () => new Date().toISOString().slice(0, 10)
const supportTypes = ['food', 'education', 'medical', 'clothing', 'emergency', 'other']
const statuses = ['pending', 'reviewing', 'approved', 'declined', 'completed']

export default function Management({ supabase, user, profile, lang }) {
  const t = labels[lang]
  const admin = ['admin', 'super_admin'].includes(profile?.role)
  const superAdmin = profile?.role === 'super_admin'
  const [tab, setTab] = useState('requests')
  const [rows, setRows] = useState({})
  const [members, setMembers] = useState([])
  const [message, setMessage] = useState('')
  const [busy, setBusy] = useState(false)
  const [request, setRequest] = useState({ request_type: 'food', area: '', description: '' })
  const [donation, setDonation] = useState({ donor_name: '', donor_phone: '', donor_address: '', donor_type: 'ব্যক্তি', payment_method: 'নগদ', transaction_reference: '', amount_bdt: '', received_on: today(), note: '' })
  const [expense, setExpense] = useState({ amount_bdt: '', spent_on: today(), category: '', description: '', paid_to_name: '', paid_to_phone: '', paid_to_address: '', payment_method: 'নগদ', transaction_reference: '', receipt_reference: '' })
  const [beneficiary, setBeneficiary] = useState({ beneficiary_code: '', area: '', support_type: 'food', support_date: today(), notes: '' })
  const [activity, setActivity] = useState({ title_bn: '', title_en: '', details_bn: '', details_en: '', activity_date: today(), published: true })
  const [volunteer, setVolunteer] = useState({ full_name: '', contact_phone: '', area: '', availability: '' })
  const [reportFrom, setReportFrom] = useState(new Date(new Date().getFullYear(), new Date().getMonth(), 1).toISOString().slice(0, 10))
  const [reportTo, setReportTo] = useState(today())
  const [reportMessage, setReportMessage] = useState('')

  async function load() {
    if (!supabase || !user) return
    setBusy(true)
    const own = admin
      ? await supabase.from('aid_requests').select('*').order('created_at', { ascending: false }).limit(100)
      : await supabase.from('aid_requests').select('*').eq('created_by', user.id).order('created_at', { ascending: false })
    setRows((old) => ({ ...old, requests: own.data || [] }))
    if (!admin) {
      const publicActivities = await supabase.from('activities').select('*').eq('published', true).order('activity_date', { ascending: false })
      setRows((old) => ({ ...old, activities: publicActivities.data || [] }))
    }
    if (admin) {
      const tables = ['donations', 'expenses', 'beneficiaries', 'activities', 'volunteers']
      const results = await Promise.all(tables.map((table) => supabase.from(table).select('*').order('created_at', { ascending: false })))
      setRows((old) => ({ ...old, ...Object.fromEntries(tables.map((table, i) => [table, results[i].data || []])) }))
      const { data: profiles } = await supabase.from('profiles').select('id,display_name,phone,role,created_at').order('created_at', { ascending: false })
      setMembers(profiles || [])
    }
    setBusy(false)
  }

  useEffect(() => { load() }, [user?.id, admin])

  async function insert(table, values, reset) {
    setMessage('')
    setBusy(true)
    const { error } = await supabase.from(table).insert({ ...values, created_by: user.id })
    setBusy(false)
    if (error) { setMessage(error.message || t.error); return }
    reset()
    setMessage(lang === 'bn' ? 'সফলভাবে সংরক্ষণ হয়েছে।' : 'Saved successfully.')
    await load()
  }

  async function updateRequest(id, status) {
    const { error } = await supabase.from('aid_requests').update({ status }).eq('id', id)
    setMessage(error ? error.message : (lang === 'bn' ? 'অবস্থা আপডেট হয়েছে।' : 'Status updated.'))
    await load()
  }

  async function changeRole(member, role) {
    const { error } = await supabase.rpc('set_foundation_member_role', { target_user_id: member.id, new_role: role })
    setMessage(error ? error.message : (lang === 'bn' ? 'ভূমিকা পরিবর্তন হয়েছে।' : 'Role updated.'))
    await load()
  }

  const donationTotal = (rows.donations || []).reduce((sum, row) => sum + Number(row.amount_bdt || 0), 0)
  const expenseTotal = (rows.expenses || []).reduce((sum, row) => sum + Number(row.amount_bdt || 0), 0)
  const money = (n) => new Intl.NumberFormat(lang === 'bn' ? 'bn-BD' : 'en-BD', { maximumFractionDigits: 2 }).format(n)

  const inPeriod = (value) => value >= reportFrom && value <= reportTo
  const reportDonations = (rows.donations || []).filter((r) => inPeriod(r.received_on || ''))
  const reportExpenses = (rows.expenses || []).filter((r) => inPeriod(r.spent_on || ''))
  const reportBeneficiaries = (rows.beneficiaries || []).filter((r) => inPeriod(r.support_date || ''))
  const reportIncome = reportDonations.reduce((s, r) => s + Number(r.amount_bdt || 0), 0)
  const reportOutgo = reportExpenses.reduce((s, r) => s + Number(r.amount_bdt || 0), 0)
  const reportBalance = reportIncome - reportOutgo
  const reportByCategory = reportExpenses.reduce((acc, row) => { const key = row.category || (lang === 'bn' ? 'অন্যান্য' : 'Other'); acc[key] = (acc[key] || 0) + Number(row.amount_bdt || 0); return acc }, {})
  const categoryLines = Object.entries(reportByCategory).map(([key, value]) => \`• \${key}: ৳ \${money(value)}\`).join('\n')
  const makeReportText = () => lang === 'bn'
    ? \`শাহেরা ফাউন্ডেশন\nমানবতার সেবায়, মানুষের পাশে।\n\nআয়-ব্যয়ের প্রতিবেদন: \${reportFrom} থেকে \${reportTo}\nমোট অনুদান/আয়: ৳ \${money(reportIncome)}\nমোট ব্যয়: ৳ \${money(reportOutgo)}\nখাতভিত্তিক ব্যয়:\n\${categoryLines || '• তথ্য নেই'}\nএই সময়ের নিট অবশিষ্ট: ৳ \${money(reportBalance)}\nসহায়তা পেয়েছেন: \${money(reportBeneficiaries.length)} জন\n\nপ্রতিটি অনুদান ও ব্যয়ের হিসাব সংরক্ষণ করা হয়। সহযোগিতার জন্য ধন্যবাদ।\n#ShaheraFoundation #মানবতার_সেবায়\`
    : \`SHAHERA FOUNDATION\nServing humanity, standing beside people.\n\nIncome & Expense Report: \${reportFrom} to \${reportTo}\nTotal donations/income: BDT \${money(reportIncome)}\nTotal expenses: BDT \${money(reportOutgo)}\nExpense breakdown:\n\${categoryLines || '• No records'}\nNet balance for this period: BDT \${money(reportBalance)}\nPeople supported: \${money(reportBeneficiaries.length)}\n\nAll donations and expenses are recorded. Thank you for your support.\n#ShaheraFoundation\`
  async function shareReport() {
    const text = makeReportText()
    setReportMessage('')
    try {
      if (navigator.share) await navigator.share({ title: 'Shahera Foundation — Income & Expense Report', text })
      else if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text)
        setReportMessage(lang === 'bn' ? 'পোস্টের লেখা কপি হয়েছে। Facebook/WhatsApp-এ পেস্ট করুন।' : 'Report copied. Paste it into Facebook/WhatsApp.')
      } else setReportMessage(text)
    } catch (error) {
      if (error?.name !== 'AbortError') setReportMessage(lang === 'bn' ? 'শেয়ার করা যায়নি। আবার চেষ্টা করুন।' : 'Could not share. Please try again.')
    }
  }

  return <section className="management">
    <div className="management-head"><div><span className="eyebrow">{t.management}</span><h2>{admin ? t.management : t.requests}</h2></div><button className="outline" onClick={load}>{busy ? t.loading : '↻'}</button></div>
    <nav className="module-tabs">
      {['requests', 'activities', ...(admin ? ['donations','expenses','beneficiaries','volunteers','members'] : [])].map((key) => <button key={key} className={tab === key ? 'selected' : ''} onClick={() => setTab(key)}>{t[key]}</button>)}
    </nav>

    {admin && <section className="social-report">
      <div><span className="eyebrow">{lang === 'bn' ? 'স্বচ্ছতার প্রতিবেদন' : 'TRANSPARENCY REPORT'}</span><h3>{lang === 'bn' ? 'সোশ্যাল মিডিয়ায় আয়–ব্যয়ের হিসাব' : 'Share income & expense report'}</h3></div>
      <div className="report-dates">
        <label>{lang === 'bn' ? 'শুরুর তারিখ' : 'From'}<input type="date" value={reportFrom} max={reportTo} onChange={(e) => setReportFrom(e.target.value)} /></label>
        <label>{lang === 'bn' ? 'শেষের তারিখ' : 'To'}<input type="date" value={reportTo} min={reportFrom} onChange={(e) => setReportTo(e.target.value)} /></label>
      </div>
      <div className="report-summary">
        <div><small>{lang === 'bn' ? 'মোট আয়' : 'Income'}</small><strong>৳ {money(reportIncome)}</strong></div>
        <div><small>{lang === 'bn' ? 'মোট ব্যয়' : 'Expenses'}</small><strong>৳ {money(reportOutgo)}</strong></div>
        <div><small>{lang === 'bn' ? 'নিট অবশিষ্ট' : 'Net balance'}</small><strong>৳ {money(reportBalance)}</strong></div>
        <div><small>{lang === 'bn' ? 'সহায়তা পেয়েছেন' : 'People supported'}</small><strong>{money(reportBeneficiaries.length)}</strong></div>
      </div>
      <button className="primary" onClick={shareReport}>{lang === 'bn' ? 'পোস্ট তৈরি ও শেয়ার করুন' : 'Create & share post'}</button>
      <p className="hint">{lang === 'bn' ? 'শেয়ার বাটনে চাপলে ফোনের শেয়ার অপশন খুলবে। Facebook, WhatsApp বা অন্য মাধ্যমে পোস্ট করতে পারবেন।' : 'The share button opens your phone share options. Choose Facebook, WhatsApp, or another app.'}</p>
      {reportMessage && <p className="notice" role="status">{reportMessage}</p>}
    </section>}

    {tab === 'requests' && <div className="module-panel">
      <h3>{t.send}</h3>
      <form onSubmit={(e) => { e.preventDefault(); insert('aid_requests', { applicant_code: 'WEB-' + user.id.slice(0, 8).toUpperCase(), ...request, status: 'pending' }, () => setRequest({ request_type: 'food', area: '', description: '' })) }}>
        <label>{t.requestType}<select value={request.request_type} onChange={(e) => setRequest({ ...request, request_type: e.target.value })}>{supportTypes.map((v) => <option value={v} key={v}>{t[v]}</option>)}</select></label>
        <label>{t.area}<input required value={request.area} onChange={(e) => setRequest({ ...request, area: e.target.value })}/></label>
        <label>{t.details}<textarea required value={request.description} onChange={(e) => setRequest({ ...request, description: e.target.value })}/></label>
        <button className="primary" disabled={busy}>{t.send}</button>
      </form>
      <h3>{admin ? t.requests : t.myRequests}</h3><div className="record-list">{(rows.requests || []).map((r) => <article className="record" key={r.id}><strong>{t[r.request_type] || r.request_type} · {r.applicant_code}</strong><span>{r.area}</span>{admin ? <select aria-label={t.update} value={r.status} onChange={(e)=>updateRequest(r.id,e.target.value)}>{statuses.map((v)=><option key={v} value={v}>{t[v]}</option>)}</select> : <span className="status-pill">{t[r.status] || r.status}</span>}<small>{r.description}</small></article>)}{!rows.requests?.length && <p className="hint">{t.empty}</p>}</div>
    </div>}

    {tab === 'activities' && !admin && <div className="module-panel"><h3>{t.activities}</h3><Records rows={rows.activities} render={(r)=><><b>{lang==='bn' ? r.title_bn : (r.title_en || r.title_bn)}</b><span>{r.activity_date}</span><small>{lang==='bn' ? r.details_bn : r.details_en}</small></>} empty={t.empty}/></div>}

    {admin && tab === 'donations' && <div className="module-panel">
      <div className="money-summary"><div><small>{t.totalIn}</small><strong>৳ {money(donationTotal)}</strong></div><div><small>{t.balance}</small><strong>৳ {money(donationTotal-expenseTotal)}</strong></div></div>
      <h3>{t.addDonation}</h3><form onSubmit={(e) => {e.preventDefault(); insert('donations',{...donation, donor_label: donation.donor_name || 'নাম প্রকাশে অনিচ্ছুক', amount_bdt:Number(donation.amount_bdt)},()=>setDonation({donor_name:'',donor_phone:'',donor_address:'',donor_type:'ব্যক্তি',payment_method:'নগদ',transaction_reference:'',amount_bdt:'',received_on:today(),note:''}))}}>
        <label>{lang === 'bn' ? 'কে অনুদান দিয়েছেন (নাম)' : 'Donor name'}<input value={donation.donor_name} onChange={(e)=>setDonation({...donation,donor_name:e.target.value})} placeholder={lang === 'bn' ? 'নাম প্রকাশে অনিচ্ছুক হলে ফাঁকা রাখুন' : 'Leave blank for anonymous donation'}/></label>
        <label>{lang === 'bn' ? 'দাতার ধরন' : 'Donor type'}<select value={donation.donor_type} onChange={(e)=>setDonation({...donation,donor_type:e.target.value})}><option>ব্যক্তি</option><option>প্রতিষ্ঠান</option><option>সংগঠন</option><option>অন্যান্য</option></select></label>
        <label>{lang === 'bn' ? 'মোবাইল নম্বর' : 'Phone number'}<input value={donation.donor_phone} onChange={(e)=>setDonation({...donation,donor_phone:e.target.value})}/></label>
        <label>{lang === 'bn' ? 'ঠিকানা/এলাকা' : 'Address/area'}<input value={donation.donor_address} onChange={(e)=>setDonation({...donation,donor_address:e.target.value})}/></label>
        <label>{lang === 'bn' ? 'টাকা গ্রহণের মাধ্যম' : 'Payment method'}<select value={donation.payment_method} onChange={(e)=>setDonation({...donation,payment_method:e.target.value})}><option>নগদ</option><option>ব্যাংক</option><option>bKash</option><option>Nagad</option><option>Rocket</option><option>অন্যান্য</option></select></label>
        <label>{lang === 'bn' ? 'লেনদেন/রসিদ নম্বর' : 'Transaction/receipt reference'}<input value={donation.transaction_reference} onChange={(e)=>setDonation({...donation,transaction_reference:e.target.value})}/></label>
        <label>{t.amount}<input type="number" min="0.01" step="0.01" required value={donation.amount_bdt} onChange={(e)=>setDonation({...donation,amount_bdt:e.target.value})}/></label>
        <label>{t.date}<input type="date" required value={donation.received_on} onChange={(e)=>setDonation({...donation,received_on:e.target.value})}/></label>
        <label>{t.note}<textarea value={donation.note} onChange={(e)=>setDonation({...donation,note:e.target.value})}/></label><button className="primary" disabled={busy}>{t.save}</button>
      </form><Records rows={rows.donations} render={(r)=><><b>৳ {money(Number(r.amount_bdt))}</b><span>{r.donor_name || r.donor_label || 'নাম প্রকাশে অনিচ্ছুক'} · {r.received_on}</span><small>{[r.donor_phone,r.donor_address,r.payment_method,r.transaction_reference,r.note].filter(Boolean).join(' · ')}</small></> } empty={t.empty}/>
    </div>}

    {admin && tab === 'expenses' && <div className="module-panel">
      <div className="money-summary"><div><small>{t.totalOut}</small><strong>৳ {money(expenseTotal)}</strong></div><div><small>{t.balance}</small><strong>৳ {money(donationTotal-expenseTotal)}</strong></div></div>
      <h3>{t.addExpense}</h3><form onSubmit={(e)=>{e.preventDefault();insert('expenses',{...expense,amount_bdt:Number(expense.amount_bdt)},()=>setExpense({amount_bdt:'',spent_on:today(),category:'',description:'',paid_to_name:'',paid_to_phone:'',paid_to_address:'',payment_method:'নগদ',transaction_reference:'',receipt_reference:''}))}}>
        <label>{t.amount}<input type="number" min="0.01" step="0.01" required value={expense.amount_bdt} onChange={(e)=>setExpense({...expense,amount_bdt:e.target.value})}/></label>
        <label>{t.date}<input type="date" required value={expense.spent_on} onChange={(e)=>setExpense({...expense,spent_on:e.target.value})}/></label>
        <label>{t.category}<input required value={expense.category} onChange={(e)=>setExpense({...expense,category:e.target.value})}/></label>
        <label>{lang === 'bn' ? 'কাকে টাকা দেওয়া হয়েছে (দোকান/ব্যক্তি)' : 'Paid to (vendor/person)'}<input required value={expense.paid_to_name} onChange={(e)=>setExpense({...expense,paid_to_name:e.target.value})}/></label>
        <label>{lang === 'bn' ? 'গ্রহীতার মোবাইল' : 'Payee phone'}<input value={expense.paid_to_phone} onChange={(e)=>setExpense({...expense,paid_to_phone:e.target.value})}/></label>
        <label>{lang === 'bn' ? 'দোকান/গ্রহীতার ঠিকানা' : 'Vendor/payee address'}<input value={expense.paid_to_address} onChange={(e)=>setExpense({...expense,paid_to_address:e.target.value})}/></label>
        <label>{lang === 'bn' ? 'টাকা দেওয়ার মাধ্যম' : 'Payment method'}<select value={expense.payment_method} onChange={(e)=>setExpense({...expense,payment_method:e.target.value})}><option>নগদ</option><option>ব্যাংক</option><option>bKash</option><option>Nagad</option><option>Rocket</option><option>অন্যান্য</option></select></label>
        <label>{lang === 'bn' ? 'লেনদেন নম্বর' : 'Transaction reference'}<input value={expense.transaction_reference} onChange={(e)=>setExpense({...expense,transaction_reference:e.target.value})}/></label>
        <label>{lang === 'bn' ? 'রসিদ/ভাউচার নম্বর' : 'Receipt/voucher number'}<input value={expense.receipt_reference} onChange={(e)=>setExpense({...expense,receipt_reference:e.target.value})}/></label>
        <label>{t.description}<textarea required value={expense.description} onChange={(e)=>setExpense({...expense,description:e.target.value})}/></label><button className="primary" disabled={busy}>{t.save}</button>
      </form><Records rows={rows.expenses} render={(r)=><><b>৳ {money(Number(r.amount_bdt))}</b><span>{r.category} · {r.spent_on} · {r.paid_to_name || '—'}</span><small>{[r.paid_to_phone,r.paid_to_address,r.payment_method,r.transaction_reference,r.receipt_reference,r.description].filter(Boolean).join(' · ')}</small></> } empty={t.empty}/>
    </div>}

    {admin && tab === 'beneficiaries' && <div className="module-panel"><h3>{t.addBeneficiary}</h3>
      <form onSubmit={(e)=>{e.preventDefault();insert('beneficiaries',{...beneficiary},()=>setBeneficiary({beneficiary_code:'',area:'',support_type:'food',support_date:today(),notes:''}))}}>
        <label>{t.code}<input required value={beneficiary.beneficiary_code} onChange={(e)=>setBeneficiary({...beneficiary,beneficiary_code:e.target.value})}/></label>
        <label>{t.area}<input value={beneficiary.area} onChange={(e)=>setBeneficiary({...beneficiary,area:e.target.value})}/></label>
        <label>{t.support}<select value={beneficiary.support_type} onChange={(e)=>setBeneficiary({...beneficiary,support_type:e.target.value})}>{supportTypes.map((v)=><option key={v} value={v}>{t[v]}</option>)}</select></label>
        <label>{t.date}<input type="date" value={beneficiary.support_date} onChange={(e)=>setBeneficiary({...beneficiary,support_date:e.target.value})}/></label>
        <label>{t.note}<textarea value={beneficiary.notes} onChange={(e)=>setBeneficiary({...beneficiary,notes:e.target.value})}/></label><button className="primary" disabled={busy}>{t.save}</button>
      </form><Records rows={rows.beneficiaries} render={(r)=><><b>{r.beneficiary_code}</b><span>{r.area || '—'} · {t[r.support_type] || r.support_type}</span><small>{r.support_date} · {r.notes}</small></> } empty={t.empty}/>
    </div>}

    {admin && tab === 'activities' && <div className="module-panel"><h3>{t.addActivity}</h3>
      <form onSubmit={(e)=>{e.preventDefault();insert('activities',{...activity},()=>setActivity({title_bn:'',title_en:'',details_bn:'',details_en:'',activity_date:today(),published:true}))}}>
        <label>{t.titleBn}<input required value={activity.title_bn} onChange={(e)=>setActivity({...activity,title_bn:e.target.value})}/></label>
        <label>{t.titleEn}<input value={activity.title_en} onChange={(e)=>setActivity({...activity,title_en:e.target.value})}/></label>
        <label>{t.detailsBn}<textarea value={activity.details_bn} onChange={(e)=>setActivity({...activity,details_bn:e.target.value})}/></label>
        <label>{t.detailsEn}<textarea value={activity.details_en} onChange={(e)=>setActivity({...activity,details_en:e.target.value})}/></label>
        <label>{t.date}<input type="date" value={activity.activity_date} onChange={(e)=>setActivity({...activity,activity_date:e.target.value})}/></label>
        <label className="check-label"><input type="checkbox" checked={activity.published} onChange={(e)=>setActivity({...activity,published:e.target.checked})}/>{t.publish}</label><button className="primary" disabled={busy}>{t.save}</button>
      </form><Records rows={rows.activities} render={(r)=><><b>{lang==='bn' ? r.title_bn : (r.title_en || r.title_bn)}</b><span>{r.activity_date} · {r.published ? 'Published' : 'Draft'}</span><small>{lang==='bn' ? r.details_bn : r.details_en}</small></> } empty={t.empty}/>
    </div>}

    {admin && tab === 'volunteers' && <div className="module-panel"><h3>{t.addVolunteer}</h3>
      <form onSubmit={(e)=>{e.preventDefault();insert('volunteers',{...volunteer},()=>setVolunteer({full_name:'',contact_phone:'',area:'',availability:''}))}}>
        <label>{t.name}<input required value={volunteer.full_name} onChange={(e)=>setVolunteer({...volunteer,full_name:e.target.value})}/></label>
        <label>{t.phone}<input value={volunteer.contact_phone} onChange={(e)=>setVolunteer({...volunteer,contact_phone:e.target.value})}/></label>
        <label>{t.area}<input value={volunteer.area} onChange={(e)=>setVolunteer({...volunteer,area:e.target.value})}/></label>
        <label>{t.availability}<input value={volunteer.availability} onChange={(e)=>setVolunteer({...volunteer,availability:e.target.value})}/></label><button className="primary" disabled={busy}>{t.save}</button>
      </form><Records rows={rows.volunteers} render={(r)=><><b>{r.full_name}</b><span>{r.contact_phone || '—'} · {r.area || '—'}</span><small>{r.availability}</small></> } empty={t.empty}/>
    </div>}

    {admin && tab === 'members' && <div className="module-panel"><h3>{t.members}</h3>
      <div className="record-list">{members.map((m)=><article className="record member-record" key={m.id}><div><b>{m.display_name || '—'}</b><small>{m.phone || '—'}</small></div><strong>{m.role}</strong>{superAdmin && m.role !== 'super_admin' && <button className="outline small" onClick={()=>changeRole(m,m.role==='admin'?'member':'admin')}>{m.role==='admin'?t.demote:t.promote}</button>}</article>)}{!members.length&&<p className="hint">{t.empty}</p>}</div>{!superAdmin&&<p className="hint">{t.superOnly}</p>}
    </div>}
    {message && <p className="notice" role="status">{message}</p>}
  </section>
}

function Records({ rows = [], render, empty }) {
  return <div className="record-list">{(rows || []).map((row)=><article className="record" key={row.id}>{render(row)}</article>)}{!rows?.length&&<p className="hint">{empty}</p>}</div>
}
