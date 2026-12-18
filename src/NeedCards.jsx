import React,{useEffect,useRef,useLayoutEffect,useId} from 'react'
import {useSpeech} from './Speech'
import {StoryBuddy} from './Buddy'
import {X,UsersRound} from 'lucide-react'
import {helpTitle} from './guide'
import {needs} from './requests'
import Reader from './Reader'
import './needs.css'

function Face({eyesClosed=false}){
 return <g stroke="#29345b" strokeWidth="4.3" strokeLinecap="round" fill="none">
   {eyesClosed?<path d="M-19 -1q4.5 5 9 0M10 -1q4.5 5 9 0"/>:<path d="M-14 -3v4M14 -3v4"/>}
   <path d="M-4 4q4 5 8 0" strokeWidth="2.8"/>
   <path d="M-22 5h4M18 5h4" strokeWidth="5.2" stroke="#ff98a7"/>
 </g>
}
const palettes=[
 ['#c5adff','#9262e0','#7346af'],['#ffedab','#ffbd5a','#f59231'],
 ['#acf9e1','#53dbba','#14a38f'],['#ffd6db','#ff818e','#ee506f'],['#ffda82','#ffb04f','#f5803e']
]
function NeedArt({index}){
 const prefix=useId().replace(/\W/g,'')
 const paint=i=>'url(#'+prefix+'col'+i+')'
 return <svg viewBox="0 0 124 110" className="need-picture" aria-hidden="true">
   <defs>
   {palettes.map((stops,i)=><linearGradient key={i} id={prefix+'col'+i} x1=".28" x2=".68" y2="1">
     {stops.map((color,n)=><stop key={color} offset={[0,.58,1][n]} stopColor={color}/>)}
   </linearGradient>)}
   </defs>
   <g className="need-drawing">
    {index===0?<g transform="rotate(-8 62 60)">
      <path d="M15 45Q8 31 16 28Q21 25 32 31Q59 25 89 31Q110 20 110 37L106 48Q111 65 105 82Q115 103 93 98L86 95Q58 101 32 94Q8 104 13 85L17 78Q11 61 15 45Z" fill={paint(0)}/>
      <path d="M27 42Q58 33 97 42Q105 67 96 85Q63 93 28 84Q20 68 27 42Z" fill="#ece3ff"/>
      <path d="M23 39Q55 29 92 37" stroke="#eadfff" strokeWidth="4" strokeLinecap="round" fill="none"/>
      <g transform="translate(61 64) scale(1.11)"><Face eyesClosed/></g>
      <g transform="rotate(16 96 29)">
        <path d="M101 8C79 -1 64 28 81 43Q99 58 116 35C98 39 88 20 101 8" fill={paint(1)} stroke="#fdd284" strokeWidth="1.3"/>
        <path d="M91 11Q81 13 79 24" fill="none" strokeLinecap="round" stroke="#fff9cd" strokeWidth="4"/>
      </g>
    </g>:index===1?<g transform="rotate(7 62 59)">
      <path d="M32 89L26 99M91 89L97 99" strokeLinecap="round" stroke="#248d94" strokeWidth="11"/>
      <path d="M62 15v13" stroke="#289880" strokeWidth="8"/>
      <rect x="51" y="11" width="22" height="9" rx="4" fill={paint(2)}/>
      <path d="M7 36Q5 11 34 8Q46 8 48 16L13 43Q6 42 7 36M117 36Q119 11 90 8Q78 8 76 16L111 43Q118 42 117 36" fill={paint(1)}/>
      <circle cx="62" cy="58" r="44" fill={paint(2)}/>
      <circle cx="62" cy="57" r="35.5" fill="#219989"/>
      <circle cx="62" cy="59" r="35.5" fill="#f3fffb"/>
      <path d="M62 30v2M90 59h-2M34 59h2M62 87v-2" stroke="#7ed2c3" strokeWidth="5" strokeLinecap="round"/>
      <path d="M62 38v18l13-10" stroke="#246579" strokeWidth="5.8" strokeLinejoin="round" strokeLinecap="round" fill="none"/>
      <circle cx="62" cy="56" r="4.6" fill="#ff956e"/>
      <g transform="translate(62 68) scale(.91)"><Face/></g>
    </g>:<g>
     <g transform="translate(48 55) rotate(-13)">
       <path d="M0 39C-5 38 -50 6 -40 -22C-34 -40 -13 -44 0 -29C20 -49 44 -34 43 -11Q42 11 5 37Q3 39 0 39" fill={paint(3)}/>
       <path d="M-33 -14Q-31 -26 -20 -27" fill="none" stroke="#ffdada" strokeWidth="6" strokeLinecap="round"/>
       <g transform="translate(-1 -4)"><Face/></g>
     </g>
     <g transform="translate(85 72) rotate(12) scale(.8)">
       <path d="M0 38C-5 38 -50 6 -40 -22C-34 -40 -13 -44 0 -29C20 -49 44 -34 43 -11Q42 11 5 37Q3 39 0 38" fill={paint(4)}/>
       <path d="M-33 -14Q-31 -26 -20 -27" fill="none" stroke="#fff5c3" strokeWidth="6" strokeLinecap="round"/>
       <g transform="translate(1 -3)"><Face eyesClosed/></g>
     </g>
    </g>}
   </g>
 </svg>
}

export function Needs({show,calm=false}){
 return <section className="needs" aria-labelledby="needs-heading">
    {calm?<h1 id="needs-heading">Vad behöver du?</h1>:<h2 id="needs-heading" data-cue="helpPick">
      <svg className="say-heart" aria-hidden="true" viewBox="0 0 34 31">
       <path fill="#6ba6f9" d="M17 1Q33 1 33 14Q33 26 18 26L8 30L9 25Q1 23 1 14Q1 1 17 1"/>
       <path fill="#fff" d="M17 20Q6 13 10 9Q13 6 17 10Q21 6 24 9Q28 13 17 20"/>
      </svg>{helpTitle}
    </h2>}
    <div className="need-options">{needs.map(([name],i)=>
     <button type="button" className={'need-'+i} data-cue={'need'+i} key={i} onClick={()=>show(i)}>
       <NeedArt index={i}/><span>{name}</span>
     </button>
    )}</div>
 </section>
}

export function Showing({id,close,motion,calm}){
 const {act}=useSpeech()
 const [,title,desc]=needs[id]
 const exit=useRef(null)
 useLayoutEffect(()=>{exit.current.focus({preventScroll:true})},[])
 useEffect(()=>{
   const hide=e=>{if(e.key==='Escape'||document.hidden)close()}
   window.addEventListener('keydown',hide)
   document.addEventListener('visibilitychange',hide)
   window.addEventListener('pagehide',close)
   return ()=>{
     window.removeEventListener('keydown',hide)
     document.removeEventListener('visibilitychange',hide)
     window.removeEventListener('pagehide',close)
   }
 },[close])
 return <section className={'showing need-'+id} aria-label="Mitt kort">
    <button className="hide-note" aria-describedby="card-heading card-message" ref={exit} onClick={close}><X size={19}/>Dölj kort</button>
    <div className="card-and-tip">
    <p className="card-tip"><UsersRound size={23} aria-hidden="true"/>Visa kortet för en vuxen</p>
    <div className="sheet">
      <div className="card-picture">
        {act?<StoryBuddy still={calm} motion={motion} portrait/>:<NeedArt index={id}/>}
      </div>
      <div role="status" aria-atomic="true">
        <h1 id="card-heading">{title}</h1>
        <p id="card-message">{desc}</p>
      </div>
      <Reader ids={['request'+id]} label="Läs upp"/>
    </div>
    </div>
 </section>
}
