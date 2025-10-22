import { useState } from 'react'
import AboutMe from './AboutMe'
import Experiences from './Experiences'
import Recommended from './Recommended'

export default function Tabs(){
  const [active, setActive] = useState('about')
  const tabs = [
    {id: 'about', label: 'About Me'},
    {id: 'experiences', label: 'Experiences'},
    {id: 'recommended', label: 'Recommended'},
  ]

  return (
    <div className="bg-gray-800 p-6 rounded-2xl shadow-lg">
      <div className="flex gap-4 mb-4">
        {tabs.map(t => (
          <button key={t.id} onClick={() => setActive(t.id)} className={`px-4 py-2 rounded-lg ${active===t.id? 'bg-gray-700':'bg-gray-900'}`}>
            {t.label}
          </button>
        ))}
      </div>

      <div className="bg-gray-900 p-4 rounded-lg min-h-[140px]">
        {active==='about' && <AboutMe />}
        {active==='experiences' && <Experiences />}
        {active==='recommended' && <Recommended />}
      </div>
    </div>
  )
}
