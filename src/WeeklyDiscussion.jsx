import { useEffect, useState } from 'react'

export default function WeeklyDiscussion({ supabase, user, isAdmin, lang }) {
  const bn = lang === 'bn'
  const [items, setItems] = useState([])
  const [name, setName] = useState('')
  const [topic, setTopic] = useState('')
  const [date, setDate] = useState('')
  const [busy, setBusy] = useState(false)
  const [notice, setNotice] = useState('')

  async function load() {
    if (!supabase) return
    const { data, error } = await supabase.from('weekly_discussion_speakers')
      .select('id,speaker_name,discussion_topic,session_date,display_order,is_active')
      .eq('is_active', true)
      .order('display_order', { ascending: true })
      .order('created_at', { ascending: true })
    if (error) setNotice(error.message)
    else setItems(data || [])
  }
  useEffect(() => { load() }, [supabase])

  async function addSpeaker(e) {
    e.preventDefault()
    if (!isAdmin || !name.trim() || !topic.trim()) return
    setBusy(true); setNotice('')
    const { error } = await supabase.from('weekly_discussion_speakers').insert({
      speaker_name: name.trim(), discussion_topic: topic.trim(),
      session_date: date || null, display_order: items.length, created_by: user?.id || null,
    })
    if (error) setNotice(error.message)
    else { setName(''); setTopic(''); setDate(''); setNotice(bn ? 'আলোচক যুক্ত হয়েছে।' : 'Speaker added.'); await load() }
    setBusy(false)
  }

  async function removeSpeaker(id) {
    const { error } = await supabase.from('weekly_discussion_speakers').update({ is_active: false }).eq('id', id)
    if (error) setNotice(error.message)
    else await load()
  }

  return <section className="weekly-discussion">
    <div className="weekly-discussion-head"><div><span className="pinned-tag">{bn ? 'সাপ্তাহিক খাদ্য বিতরণ কর্মসূচি' : 'WEEKLY FOOD DISTRIBUTION'}</span><h3>{bn ? 'আলোচক ও আলোচনার বিষয়' : 'Guest Speakers & Discussion Topics'}</h3></div><span className="discussion-pin">📌</span></div>
    {items.length ? <div className="speaker-list">{items.map((item, index) => <article className="speaker-item" key={item.id}>
      <span className="speaker-number">{index + 1}</span><div className="speaker-detail"><strong>{item.speaker_name}</strong><p>{item.discussion_topic}</p>{item.session_date && <small>{new Date(item.session_date + 'T00:00:00').toLocaleDateString(bn ? 'bn-BD' : 'en-US')}</small>}</div>
      {isAdmin && <button type="button" className="outline small" onClick={() => removeSpeaker(item.id)}>{bn ? 'বাদ দিন' : 'Remove'}</button>}
    </article>)}</div> : <p className="hint">{bn ? 'আলোচকের নাম ও আলোচনার বিষয় শিগগির যুক্ত করা হবে।' : 'Speaker names and discussion topics will be added soon.'}</p>}
    {isAdmin && <form className="speaker-form" onSubmit={addSpeaker}>
      <h4>{bn ? 'নতুন আলোচক যোগ করুন (একাধিক যোগ করা যাবে)' : 'Add a speaker (you can add multiple)'}</h4>
      <label>{bn ? 'আলোচকের নাম' : 'Speaker name'}<input required minLength={2} value={name} onChange={e => setName(e.target.value)} /></label>
      <label>{bn ? 'আলোচনার বিষয়' : 'Discussion topic'}<input required minLength={2} value={topic} onChange={e => setTopic(e.target.value)} /></label>
      <label>{bn ? 'আলোচনার তারিখ (ঐচ্ছিক)' : 'Discussion date (optional)'}<input type="date" value={date} onChange={e => setDate(e.target.value)} /></label>
      <button className="primary" disabled={busy}>{busy ? (bn ? 'যোগ হচ্ছে…' : 'Adding…') : (bn ? 'আলোচক যোগ করুন' : 'Add speaker')}</button>
    </form>}
    {notice && <p className="notice" role="status">{notice}</p>}
  </section>
}
