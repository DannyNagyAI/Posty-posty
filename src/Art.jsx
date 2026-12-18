import React,{useId} from 'react'

export {faces as moods} from './guide.js'
const palette=[
 ['e2d3ff','c4afff','a285ec','69519f'],
 ['ffd5b5','ffad80','f6865d','ad572e'],
 ['fff3a7','ffda62','fab638','cd8334'],
 ['c7f5e2','7ee6c1','4ec4a8','219d8b'],
 ['d7f6a0','a1e473','73c55a','56a147']
]
export function Mood({index:i}){
 const face=useId()
 const [light,mid,dark,base]=palette[i]
 return <svg className={'emoji expression-'+i} viewBox="0 0 90 90" aria-hidden="true">
   <defs>
    <radialGradient id={face} cx=".45" cy=".27" r=".74">
     <stop stopColor={'#'+light}/><stop offset=".64" stopColor={'#'+mid}/><stop offset=".95" stopColor={'#'+dark}/><stop offset="1" stopColor={'#'+base}/>
    </radialGradient>
   </defs>
   <circle cx="45" cy="45" r="40" fill={'url(#'+face+')'}/>
   <path d="M17 29Q24 15 39 13" fill="none" stroke="#fff" opacity=".34" strokeWidth="4.25" strokeLinecap="round"/>
   <g className="features">
   <g className="blush" fill="#ff827f" opacity={i===1?.7:.66}><ellipse cx="22" cy="53" rx="6.8" ry="4.3"/><ellipse cx="68" cy="53" rx="6.8" ry="4.3"/></g>
   <g stroke="#293656" strokeWidth="4" fill="none" strokeLinecap="round">
    {i<4?[30,60].map(x=><g key={x} className={x===30?'left-eye':'right-eye'}><ellipse cx={x} cy={43} rx="3.9" ry="5.6" stroke="none" fill="#263457"/><circle cx={x-1} cy="41" r="1.3" stroke="none" fill="white"/></g>)
      :<path d="M23 45q6 -13 13 0m18 0q6 -13 13 0"/>}
    {i===0&&<path d="M23 34q7 -1 11 -7m22 0q5 6 11 7" strokeWidth="3.3"/>}
    {i===1&&<path d="M24 33l9 -3m24 0l9 3" strokeWidth="3"/>}
    {i<4?<path d={['M36 62Q45 50 54 62','M38 59Q45 53 52 59','M38 56h14','M35 54Q45 66 55 54'][i]}/>:<>
      <path d="M33 53 Q45 56 57 53C54 70 36 70 33 53Z" fill="#263457" strokeLinejoin="round"/>
      <path d="M37 62Q45 56 53 62Q45 70 37 62Z" stroke="none" fill="#ff8995"/>
    </>}
   </g>
   {i===0&&<path className="tear" d="M27 50Q17 62 26 63Q34 63 27 50" fill="#bcf5ff" stroke="#83cfff" strokeWidth="1"/>}
   </g>
   {i===4&&<g className="laugh-lines" fill="none" stroke="#76bf4d" strokeWidth="4" strokeLinecap="round">
     <path d="M7 22L2 17 M14 13L12 6 M76 13L80 6 M83 22L90 18"/>
   </g>}
 </svg>
}

export function Spark({size=20,color='#ffcd4c',...props}){
 return <svg viewBox="0 0 40 40" width={size} height={size} aria-hidden="true" {...props}><path d="M16 5Q20 -5 24 5C28 16 24 12 35 16Q45 20 35 24C24 28 28 24 24 35Q20 45 16 35C12 24 16 28 5 24Q-5 20 5 16C16 12 12 16 16 5" fill={color}/></svg>
}

function Paint({name,colors}){
 return <radialGradient id={name} cx=".36" cy=".12" r=".93">{colors.split(' ').map((color,i,all)=><stop key={i} stopColor={'#'+color} offset={i/(all.length-1)}/>)}</radialGradient>
}
const grad={
 rose:'ffb2b1 ff7785 ff5269 e63a59',red:'ffc3ba ff8279 ff6067 de414e', peach:'fff4bf ffd577 ffa942 f58836',pumpkin:'ffb476 ff9857 fc773f e45426',
 plum:'e1d3ff bea2ff a084fa 8465d6', berry:'ffa9d2 ff91c4 f27eb2 e2589a',
 aqua:'c5fffa 7cebd6 4ecbbf 31a7a5',sky:'abd8ff 78b9ff 5094f4 3b72db',mint:'c9ffbc 97f59b 60db8c 36ba78',
 white:'ffffff ffffff f4f8ff d6e6ff'
}
export function ArtColors(){
 return <svg className="colors" width="0" height="0" aria-hidden="true"><defs>{Object.entries(grad).map(([name,colors])=><Paint key={name} name={name} colors={colors}/>)}</defs></svg>
}
function Heart(){
 return <g transform="rotate(-9 75 58)">
  <path d="M75 103C63 103 16 71 16 41C16 7 55 1 75 24C99 -2 134 10 134 41C134 71 86 103 75 103Z" fill="url(#rose)"/>
  <path d="M29 36Q32 24 44 22" fill="none" stroke="#ffd1ca" strokeWidth="6" strokeLinecap="round"/>
  <path d="M41 57H57L67 37L78 74L88 51L93 57H109" fill="none" stroke="#d33858" opacity=".45" strokeWidth="9" strokeLinejoin="round" strokeLinecap="round"/>
  <path className="heart-trace" pathLength="1" d="M41 55H57L67 35L78 72L88 49L93 55H109" fill="none" stroke="white" strokeWidth="8" strokeLinejoin="round" strokeLinecap="round"/>
 </g>
}
function Battery({pick}){
 const clip=useId()
 const fill=[.15,.32,.5,.75,1][pick]??1
 const ink=pick===0?'#fc8c88':pick===1?'#ffc459':'url(#mint)'
 return <g transform="rotate(13 75 58)">
  <rect x="57" y="4" width="36" height="18" rx="7" fill="url(#aqua)"/>
  <rect x="36" y="14" width="78" height="94" rx="20" fill="#5bc994"/>
  <rect x="36" y="11" width="78" height="93" rx="20" fill="url(#white)"/>
  <defs><clipPath id={clip}><rect x="43" y="18" width="64" height="79" rx="15"/></clipPath></defs>
  <g clipPath={'url(#'+clip+')'}>
    <rect x="43" y="18" width="64" height="79" fill="#d2e8ec"/>
    <g className="charge" style={{'--level':fill}}>
      <rect x="43" y="18" width="64" height="79" fill={ink}/>
      <path d="M43 19H107" stroke="#fff" strokeWidth="4" opacity=".46"/>
    </g>
    <path d="M43 34H107 M43 50H107 M43 66H107 M43 82H107" strokeWidth="3" stroke="#fff" opacity=".32"/>
    <path d="M50 39Q49 26 59 26" stroke="#fff" strokeWidth="5" strokeLinecap="round" fill="none" opacity=".7"/>
  </g>
  <g className="bolt">
  <path d="M80 31L54 61H72L67 85L96 51H78Z" fill="#2dab68" stroke="#2dab68" strokeWidth="7" strokeLinejoin="round" opacity=".5"/>
  <path d="M80 28L54 58H72L67 82L96 48H78Z" fill="#fffef0" stroke="#fffef0" strokeWidth="6" strokeLinejoin="round"/>
  </g>
 </g>
}
function Backpack({count,completed}){

 return <g transform="rotate(-7 75 55)">
  <rect x="59" y="7" width="32" height="30" rx="13" fill="none" stroke="#de6e40" strokeWidth="9"/>
  <rect x="21" y="56" width="108" height="44" rx="13" fill="url(#pumpkin)"/>
  <path d="M30 54Q30 11 75 11T120 54V89Q120 106 103 106H47Q30 106 30 89Z" fill="url(#peach)"/>
  <path d="M40 52Q40 22 75 22T110 52" fill="none" stroke="#fff1ba" opacity=".68" strokeWidth="5" strokeLinecap="round"/>
  <rect x="57" y="33" width="36" height="17" rx="6" fill="#ffefc4"/>
  <rect x="63" y="39" width="24" height="5" rx="2.5" fill="#ffab5c"/>
  <g className="school-supplies">
   <g transform="rotate(10 86 55)">
    <rect x="80" y="17" width="11" height="55" rx="3" fill="#40bfad"/>
    <rect x="80" y="12" width="11" height="10" rx="3" fill="#ff91ab"/>
    <rect x="80" y="21" width="11" height="4" fill="white"/>
   </g>
   <g transform="rotate(-8 64 44)">
    <rect x="48" y="21" width="35" height="53" rx="5" fill="#8183ea"/>
    <rect x="53" y="23" width="28" height="47" rx="3" fill="#f3f6ff"/>
    <path d="M59 32h14M59 39h16M59 46h11" stroke="#96a9ee" strokeWidth="3" strokeLinecap="round"/>
   </g>
  </g>
  <rect x="41" y="57" width="68" height="45" rx="14" fill="#e47722"/>
  <rect x="41" y="55" width="68" height="44" rx="14" fill="url(#pumpkin)"/>
  <path d="M49 68H101" stroke="#c25624" strokeWidth="4" strokeLinecap="round"/>
  <rect className="zip" x="85" y="66" width="8" height="13" rx="4" fill="#fff4b7"/>
  {count>0&&<g className="tally"><circle cx="105" cy="86" r="17" fill="#4579ef" stroke="white" strokeWidth="3"/>
   {completed?<path d="M97 86l6 6 10-12" fill="none" stroke="white" strokeWidth="4" strokeLinecap="round"/>:
    <text x="105" y="93" fill="white" textAnchor="middle" fontSize="21" fontWeight="900">{count}</text>}
  </g>}
 </g>
}
function Chat({pick}){
 const mouth=['M52 59q6 -7 13 0','M52 56h13','M56 57a3 3 0 1 1 6 0a3 3 0 1 1 -6 0'][pick]||'M52 55q6 9 13 0'

 return <g>
  <g className="chat-question"><g transform="rotate(-12 60 50)">
    <path d="M34 79C-4 54 15 12 59 12C112 12 130 82 56 85Q27 103 34 79" fill="url(#plum)"/>
    <path d="M25 42Q28 30 42 25" stroke="#f4e3ff" opacity=".72" strokeLinecap="round" strokeWidth="5" fill="none"/>
    {pick===1&&<path d="M39 36l10 4m19 0l10-4" stroke="#4a3573" strokeWidth="4" strokeLinecap="round"/>}
    <path d={'M44 45v3m29 -3v3 '+mouth} fill="none" stroke="#4a3573" strokeWidth="5.5" strokeLinecap="round"/>
  </g>
  </g><g className="chat-reply"><g transform="rotate(10 100 76)">
   <path d="M124 92C155 67 132 41 100 41C56 41 47 102 104 102Q132 114 124 92" fill="url(#berry)"/>
   <g fill="white">{[87,100,113].map((x,i)=><circle className="chat-dot" style={{'--dot':i}} key={x} cx={x} cy="73" r="4"/>)}</g>
   <path className="chat-heart" d="M101 64C87 51 74 71 101 85C128 71 115 51 101 64" fill="white"/>
  </g>
  </g>
 </g>
}
function Case({count=0,completed}){

 return <g transform="rotate(8 75 54)">
  <rect x="52" y="11" width="46" height="25" rx="10" stroke="#559bea" strokeWidth="10" fill="none"/>
  <rect x="17" y="26" width="116" height="77" rx="19" fill="url(#sky)"/>
  <rect x="21" y="22" width="108" height="76" rx="19" fill="url(#white)"/>
  <g className="cross">
  <path d="M75 42V79M56 60H94" stroke="#ec5061" strokeWidth="15" strokeLinecap="round"/>
  <path d="M74 40V76M55 58H92" stroke="#ff737f" strokeWidth="15" strokeLinecap="round"/>
  <path d="M69 44Q69 39 74 39" stroke="#ffb5af" strokeWidth="3" fill="none" strokeLinecap="round"/>
  </g>
  <g className={'visit-list'+(count?' filled':'')}>
    <rect x="51" y="24" width="52" height="73" rx="7" fill="#698cd3"/>
    <rect x="55" y="28" width="44" height="65" rx="4" fill="#fff"/>
    <rect x="66" y="20" width="22" height="12" rx="4" fill="#83d8c0"/>
    {[0,1,2,3,4].map(i=><g key={i} transform={'translate(0 '+(43+10*i)+')'}>
      <path d="M74 0H92" stroke="#b3c9f5" strokeWidth="3.5" strokeLinecap="round"/>
      {i<(count||3)?<path className="visit-tick" style={{'--row':i}} pathLength="1" d="M60 -1l3 3 5-6" fill="none" stroke="#2cac88" strokeWidth="3.5" strokeLinejoin="round" strokeLinecap="round"/>:
       <circle cx="64" cy="-1" r="2.5" fill="#dae4fa"/>}
    </g>)}
    {completed&&<g className="tally"><circle cx="104" cy="85" r="16" stroke="white" strokeWidth="3" fill="#45b994"/><path d="M97 85l5 5 10-11" fill="none" stroke="white" strokeWidth="4" strokeLinecap="round"/></g>}
  </g>
 </g>
}
export function Illustration({index,pick=null,count=0}){
 const Item=[Heart,Battery,Backpack,Chat,Case][index]
 return <svg viewBox="0 0 150 113" className={"picture topic-"+index} aria-hidden="true"><g className="prop"><Item pick={pick} count={count} completed={pick!==null}/></g></svg>
}
