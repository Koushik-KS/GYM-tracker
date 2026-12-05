import { useEffect, useState } from 'react'
import {
  UserRound, Save, Target, Scale, Ruler, CalendarDays,
  ShieldCheck, SlidersHorizontal, CheckCircle2,
} from 'lucide-react'
import './Profile.css'

const STORAGE_KEY = 'gymtracker_profile_v1'
const defaults = {
  name: 'Koushik',
  goal: 'Build muscle',
  age: '',
  height: '',
  weight: '',
  calorieTarget: '2200',
  units: 'metric',
}

export default function Profile() {
  const [profile, setProfile] = useState(defaults)
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) setProfile({ ...defaults, ...JSON.parse(stored) })
    } catch {
      // Keep defaults if local profile data cannot be read.
    }
  }, [])

  function update(field, value) {
    setProfile(current => ({ ...current, [field]: value }))
    setSaved(false)
  }

  function saveProfile(event) {
    event.preventDefault()
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(profile))
      setSaved(true)
    } catch {
      setSaved(false)
    }
  }

  return (
    <main className="profile-page">
      <header className="profile-header">
        <div>
          <p className="profile-eyebrow">YOUR PERSONAL SPACE</p>
          <h1>My <span>Profile</span></h1>
          <p className="profile-subtitle">Manage your details and fitness preferences.</p>
        </div>
        <div className="profile-header-icon"><UserRound size={25} /></div>
      </header>

      <section className="profile-identity-card">
        <div className="profile-avatar"><UserRound size={30} /></div>
        <div className="profile-identity-copy"><h2>{profile.name.trim() || 'Your name'}</h2><p>GYM-tracker member</p></div>
        <span className="profile-local-badge"><ShieldCheck size={14} /> LOCAL PROFILE</span>
      </section>

      <form onSubmit={saveProfile} className="profile-layout">
        <section className="profile-card">
          <div className="profile-card-heading"><span><UserRound size={18}/></span><div><h2>Personal details</h2><p>Basic information for your profile.</p></div></div>
          <div className="profile-fields">
            <label className="profile-field profile-field-full"><span>Display name</span><input value={profile.name} onChange={e=>update('name',e.target.value)} placeholder="Your name" maxLength={60}/></label>
            <label className="profile-field"><span>Age</span><div className="profile-field-input"><CalendarDays size={16}/><input type="number" min="13" max="100" value={profile.age} onChange={e=>update('age',e.target.value)} placeholder="Years"/></div></label>
            <label className="profile-field"><span>Height</span><div className="profile-field-input"><Ruler size={16}/><input type="number" min="1" max="300" value={profile.height} onChange={e=>update('height',e.target.value)} placeholder="cm"/><small>cm</small></div></label>
            <label className="profile-field"><span>Current weight</span><div className="profile-field-input"><Scale size={16}/><input type="number" min="1" max="500" step=".1" value={profile.weight} onChange={e=>update('weight',e.target.value)} placeholder="kg"/><small>kg</small></div></label>
          </div>
        </section>

        <section className="profile-card">
          <div className="profile-card-heading"><span><Target size={18}/></span><div><h2>Fitness preferences</h2><p>Choose the direction of your journey.</p></div></div>
          <label className="profile-field profile-field-full"><span>Primary goal</span><select value={profile.goal} onChange={e=>update('goal',e.target.value)}><option>Build muscle</option><option>Lose fat</option><option>Maintain fitness</option><option>Improve endurance</option><option>Build healthy habits</option></select></label>
          <label className="profile-field profile-field-full profile-calorie-field"><span>Daily calorie target</span><div className="profile-field-input"><SlidersHorizontal size={16}/><input type="number" min="500" max="10000" step="50" value={profile.calorieTarget} onChange={e=>update('calorieTarget',e.target.value)} required/><small>kcal</small></div><small className="profile-help">This is saved in your local profile for now. Diary/Home integration will be connected in a later step.</small></label>
          <div className="profile-preference-note"><ShieldCheck size={17}/><p>Your details stay in this browser at this frontend stage. Account sync will be added with the backend.</p></div>
        </section>

        <div className="profile-save-row">
          {saved && <span className="profile-saved-message"><CheckCircle2 size={16}/> Profile saved in this browser</span>}
          <button type="submit" className="profile-save-button"><Save size={17}/> Save profile</button>
        </div>
      </form>
    </main>
  )
}
