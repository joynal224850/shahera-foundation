import { useEffect, useMemo, useState } from 'react'
import { createClient } from '@supabase/supabase-js'
import Management from './Management.jsx'
import Market from './Market.jsx'
import Contact from './Contact.jsx'
import WeeklyDiscussion from './WeeklyDiscussion.jsx'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY
const supabase = supabaseUrl && supabaseKey ? createClient(supabaseUrl, supabaseKey) : null

const copy = {
  bn: {
    tagline: 'মানবতার সেবায়, মানুষের পাশে।',
    welcome: 'শাহেরা ফাউন্ডেশনে স্বাগতম',
    signIn: 'লগইন', signUp: 'নিবন্ধন', name: 'পূর্ণ নাম', email: 'ইমেইল', phone: 'মোবাইল নম্বর',
    password: 'পাসওয়ার্ড', submitIn: 'লগইন করুন', submitUp: 'নিবন্ধন করুন',
    signOut: 'লগআউট', dashboard: 'সদস্য ড্যাশবোর্ড', status: 'সদস্য অবস্থা',
    limited: 'সাধারণ সদস্য — সীমিত সুবিধা', approved: 'অনুমোদিত সদস্য',
    pending: 'অ্যাডমিন চাইলে অনুমোদন দিতে পারবেন। অনুমোদন না থাকলেও সাধারণ সুবিধা ব্যবহার করা যাবে।',
    admin: 'সদস্য ব্যবস্থাপনা', approve: 'অনুমোদন দিন', revoke: 'অনুমোদন বাতিল',
    members: 'নিবন্ধিত সদস্য', role: 'ভূমিকা', noMembers: 'এখনো কোনো সদস্য পাওয়া যায়নি।',
    setup: 'Supabase সংযোগের জন্য .env ফাইলে VITE_SUPABASE_URL ও VITE_SUPABASE_PUBLISHABLE_KEY দিন।',
    mission: 'সহযোগিতা • স্বচ্ছ হিসাব • সামাজিক উন্নয়ন',
    pinnedTitle: 'সাপ্তাহিক আলোচনা পর্ব',
    pinnedDesc: 'প্রতি সপ্তাহে যেদিন খাদ্য বিতরণ করা হবে, সেদিন একজন আমন্ত্রিত আলোচক উপস্থিত থাকবেন। তিনি মানবতা, সমাজসেবা ও মানুষের কল্যাণ নিয়ে সংক্ষিপ্ত আলোচনা করবেন।',
    pinnedTag: 'হোম পেইজে পিন করা ঘোষণা',
    activities: 'কার্যক্রম', donations: 'অনুদান', expenses: 'ব্যয়', beneficiaries: 'সহায়তাপ্রাপ্ত',
    demoNote: 'এই প্রাথমিক সংস্করণে কার্যক্রমের সারাংশ দেখানো হচ্ছে। আর্থিক লেনদেন ও APK এখনো যুক্ত হয়নি।',
    error: 'অনুরোধ সম্পন্ন হয়নি। তথ্য যাচাই করে আবার চেষ্টা করুন।',
    checkEmail: 'নিবন্ধন সফল হলে ইমেইল যাচাই করতে হতে পারে।',
    emailRequired: 'ইমেইল ও পাসওয়ার্ড দিয়ে আপাতত অ্যাকাউন্ট খুলুন। মোবাইল নম্বর প্রোফাইলে সংরক্ষিত হবে।',
    loading: 'লোড হচ্ছে…', language: 'English', settings: 'সেটিংস',
    memberType: 'সাধারণ সদস্য', adminType: 'অ্যাডমিন আবেদন', adminRequestNote: 'অ্যাডমিন আবেদন করলে প্রধান অ্যাডমিন যাচাই করবেন। অনুমোদনের আগে সাধারণ সদস্য হিসেবেই অ্যাকাউন্ট থাকবে.', adminRequests: 'অ্যাডমিন হওয়ার আবেদন', noAdminRequests: 'কোনো অপেক্ষমাণ আবেদন নেই।', acceptAdmin: 'অ্যাডমিন অনুমোদন', rejectAdmin: 'প্রত্যাখ্যান', requestPending: 'অপেক্ষমাণ',
  },
  en: {
    tagline: 'Serving humanity, standing beside people.',
    welcome: 'Welcome to Shahera Foundation',
    signIn: 'Sign in', signUp: 'Register', name: 'Full name', email: 'Email', phone: 'Mobile number',
    password: 'Password', submitIn: 'Sign in', submitUp: 'Create account',
    signOut: 'Sign out', dashboard: 'Member dashboard', status: 'Membership status',
    limited: 'Regular member — limited access', approved: 'Approved member',
    pending: 'An admin may approve your membership. Basic access remains available without approval.',
    admin: 'Member management', approve: 'Approve', revoke: 'Revoke approval',
    members: 'Registered members', role: 'Role', noMembers: 'No members found yet.',
    setup: 'Add VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY to your .env file.',
    mission: 'Community support • Transparent accounts • Social development',
    pinnedTitle: 'Weekly Discussion Session',
    pinnedDesc: 'Every week, on the food distribution day, a guest speaker will join us for a short discussion about humanity, community service, and people’s well-being.',
    pinnedTag: 'Pinned homepage announcement',
    activities: 'Activities', donations: 'Donations', expenses: 'Expenses', beneficiaries: 'People supported',
    demoNote: 'This first version shows a dashboard summary. Financial transactions and the Android APK are not connected yet.',
    error: 'The request could not be completed. Check the details and try again.',
    checkEmail: 'You may need to verify your email after registration.',
    emailRequired: 'For now, create an account with email and password. Your mobile number will be saved in your profile.',
    loading: 'Loading…', language: 'বাংলা', settings: 'Settings',
    memberType: 'Regular member', adminType: 'Admin application', adminRequestNote: 'The Super Admin will review admin applications. Your account remains a regular member until approved.', adminRequests: 'Admin role applications', noAdminRequests: 'No pending applications.', acceptAdmin: 'Approve as admin', rejectAdmin: 'Reject', requestPending: 'Pending',
  },
}

function App() {
  const [lang, setLang] = useState(() => localStorage.getItem('shahera-language') === 'en' ? 'en' : 'bn')
  const [settingsOpen, setSettingsOpen] = useState(false)
  const t = copy[lang]

  useEffect(() => {
    localStorage.setItem('shahera-language', lang)
    document.documentElement.lang = lang
  }, [lang])
  const [session, setSession] = useState(null)
  const [profile, setProfile] = useState(null)
  const [approved, setApproved] = useState(false)
  const [members, setMembers] = useState([])
  const [approvals, setApprovals] = useState({})
  const [adminRequests, setAdminRequests] = useState([])
  const [mode, setMode] = useState('signin')
  const [recoveryMode, setRecoveryMode] = useState(false)
  const [signupKind, setSignupKind] = useState('member')
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '' })
  const [message, setMessage] = useState('')
  const [busy, setBusy] = useState(false)
  const [loading, setLoading] = useState(true)

  const isAdmin = profile?.role === 'admin' || profile?.role === 'super_admin'
  const isSuperAdmin = profile?.role === 'super_admin'

  useEffect(() => {
    if (!supabase) { setLoading(false); return }
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session)
      setLoading(false)
    })
    const { data: listener } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession)
      if (_event === 'PASSWORD_RECOVERY') setRecoveryMode(true)
    })
    return () => listener.subscription.unsubscribe()
  }, [])

  useEffect(() => {
    if (session?.user) loadProfile()
    else { setProfile(null); setApproved(false); setMembers([]) }
  }, [session?.user?.id])

  async function loadProfile() {
    if (!supabase || !session?.user) return
    const [{ data: ownProfile }, { data: ownApproval }] = await Promise.all([
      supabase.from('profiles').select('id, display_name, role, phone, created_at').eq('id', session.user.id).maybeSingle(),
      supabase.from('membership_approvals').select('approved').eq('user_id', session.user.id).maybeSingle(),
    ])
    setProfile(ownProfile)
    setApproved(Boolean(ownApproval?.approved) || ['admin', 'super_admin'].includes(ownProfile?.role))
  }

  useEffect(() => {
    if (isAdmin) loadMembers()
  }, [isAdmin])

  async function loadMembers() {
    const { data: rows, error } = await supabase.from('profiles')
      .select('id, display_name, role, phone, created_at')
      .order('created_at', { ascending: false })
    if (error) { setMessage(error.message); return }
    const ids = (rows || []).map((row) => row.id)
    const { data: roleRequests } = await supabase.from('admin_role_requests').select('id,user_id,status,requested_at').eq('status', 'pending').order('requested_at', { ascending: true })
    const requestIds = (roleRequests || []).map((r) => r.user_id)
    setAdminRequests((rows || []).filter((row) => requestIds.includes(row.id)).map((row) => ({ ...row, request: roleRequests.find((r) => r.user_id === row.id) })))
    const { data: flags } = ids.length
      ? await supabase.from('membership_approvals').select('user_id, approved').in('user_id', ids)
      : { data: [] }
    const map = Object.fromEntries((flags || []).map((item) => [item.user_id, item.approved]))
    setMembers(rows || [])
    setApprovals(map)
  }

  async function submitAuth(event) {
    event.preventDefault()
    setMessage('')
    if (!supabase) { setMessage(t.setup); return }
    setBusy(true)
    try {
      if (mode === 'forgot') {
        const { error } = await supabase.auth.resetPasswordForEmail(form.email.trim(), { redirectTo: window.location.origin })
        if (error) throw error
        setMessage(lang === 'bn' ? 'পাসওয়ার্ড পরিবর্তনের লিংক আপনার ইমেইলে পাঠানো হয়েছে। ইনবক্স ও স্প্যাম ফোল্ডার দেখুন।' : 'A password reset link has been sent. Check your inbox and spam folder.')
      } else if (recoveryMode || mode === 'reset') {
        const { error } = await supabase.auth.updateUser({ password: form.password })
        if (error) throw error
        await supabase.auth.signOut()
        setRecoveryMode(false)
        setMode('signin')
        setForm({ ...form, password: '' })
        setMessage(lang === 'bn' ? 'নতুন পাসওয়ার্ড সেট হয়েছে। এখন নতুন পাসওয়ার্ড দিয়ে লগইন করুন।' : 'Your new password is set. Sign in with it now.')
      } else if (mode === 'signup') {
        const { error } = await supabase.auth.signUp({
          email: form.email.trim(),
          password: form.password,
          options: { data: { display_name: form.name.trim(), phone: form.phone.trim(), requested_role: signupKind === 'admin' ? 'admin' : 'member' } },
        })
        if (error) throw error
        setMessage(t.checkEmail)
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email: form.email.trim(),
          password: form.password,
        })
        if (error) throw error
      }
    } catch (error) {
      setMessage(error.message || t.error)
    } finally { setBusy(false) }
  }

  async function reviewAdminRequest(member, approveRequest) {
    setMessage('')
    if (!isSuperAdmin) return
    if (approveRequest) {
      const { error: roleError } = await supabase.rpc('set_foundation_member_role', { target_user_id: member.id, new_role: 'admin' })
      if (roleError) { setMessage(roleError.message); return }
    }
    const { error } = await supabase.from('admin_role_requests').update({ status: approveRequest ? 'approved' : 'rejected', reviewed_by: session.user.id, reviewed_at: new Date().toISOString() }).eq('user_id', member.id)
    if (error) { setMessage(error.message); return }
    await loadMembers()
    setMessage(lang === 'bn' ? (approveRequest ? 'অ্যাডমিন আবেদন অনুমোদিত হয়েছে।' : 'আবেদন প্রত্যাখ্যান করা হয়েছে।') : (approveRequest ? 'Admin application approved.' : 'Application rejected.'))
  }

  async function changeApproval(member, nextApproved) {
    setMessage('')
    const payload = {
      user_id: member.id,
      approved: nextApproved,
      approved_by: nextApproved ? session.user.id : null,
      approved_at: nextApproved ? new Date().toISOString() : null,
      updated_at: new Date().toISOString(),
    }
    const { error } = await supabase.from('membership_approvals').upsert(payload, { onConflict: 'user_id' })
    if (error) { setMessage(error.message); return }
    await loadMembers()
    if (member.id === session.user.id) await loadProfile()
  }

  async function signOut() {
    await supabase.auth.signOut()
  }

  const stats = useMemo(() => [
    [t.activities, '—'], [t.donations, '৳ —'], [t.expenses, '৳ —'], [t.beneficiaries, '—'],
  ], [t])

  if (loading) return <main className="center"><p>{t.loading}</p></main>

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="#" aria-label="Shahera Foundation home">
          <span className="brand-mark">শ</span>
          <span><strong>শাহেরা ফাউন্ডেশন</strong><small>SHAHERA FOUNDATION</small></span>
        </a>
        <div className="topbar-actions"><button className="settings-button" onClick={() => setSettingsOpen(!settingsOpen)} aria-expanded={settingsOpen}>⚙ {t.settings}</button><button className="language" onClick={() => setLang(lang === 'bn' ? 'en' : 'bn')}>{t.language}</button></div>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow">SHAHERA FOUNDATION</span>
          <h1>{t.welcome}</h1>
          <p>{t.tagline}</p>
          <div className="hero-line" />
          <p className="mission">{t.mission}</p>
        </div>
        <div className="hero-art" aria-hidden="true"><span>শ</span><i>♥</i></div>
      </section>

      <section className="pinned-announcement" aria-label={t.pinnedTitle}>
        <div className="pinned-icon">📌</div>
        <div className="pinned-copy"><span className="pinned-tag">{t.pinnedTag}</span><h2>{t.pinnedTitle}</h2><p>{t.pinnedDesc}</p></div>
      </section>

      <WeeklyDiscussion supabase={supabase} user={session?.user || null} isAdmin={isAdmin} lang={lang} />

      {!session || recoveryMode ? (
        <section className="auth-card">
          {!recoveryMode && mode !== 'forgot' && <div className="tabs">
            <button className={mode === 'signin' ? 'active' : ''} onClick={() => { setMode('signin'); setMessage('') }}>{t.signIn}</button>
            <button className={mode === 'signup' ? 'active' : ''} onClick={() => { setMode('signup'); setMessage('') }}>{t.signUp}</button>
          </div>}
          {(mode === 'forgot' || recoveryMode) && <div className="section-heading"><h2>{recoveryMode ? (lang === 'bn' ? 'নতুন পাসওয়ার্ড দিন' : 'Set a new password') : (lang === 'bn' ? 'পাসওয়ার্ড রিসেট' : 'Reset password')}</h2></div>}
          <form onSubmit={submitAuth}>
            {mode === 'signup' && <>
              <div className="tabs signup-kind">
                <button type="button" className={signupKind === 'member' ? 'active' : ''} onClick={() => setSignupKind('member')}>{t.memberType}</button>
                <button type="button" className={signupKind === 'admin' ? 'active' : ''} onClick={() => setSignupKind('admin')}>{t.adminType}</button>
              </div>
              {signupKind === 'admin' && <p className="hint">{t.adminRequestNote}</p>}
              <label>{t.name}<input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} autoComplete="name" /></label>
            </>}
            <label>{t.email}<input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} autoComplete="email" /></label>
            {mode === 'signup' && <label>{t.phone}<input type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} autoComplete="tel" placeholder="+8801XXXXXXXXX" /></label>}
            {mode !== 'forgot' && <label>{recoveryMode || mode === 'reset' ? (lang === 'bn' ? 'নতুন পাসওয়ার্ড' : 'New password') : t.password}<input required minLength={8} type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} autoComplete={mode === 'signup' || recoveryMode || mode === 'reset' ? 'new-password' : 'current-password'} /></label>}
            <button className="primary full" disabled={busy}>{busy ? t.loading : mode === 'forgot' ? (lang === 'bn' ? 'রিসেট লিংক পাঠান' : 'Send reset link') : recoveryMode || mode === 'reset' ? (lang === 'bn' ? 'নতুন পাসওয়ার্ড সংরক্ষণ' : 'Save new password') : mode === 'signup' ? t.submitUp : t.submitIn}</button>
          </form>
          {mode === 'signup' && <p className="hint">{t.emailRequired}</p>}
          {!recoveryMode && mode === 'signin' && <button type="button" className="text-link" onClick={() => { setMode('forgot'); setMessage('') }}>{lang === 'bn' ? 'পাসওয়ার্ড ভুলে গেছেন?' : 'Forgot password?'}</button>}
          {mode === 'forgot' && <button type="button" className="text-link" onClick={() => { setMode('signin'); setMessage('') }}>{lang === 'bn' ? 'লগইনে ফিরে যান' : 'Back to sign in'}</button>}
          {message && <p className="notice" role="status">{message}</p>}
        </section>
      ) : (
        <main className="content">
          <section className="welcome-card">
            <div><span className="eyebrow">{t.dashboard}</span><h2>{profile?.display_name || session.user.email}</h2><p>{t.status}: <strong>{approved ? t.approved : t.limited}</strong></p></div>
            <button className="outline" onClick={signOut}>{t.signOut}</button>
          </section>
          {!approved && <p className="notice soft">{t.pending}</p>}
          <section className="stats-grid">
            {stats.map(([label, value]) => <article className="stat-card" key={label}><span>{label}</span><strong>{value}</strong></article>)}
          </section>
          <Management supabase={supabase} user={session.user} profile={profile} lang={lang} />
          {isAdmin && <Market supabase={supabase} user={session.user} lang={lang} />}
          {isSuperAdmin && (
            <section className="admin-card">
              <div className="section-heading"><div><span className="eyebrow">{t.adminRequests}</span><h2>{t.adminRequests}</h2></div><button className="outline" onClick={loadMembers}>↻</button></div>
              <div className="member-list">
                {adminRequests.map((member) => <article className="member-row" key={member.id}>
                  <div className="avatar">{(member.display_name || '?').slice(0, 1)}</div>
                  <div className="member-info"><strong>{member.display_name || '—'}</strong><small>{member.phone || '—'}</small><small>{t.requestPending} · {new Date(member.request.requested_at).toLocaleDateString(lang === 'bn' ? 'bn-BD' : 'en-US')}</small></div>
                  <button className="primary small" onClick={() => reviewAdminRequest(member, true)}>{t.acceptAdmin}</button>
                  <button className="outline small" onClick={() => reviewAdminRequest(member, false)}>{t.rejectAdmin}</button>
                </article>)}
                {!adminRequests.length && <p className="hint">{t.noAdminRequests}</p>}
              </div>
            </section>
          )}
          {isAdmin && (
            <section className="admin-card">
              <div className="section-heading"><div><span className="eyebrow">{t.admin}</span><h2>{t.members}</h2></div><button className="outline" onClick={loadMembers}>↻</button></div>
              <div className="member-list">
                {members.map((member) => {
                  const memberApproved = approvals[member.id] || ['admin', 'super_admin'].includes(member.role)
                  return <article className="member-row" key={member.id}>
                    <div className="avatar">{(member.display_name || '?').slice(0, 1)}</div>
                    <div className="member-info"><strong>{member.display_name || '—'}</strong><small>{member.phone || '—'} · {member.role}</small><small>{memberApproved ? t.approved : t.limited}</small></div>
                    {member.role === 'super_admin' ? <span className="super-tag">Super Admin</span> :
                      <button className={memberApproved ? 'outline small' : 'primary small'} onClick={() => changeApproval(member, !memberApproved)}>{memberApproved ? t.revoke : t.approve}</button>}
                  </article>
                })}
                {!members.length && <p className="hint">{t.noMembers}</p>}
              </div>
              {isSuperAdmin && <p className="hint">Super Admin can later assign Admin roles. This first screen only manages member approval.</p>}
            </section>
          )}
          {message && <p className="notice" role="status">{message}</p>}
        </main>
      )}

      {settingsOpen && <main className="content settings-page"><section className="welcome-card"><div><span className="eyebrow">{t.settings}</span><h2>{t.settings}</h2><p>{lang === 'bn' ? 'ভাষা ও যোগাযোগের সুবিধা এখান থেকে ব্যবহার করুন।' : 'Manage language and contact options here.'}</p></div><button className="outline" onClick={() => setSettingsOpen(false)}>{lang === 'bn' ? 'বন্ধ করুন' : 'Close'}</button></section><Contact supabase={supabase} user={session?.user || null} profile={profile} lang={lang} /></main>}
      <footer><span>{t.tagline}</span><small>© Shahera Foundation</small></footer>
    </div>
  )
}

export default App