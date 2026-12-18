import React from 'react'

export const pages={home:'Hem',day:'Min dag',explore:'Utforska',stars:'Stjärnor'}
const colors={
 home:['#72c6ff','#347aee','#255ed2'],day:['#ffafb1','#ff7389','#e4516c'],
 explore:['#79e5c4','#33c5ac','#17a698'],stars:['#ffe688','#ffc037','#f6a125']
}

function Icon({name}){
 const [light,main,edge]=colors[name]
 const body='url(#tab-'+name+')'
 return <svg viewBox="0 0 36 36" aria-hidden="true">
   <defs>
     <linearGradient id={'tab-'+name} x2=".28" y2="1">
       <stop stopColor={light}/><stop offset="1" stopColor={main}/>
     </linearGradient>
   </defs>
   {name==='home'?<g>
    <path d="M5 16L18 5L31 16V28Q31 33 26 33H10Q5 33 5 28Z" fill={edge}/>
    <path d="M5 15L18 4L31 15V26Q31 31 26 31H22V24Q22 20 18 20T14 24V31H10Q5 31 5 26Z" fill={body}/>
    <path d="M4 16L15 6Q18 3 21 6L32 16" stroke={main} strokeWidth="6.3" strokeLinecap="round" fill="none"/>
    <path d="M6 14L15 6" stroke="#fff9" strokeWidth="2" strokeLinecap="round"/>
   </g>:name==='day'?<g>
    <path id="tab-love" d="M18 31C14 31 2 21 2 13Q2 4 11 4Q15 4 18 8Q21 4 25 4Q34 4 34 13C34 21 22 31 18 31" fill={edge} transform="translate(0 1.8)"/>
    <path d="M18 31C14 31 2 21 2 13Q2 4 11 4Q15 4 18 8Q21 4 25 4Q34 4 34 13C34 21 22 31 18 31" fill={body}/>
    <path d="M6 13Q6 9 10 8" stroke="#fffc" strokeWidth="2.8" strokeLinecap="round" fill="none"/>
   </g>:name==='explore'?<g>
    <circle cx="18" cy="19" r="16" fill={edge}/><circle cx="18" cy="17" r="16" fill={body}/>
    <circle cx="18" cy="17" r="11.6" fill="#ecfffa"/>
    <path d="M10 25L15 14L26 9L21 20Z" fill="#3787bd"/>
    <path d="M15 14L26 9L21 20Z" fill="#ff735d"/>
    <circle cx="18" cy="17" r="1.8" fill="#fff"/>
   </g>:<g strokeLinejoin="round" strokeWidth="4">
    <path d="M18 4L23 13L33 15L26 22L27 32L18 28L9 32L10 22L3 15L13 13Z" stroke={edge} fill={edge}/>
    <path d="M18 3L23 12L33 14L26 21L27 30L18 26L9 30L10 21L3 14L13 12Z" stroke={body} fill={body}/>
    <path d="M15 13L18 7" stroke="#fff9" strokeWidth="2.7" strokeLinecap="round"/>
   </g>}
 </svg>
}

export default function Navigation({page,navigate}){
 return <nav aria-label="Huvudmeny">
  {Object.entries(pages).map(([id,label])=>
    <button key={id} onClick={()=>navigate(id)} aria-current={page===id?'page':undefined}>
     <Icon name={id}/>{label}
    </button>)}
 </nav>
}
