import React,{useEffect,useState} from 'react'
import {Moon,Sun,StickyNote,ArrowLeft,Heart} from 'lucide-react'
import {StillBuddy} from './Buddy'
import Reader from './Reader'
import {helpGuide} from './guide'
import {Needs} from './NeedCards'
import {experiences,lines} from './narration'
import './calm.css'

function Lake(){
 return <svg className="lake" aria-hidden="true" viewBox="0 0 760 310" preserveAspectRatio="none">
   <defs>
     <linearGradient id="evening" x2="0" y2="1">
       <stop stopColor="#263659"/><stop offset=".76" stopColor="#857fa7"/><stop offset="1" stopColor="#c397ac"/>
     </linearGradient>
     <linearGradient id="lake-water" x2="0" y2="1">
       <stop stopColor="#8c93b4"/><stop offset="1" stopColor="#464e78"/>
     </linearGradient>
   </defs>
   <path fill="url(#evening)" d="M0 0h760v310H0z"/>
   <path fill="#f3ced7" opacity=".23" d="M445 135q27-30 70-18q54-40 100 0q41-9 73 18Z M0 166q12-7 32-8q64-47 117-6q64-8 85 14Z"/>
   <path fill="#656691" d="M0 186Q73 136 173 190T367 185Q511 121 612 191Q688 129 760 171V248H0Z"/>
   <path fill="#48557c" d="M0 181Q80 170 142 206Q249 177 384 228Q474 182 579 212Q677 155 760 180V241H0Z"/>
   <path fill="url(#lake-water)" d="M0 225H760V310H0Z"/>
   <g strokeLinecap="round" fill="none" strokeWidth="3" stroke="#f8d7ba" opacity=".36">
     <path d="M131 231h49m-61 8h82m-47 9h29m341-10h48m-81 17h59m-28 8h88"/>
   </g>
   <path fill="#334766" d="M0 199Q46 194 82 222Q179 226 227 276H0ZM760 182Q711 178 688 206Q642 201 607 223Q568 222 519 274H760Z"/>
   <path fill="#263859" d="M0 227Q112 265 181 256Q254 241 373 273Q480 255 580 268Q688 250 760 232V310H0Z"/>
   <path fill="#1e2c49" d="M0 265Q135 291 250 278Q379 258 505 279Q648 300 760 266V311H0Z"/>
 </svg>
}
export default function Calm({cards,showCards,exit,show,wear,motion,company=false}){
 const [resting,rest]=useState(false)
 const [hug,cuddle]=useState(false)
 const toggle=()=>cards?showCards(false):company?cuddle(!hug):rest(!resting)
 const friendAction=hug?'Kryp under filten':'En kram'
 const clip=cards?'pick':company?(hug?'cuddle':'company'):resting?'resting':'pick'
 useEffect(()=>{
   const back=e=>{
     if(e.key==='Escape')cards?showCards(false):resting?rest(false):exit()
   }
   window.addEventListener('keydown',back)
   return ()=>window.removeEventListener('keydown',back)
 },[resting,exit,cards])
 return <>
  <header>
    <button className="calm-exit" onClick={exit}>{company?<><ArrowLeft size={19}/>Hem</>:<><Sun size={19}/>Vanligt läge</>}</button>
    <Reader ids={clip==='pick'?['pick',...helpGuide]:[clip]}/>
  </header>
  <main className={company&&!cards?'company':resting?'resting':''}>
    <div className="evening-scene">
      <Lake/>
      <svg className="moon" viewBox="0 0 94 94" aria-hidden="true">
        <path d="M62 9A41 41 0 1 0 87 63Q44 70 40 37Q39 18 62 9" fill="#ffdfa1"/>
        <path d="M53 7A40 40 0 0 0 13 61Q33 94 79 65Q30 56 53 7" fill="#fff1ce"/>
        <path d="M23 45q4 5 8 0m-4 9q3 2 5 0" fill="none" stroke="#b4817d" strokeWidth="2.8" strokeLinecap="round"/>
      </svg>
      <button className="rest-buddy" aria-label={cards?'Tillbaka till vilan':company?(hug?'Ge Posty filten':'Krama Posty'):resting?'Visa korten med Posty':'Vila med Posty'} onClick={toggle}>
        <StillBuddy motion={motion} wear={wear} resting={resting||company} hug={hug}/>
      </button>
    </div>
    {company&&!cards?<section className="rest-text" aria-live="polite">
       <h1>{hug?'En mjuk kram':'Bara vi två'}</h1>
       <p>{lines[clip]}</p>
    </section>:resting?<section className="rest-text" aria-live="polite">
       <h1>{experiences.resting[0]}</h1>
       <p>{experiences.resting[1]}</p>
    </section>:<Needs calm show={show}/>}
    {!cards&&<button className="just-rest" onClick={toggle}>
      {company?<>{hug?<Moon size={20}/>:<Heart fill="#ff9cb2" color="#ff9cb2" size={20}/>}{friendAction}</>:resting?<><StickyNote size={19}/>Visa korten</>:<><Moon size={19}/>Bara vila</>}
    </button>}
    {company&&<button className="calm-cards" onClick={()=>showCards(!cards)}>{cards?<><ArrowLeft size={20}/>Tillbaka till vilan</>:<><StickyNote size={20}/>Visa hjälpkorten</>}</button>}
  </main>
 </>
}
