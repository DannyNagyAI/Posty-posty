import React from 'react'
import {ChevronRight} from 'lucide-react'
import {choices,question} from './guide'
import './invitation.css'

function Ball(){
 return <svg className="toy-ball" aria-hidden="true" viewBox="0 0 152 116">
   <defs>
    <radialGradient id="ball-light" cx=".35" cy=".28" r=".7">
      <stop stopColor="#fff" stopOpacity=".45"/><stop offset=".52" stopColor="#fff" stopOpacity=".02"/>
      <stop offset=".8" stopColor="#b15029" stopOpacity=".06"/><stop offset="1" stopColor="#b15029" stopOpacity=".27"/>
    </radialGradient>
    <linearGradient id="ball-red" x2=".28" y2="1">
      <stop stopColor="#ff7865"/><stop offset="1" stopColor="#ff4c53"/>
    </linearGradient>
    <clipPath id="ball-edge"><circle cx="69" cy="55" r="48"/></clipPath>
   </defs>
   <ellipse cx="70" cy="105" rx="39" ry="5.8" fill="#be7424" opacity=".22"/>
   <g className="ball-roll">
    <g clipPath="url(#ball-edge)">
      <circle cx="69" cy="55" r="48" fill="#fffdf3"/>
      <path d="M56 34Q47 11 22 17L10 52Q30 30 56 34 M56 34C88 9 107 17 130 34L98 -2L67 -3Q52 16 56 34M56 34C82 46 102 73 96 107L130 74Q112 42 56 34" fill="url(#ball-red)"/>
      <path d="M56 34C48 46 47 86 76 108L30 99Q20 61 56 34" fill="#53b8fc"/>
      <path d="M56 34Q27 36 11 59L26 85Q25 52 56 34 M56 34Q82 22 122 39L123 59Q106 35 56 34" fill="#ffbf30"/>
      <circle cx="69" cy="55" r="48" fill="url(#ball-light)"/>
      <ellipse cx="56" cy="34" rx="13" ry="11" fill="#fffffc" transform="rotate(-20 56 34)"/>
      <ellipse cx="56" cy="34" rx="9" ry="7" fill="#ffe5c0" transform="rotate(-20 56 34)"/>
      <path d="M35 32Q39 25 46 22" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" opacity=".87"/>
      <circle cx="31" cy="40" r="2.6" fill="#fff" opacity=".9"/>
    </g>
   </g>
   <path d="M118 22l6 -9m2 20 12 -5M13 68l-7 2" stroke="#f6a02c" strokeWidth="5" strokeLinecap="round"/>
 </svg>
}
function Cloud(){
 return <svg className="toy-cloud" aria-hidden="true" viewBox="0 0 152 116">
   <defs>
    <linearGradient id="puffy-cloud" x2="0" y2="1">
     <stop stopColor="#fff"/><stop offset=".44" stopColor="#fffefe"/><stop offset=".86" stopColor="#eceaff"/><stop offset="1" stopColor="#b6aff6"/>
    </linearGradient>
    <radialGradient id="luna" cx=".34" cy=".32" r=".66">
     <stop stopColor="#fff994"/><stop offset=".72" stopColor="#ffda64"/><stop offset="1" stopColor="#ffae49"/>
    </radialGradient>
   </defs>
   <ellipse cx="80" cy="103" rx="45" ry="6" fill="#7055bc" opacity=".17"/>
   <g className="dozing">
    <path d="M101 6C110 5 99 15 100 24Q101 47 124 48Q137 47 130 56C105 90 55 65 67 30Q75 8 101 6" fill="url(#luna)"/>
    <path d="M80 24q4 -6 11 -9" fill="none" stroke="#fff9cd" strokeWidth="5" strokeLinecap="round"/>
    <path d="M42 100C7 101 7 55 33 55C37 21 86 15 97 51C130 42 146 99 103 100Z" fill="url(#puffy-cloud)"/>
    <path d="M43 49q5 -10 17 -12" fill="none" stroke="white" strokeWidth="7" strokeLinecap="round"/>
    <path d="M46 69q6 8 13 0m21 0q6 8 13 0M66 76q4 4 8 0" fill="none" stroke="#404175" strokeLinecap="round" strokeWidth="4.3"/>
    <g fill="#ff9eb2"><ellipse cx="43" cy="78" rx="7" ry="4.5"/><ellipse cx="96" cy="78" rx="7" ry="4.5"/></g>
   </g>
   <path d="M16 33h9l-8 9h9M29 12h14L31 26h14" fill="none" stroke="#9170d5" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round"/>
 </svg>
}

export function Invitation({startPlay,startCompany}){
 return <section className="invitation" aria-labelledby="good-to-see-you">
   <h1 id="good-to-see-you">{question}</h1>
   <div className="together-options">
     <button className="choose-play" data-cue="playPick" onClick={startPlay}>
       <Ball/><span>{choices[0]}</span><ChevronRight aria-hidden="true"/>
     </button>
     <button className="choose-company" data-cue="restPick" onClick={startCompany}>
       <Cloud/><span>{choices[1]}</span><ChevronRight aria-hidden="true"/>
     </button>
   </div>
 </section>
}
