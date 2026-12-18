import React from 'react'

const colors = {
  cloud:['#fffef9','#fffef9','#ffffff40'], mist:['#ebfbff','#faffff'],
  ridge:['#acd6fb','#cfebff'],peak:['#bbdffb','#def2ff'],pond:['#9edcf4','#d6f5f6'],
  meadow:['#abe5cc','#d0f0ca'],leaves:['#83d8c0','#a4ded1'],hedge:['#6ec9ac','#93dacf'],
  lime:['#c9ee9e','#9adcb5'],green:['#8bdcae','#66cdb1'],sage:['#6bcdb4','#50baa7'],
  grass:['#9fd99e','#7ed7b2'],lilac:['#b5baff','#908ae9'],gold:['#ffe788','#ffca50'],
}
function Flower({x,y,r=0,s=1,c='#fffef5',center='#ffc451'}){
  return <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <g className="petals" style={{"--lag":Math.max(0,1-x/320)}}>
    {Array.from({length:6},(_,i)=><ellipse key={i} cy="-8.5" rx="5.6" ry="8" fill={c} transform={`rotate(${i*60})`}/>)}
    <circle r="5.9" fill={center}/></g>
  </g>
}
function Leaves({x,y,s=1,r=0,c='sage'}) {
  return <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} fill={`url(#${c})`}>
    <path d="M0 0 Q-50 -13 -50 -35 C-50 -52 -20 -38 0 0Z"/>
    <path d="M0 0 Q-32 -65 -13 -70 Q10 -74 0 0Z"/>
    <path d="M0 0 C8 -75 48 -65 34 -43 Q23 -20 0 0Z"/>
  </g>
}
function Edge({right}) {
 return <g transform={right?'translate(1440) scale(-1 1)':''}>
   <path fill="url(#meadow)" d="M-30 215 Q56 197 160 238 T410 280 Q447 285 434 299 L-30 335Z"/>
   <path fill="url(#leaves)" d="M-15 210 Q70 186 90 241 Q160 219 181 269 Q237 245 270 285 Q345 265 370 304 L0 338Z"/>
   <path fill="url(#hedge)" d="M-50 214 Q60 220 49 270 Q97 233 137 292 Q215 256 227 332 L-20 354Z"/>
   <path fill="url(#lime)" d="M-40 286 Q27 276 72 287 C124 250 207 313 273 302 Q361 295 410 324 Q426 335 404 335 Q348 337 319 362 L0 437Z"/>
   <path fill="url(#green)" d="M-15 274 C64 256 65 317 98 302 Q161 283 190 342 Q240 289 296 353 Q344 319 401 375 L-10 416Z"/>
   <Leaves x={30} y={358} s={1.5} r={16}/>
   <Leaves x={123} y={369} r={-9} s={.85}/>
   <Leaves x={210} y={377} r={12} s={.62}/>
   <Leaves x={270} y={376} r={-18} s={.53} c="lime"/>
   <Leaves x={76} y={387} r={15} s={.91} c="lime"/>
   <Leaves x={184} y={386} r={-8} s={.64} c="grass"/>
   {[[42,327,-8,1.12],[91,350,10,.64],[156,342,16,.87],[252,354,16,.52],[316,361,-10,.41],[195,325,8,.35],[133,301,7,.36],[12,300,9,.36],[108,310,9,.2],[289,323,9,.25]].map(([x,y,r,s],i)=>
     <Flower key={x} x={x} y={y+(right?4:0)} r={r} s={s} c={[1,3,5,7].includes(i)?'#ffde69':i===2?(right?'#ffadd1':'#c3b4ff'):'#fffef7'}/>)}
   {[[69,284,1],[176,363,.65],[286,353,.43]].map(([x,y,s])=><g key={x} transform={`translate(${x} ${y}) scale(${s}) rotate(${right?16:-19})`}>
      <path d="M0 32 V-6" fill="none" stroke="#52b59a" strokeWidth="4"/>
      <path d="M0 0C-9 0 -12 -15 -10 -23Q-6 -26 -2 -17Q1 -36 5 -19Q15 -30 11 -11Q8 0 0 0" fill={right?'url(#lilac)':'url(#gold)'}/>
   </g>)}
   <g stroke="#d4f3bc" strokeWidth="3" strokeLinecap="round" fill="none"><path d="M13 242l5 4m4 -6l1 5 M233 297l-3 -4m9 4l3 -4M101 277l-4 -5m9 4l1 -7 M158 313l-3 -3m8 2l1 -4"/></g>
 </g>
}

export default function Meadow(){
 return <div className="meadow" aria-hidden="true">
 <svg className="colors" width="0" height="0">
   <defs>
   {Object.entries(colors).map(([id,list])=><linearGradient key={id} id={id} x2="0" y2="1">{list.map((c,i)=><stop key={i} stopColor={c} offset={i/(list.length-1)}/>)}</linearGradient>)}
   <path id="puff" d="M-30 81Q-22 46 14 48 C25 -7 110 -26 132 32 Q177 21 191 60 Q235 56 246 81 Q250 90 213 90 H-26Z"/>
   </defs>
 </svg>
 <svg className="wide-scene" viewBox="0 0 1440 440" preserveAspectRatio="none">
   <g fill="url(#cloud)">
    <use href="#puff" transform="translate(-18 110) scale(1.13)"/>
    <use href="#puff" transform="translate(359 149) scale(.5)" opacity=".74"/>
    <use href="#puff" transform="translate(1237 116) scale(.92)"/>
    <use href="#puff" transform="translate(995 187) scale(.46)" opacity=".9"/>
   </g>
   <g stroke="#84b4e6" strokeWidth="3.5" opacity=".8" fill="none" strokeLinecap="round">
     <path d="M1103 137q8 -1 13 7q3 -11 11 -13M1144 116q6 0 10 5q4 -8 9 -9M1157 154q6 -1 9 4q2 -6 8 -8"/>
   </g>
   <path fill="url(#peak)" d="M0 219 Q139 175 246 222 C391 293 412 225 498 244 S679 296 786 266 S940 241 1009 242 C1143 257 1187 166 1307 202 T1440 194 V345H0Z"/>
   <path fill="url(#ridge)" d="M0 170 C170 150 242 288 380 265 S468 287 650 289 Q829 233 939 273 C1073 317 1180 192 1272 220 C1355 245 1397 169 1450 168 V335H0Z"/>
   <path fill="url(#pond)" d="M0 299 Q566 290 1440 297 V440H0Z"/>
   <path stroke="white" opacity=".68" strokeLinecap="round" strokeWidth="4" d="M442 304h38m13 0h9m-105 12h32m463 -12h50m37 10h68M345 341h99m8 -15h37m478 3h47m-163 0h28m-397 22h48"/>
   <Edge/><g transform="translate(144 -5) scale(.9 1.025)"><Edge right/></g>
   <path fill="#fffdf7" d="M0 372 C192 428 397 343 717 348 C1017 337 1260 430 1440 365 V450 H0Z"/>
 </svg>
 <svg className="mini-scene" viewBox="0 0 480 440" preserveAspectRatio="none">
   <g fill="url(#cloud)">
    <use href="#puff" transform="translate(-19 188) scale(.52)"/>
    <use href="#puff" transform="translate(393 160) scale(.65)"/>
   </g>
   <path d="M398 128q6 -1 10 5q2 -8 8 -10m6 22q4 0 7 4q2 -6 6 -7" stroke="#90c2ed" strokeWidth="3" strokeLinecap="round" fill="none"/>
   <path fill="url(#peak)" d="M0 235C78 236 90 291 186 274 Q345 289 480 208V339H0"/>
   <path fill="url(#ridge)" d="M0 209Q29 209 99 266T334 273Q418 212 480 240V330H0"/>
   <path fill="url(#pond)" d="M0 301H480V410H0"/>
   <path d="M106 312h54m189 4h50m-287 15h18m212 2h44" stroke="#fff" opacity=".8" strokeWidth="4" strokeLinecap="round"/>
   {[0,1].map(side=><g key={side} transform={side?'translate(480 -6) scale(-1 1.025)':''}>
      <path d="M0 259Q26 242 45 278Q69 261 88 298Q122 289 129 304H0" fill="#abe3cc"/>
      <path d="M0 267Q29 265 37 294Q70 277 83 318H0" fill="url(#leaves)"/>
      <path d="M0 301Q56 291 123 342Q150 349 170 376H0" fill="url(#lime)"/>
      <path d="M0 307Q41 300 48 330Q77 316 98 363Q141 345 165 398H0" fill="url(#green)"/>
      <Leaves x={17} y={374} s={.92} r={13}/>
      <Leaves x={71} y={380} s={.59} r={-15}/>
      <Leaves x={115} y={375} s={.44} r={26}/>
      <Flower x={24} y={346} s={.85} r={side?16:-10}/>
      <Flower x={77} y={350} s={.62} c={side?'#ffb8d5':'#bcadff'}/>
      <Flower x={41} y={301} s={.48} c="#ffdc64"/>
      <Flower x={48} y={365} s={.38} c="#ffdc64"/>
      <Flower x={111} y={348} s={.32}/>
   </g>)}
   <path fill="#fffdf7" d="M0 372C66 396 127 345 240 346S397 398 480 371V446H0"/>
 </svg>
 <div className="sun"><svg viewBox="0 0 120 120">
   <defs><radialGradient id="sunlight" cx=".45" cy=".28" r=".72"><stop stopColor="#fff099"/><stop offset="1" stopColor="#ffd057"/></radialGradient></defs>
   <g className="rays">{Array.from({length:12},(_,i)=><path key={i} d="M60 14V5" stroke="#ffcf54" strokeWidth="7" strokeLinecap="round" transform={`rotate(${30*i} 60 60)`}/>)}</g>
   <circle cx="60" cy="60" r="37" fill="url(#sunlight)"/>
   <path d="M42 59q4 -7 8 0m18 0q4 -7 8 0m-21 6q4 6 9 0" fill="none" stroke="#764524" strokeLinecap="round" strokeWidth="3"/>
   <g fill="#ffa36c"><ellipse cx="42" cy="67" rx="6" ry="3.5"/><ellipse cx="78" cy="67" rx="6" ry="3.5"/></g>
 </svg></div>
 </div>
}
