import { useEffect, useState } from 'react'

const words = {
  bn: {
    title: 'যোগাযোগ করুন', intro: 'প্রশ্ন, অভিযোগ, পরামর্শ বা সহায়তার আবেদন পাঠান।', call: 'ফোন করুন', whatsapp: 'WhatsApp করুন',
    name: 'আপনার নাম', phone: 'মোবাইল নম্বর', email: 'ইমেইল (ঐচ্ছিক)',
    category: 'যোগাযোগের ধরন', general: 'সাধারণ যোগাযোগ', complaint: 'অভিযোগ',
    suggestion: 'পরামর্শ', aid_request: 'সহায়তার আবেদন', volunteer: 'স্বেচ্ছাসেবক হতে চাই',
    subject: 'বিষয়', body: 'বিস্তারিত লিখুন', send: 'বার্তা পাঠান',
    sent: 'আপনার বার্তা ফাউন্ডেশনে জমা হয়েছে। প্রয়োজনে অ্যাডমিন আপনার দেওয়া যোগাযোগ মাধ্যমে উত্তর দেবেন।',
    needContact: 'মোবাইল নম্বর অথবা ইমেইল—অন্তত একটি দিন।',
    mine: 'আমার পাঠানো বার্তা', inbox: 'যোগাযোগ ইনবক্স', empty: 'এখনো কোনো বার্তা নেই।',
    refresh: 'রিফ্রেশ', status: 'অবস্থা', reply: 'উত্তর লিখুন', sendReply: 'উত্তর পাঠান',
    new: 'নতুন', in_progress: 'প্রক্রিয়াধীন', replied: 'উত্তর দেওয়া হয়েছে', resolved: 'সমাধান হয়েছে',
    created: 'পাঠানোর সময়', error: 'বার্তা পাঠানো যায়নি। আবার চেষ্টা করুন।',
    replySaved: 'উত্তর সংরক্ষণ হয়েছে।', noSupabase: 'যোগাযোগ ব্যবস্থা এখন সংযুক্ত নয়।',
    privacy: 'আপনার যোগাযোগের তথ্য শুধু ফাউন্ডেশনের অনুমোদিত অ্যাডমিন দেখতে পারবেন।',
  },
  en: {
    title: 'Contact us', intro: 'Send a question, complaint, suggestion, or request for assistance.', call: 'Call us', whatsapp: 'WhatsApp us',
    name: 'Your name', phone: 'Mobile number', email: 'Email (optional)',
    category: 'Contact type', general: 'General enquiry', complaint: 'Complaint',
    suggestion: 'Suggestion', aid_request: 'Request for assistance', volunteer: 'Volunteer',
    subject: 'Subject', body: 'Message details', send: 'Send message',
    sent: 'Your message has been sent to the Foundation. An admin may reply using your contact details.',
    needContact: 'Please provide either a mobile number or an email address.',
    mine: 'My messages', inbox: 'Contact inbox', empty: 'No messages yet.',
    refresh: 'Refresh', status: 'Status', reply: 'Write a reply', sendReply: 'Send reply',
    new: 'New', in_progress: 'In progress', replied: 'Replied', resolved: 'Resolved',
    created: 'Sent', error: 'Could not send the message. Please try again.',
    replySaved: 'Reply saved.', noSupabase: 'Contact service is not connected yet.',
    privacy: 'Your contact details are visible only to authorised Foundation admins.',
  },
}

const categories = ['general', 'complaint', 'suggestion', 'aid_request', 'volunteer']
const statuses = ['new', 'in_progress', 'replied', 'resolved']

export default function Contact({ supabase, user, profile, lang = 'bn' }) {
  const t = words[lang] || words.bn
  const admin = ['admin', 'super_admin'].includes(profile?.role)
  const [form, setForm] = useState({ sender_name: profile?.display_name || '', sender_phone: profile?.phone || '', sender_email: user?.email || '', category: 'general', subject: '', message: '' })
  const [rows, setRows] = useState([])
  const [busy, setBusy] = useState(false)
  const [notice, setNotice] = useState('')
  const [replies, setReplies] = useState({})

  useEffect(() => {
    setForm((old) => ({ ...old, sender_name: old.sender_name || profile?.display_name || '', sender_phone: old.sender_phone || profile?.phone || '', sender_email: old.sender_email || user?.email || '' }))
  }, [profile?.display_name, profile?.phone, user?.email])

  useEffect(() => { loadMessages() }, [user?.id, admin])

  async function loadMessages() {
    if (!supabase || !user?.id) { setRows([]); return }
    let query = supabase.from('contact_messages').select('id,sender_id,sender_name,sender_phone,sender_email,category,subject,message,status,admin_reply,created_at,replied_at')
      .order('created_at', { ascending: false }).limit(50)
    if (!admin) query = query.eq('sender_id', user.id)
    const { data, error } = await query
    if (!error) setRows(data || [])
  }

  async function submitMessage(event) {
    event.preventDefault()
    setNotice('')
    if (!supabase) { setNotice(t.noSupabase); return }
    if (!form.sender_phone.trim() && !form.sender_email.trim()) { setNotice(t.needContact); return }
    setBusy(true)
    const payload = {
      ...form,
      sender_id: user?.id || null,
      sender_name: form.sender_name.trim(),
      sender_phone: form.sender_phone.trim() || null,
      sender_email: form.sender_email.trim() || null,
      subject: form.subject.trim(),
      message: form.message.trim(),
    }
    const { error } = await supabase.from('contact_messages').insert(payload)
    setBusy(false)
    if (error) { setNotice(error.message || t.error); return }
    setForm((old) => ({ ...old, subject: '', message: '' }))
    setNotice(t.sent)
    await loadMessages()
  }

  async function updateMessage(id, patch) {
    setNotice('')
    const { error } = await supabase.from('contact_messages').update(patch).eq('id', id)
    if (error) { setNotice(error.message); return }
    await loadMessages()
    setNotice(t.replySaved)
  }

  return (
    <section className="contact-card">
      <div className="contact-heading">
        <div><span className="eyebrow">SHAHERA FOUNDATION</span><h2>{t.title}</h2><p>{t.intro}</p></div>
      </div>
      <div className="contact-actions"><a href="tel:+8801845860707">{t.call}: +8801845860707</a><a href="https://wa.me/8801845860707" target="_blank" rel="noreferrer">{t.whatsapp}</a></div>
      <form className="contact-form" onSubmit={submitMessage}>
        <label>{t.name}<input required minLength={2} maxLength={120} value={form.sender_name} onChange={(e) => setForm({ ...form, sender_name: e.target.value })} /></label>
        <label>{t.phone}<input type="tel" maxLength={40} value={form.sender_phone} onChange={(e) => setForm({ ...form, sender_phone: e.target.value })} /></label>
        <label>{t.email}<input type="email" maxLength={254} value={form.sender_email} onChange={(e) => setForm({ ...form, sender_email: e.target.value })} /></label>
        <label>{t.category}<select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>{categories.map((c) => <option key={c} value={c}>{t[c]}</option>)}</select></label>
        <label className="contact-wide">{t.subject}<input required minLength={2} maxLength={180} value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} /></label>
        <label className="contact-wide">{t.body}<textarea required minLength={5} maxLength={5000} rows={4} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} /></label>
        <button className="primary" disabled={busy}>{busy ? '…' : t.send}</button>
      </form>
      <p className="contact-privacy">{t.privacy}</p>
      {notice && <p className="notice" role="status">{notice}</p>}

      {user?.id && (
        <div className="contact-history">
          <div className="section-heading"><h3>{admin ? t.inbox : t.mine}</h3><button className="outline small" onClick={loadMessages}>{t.refresh}</button></div>
          <div className="record-list">
            {rows.map((row) => (
              <article className="record contact-record" key={row.id}>
                <div className="contact-record-top"><b>{row.subject}</b><span className="status-pill">{t[row.status] || row.status}</span></div>
                <span>{t[row.category] || row.category} · {new Date(row.created_at).toLocaleString(lang === 'bn' ? 'bn-BD' : 'en-US')}</span>
                {admin && <small>{row.sender_name} · {row.sender_phone || row.sender_email || '—'}</small>}
                <p>{row.message}</p>
                {row.admin_reply && <div className="contact-reply"><b>{lang === 'bn' ? 'ফাউন্ডেশনের উত্তর' : 'Foundation reply'}</b><p>{row.admin_reply}</p></div>}
                {admin && (
                  <div className="contact-admin-tools">
                    <label>{t.status}<select value={row.status} onChange={(e) => updateMessage(row.id, { status: e.target.value })}>{statuses.map((s) => <option key={s} value={s}>{t[s]}</option>)}</select></label>
                    <label>{t.reply}<textarea rows={2} value={replies[row.id] ?? row.admin_reply ?? ''} onChange={(e) => setReplies({ ...replies, [row.id]: e.target.value })} /></label>
                    <button className="primary small" disabled={!(replies[row.id] ?? row.admin_reply ?? '').trim()} onClick={() => updateMessage(row.id, { admin_reply: (replies[row.id] ?? row.admin_reply).trim(), replied_by: user.id, replied_at: new Date().toISOString(), status: 'replied' })}>{t.sendReply}</button>
                  </div>
                )}
              </article>
            ))}
            {!rows.length && <p className="hint">{t.empty}</p>}
          </div>
        </div>
      )}
    </section>
  )
}
