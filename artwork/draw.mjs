import { Resvg } from '@resvg/resvg-js'
import { writeFileSync } from 'node:fs'
import { compile } from './export.mjs'

const gradient = (id, x, y, r, ...colors) =>
  `<radialGradient id="${id}" cx="${x}%" cy="${y}%" r="${r}%">${colors.map((c,i)=>`<stop offset="${i/(colors.length-1)}" stop-color="#${c}"/>`).join('')}</radialGradient>`
const defs = `<defs>
${gradient("fur",48,24,76,"aecfff","a0c4ff","8eb5ff","81a7f0","7198e8","5977c0")}
${gradient("tummy",58,30,73,"e2f1ff","d3e7ff","c1d9ff","a4c1ef")}
${gradient("paw",42,22,82,"b5d5ff","97bcff","7da4f4","5c79c0")}
${gradient("ear",48,7,90,"b8d5ff","98bdff","809fec","4964a5")}
${gradient("foot",50,58,56,"98bcff","88aefc","6484cb","3c5094")}
${gradient("blush",55,23,79,"ffd2d4","ffb5bd","f798aa")}
${gradient("eye",60,22,85,"294c86","193669","102757","11234a")}
${[3,6,11,19,30].map(n=>`<filter id="s${n}" x="-65%" width="230%" y="-70%" height="240%"><feGaussianBlur stdDeviation="${n}"/></filter>`).join('')}
</defs>`
const shade = (d,blur=11,color="#3e5792",opacity=.7)=>`<path d="${d}" fill="${color}" opacity="${opacity}" filter="url(#s${blur})"/>`
const ellipse = (x,y,w,h,fill,attr='')=>`<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" fill="${fill}" ${attr}/>`
const body = 'M305 683 C280 502 395 304 623 304 C840 304 958 490 936 685 C980 884 897 1049 620 1055 C366 1055 249 888 305 683Z'
const parts={
body:[285,300,670,760,`
<clipPath id="body"><path d="${body}"/></clipPath>
<g clip-path="url(#body)">
<path d="${body}" fill="url(#fur)"/>
${shade('M293 625C330 154 930 227 952 590L1000 223 318 194Z',19,'#ecf6ff',.85)}
${shade('M292 636C269 763 359 1054 686 1030 L509 1117 219 871Z',30,'#32477c',.48)}
${shade('M950 727Q916 993 698 1033 L890 1031Z',19,'#3f578f',.68)}
${ellipse(621,831,224,185,'url(#tummy)')}
${shade('M340 500L395 427Q375 503 332 532Z',11)}
${shade('M851 426Q873 509 945 523L932 456Z',11)}
${shade('M824 678Q867 701 907 886L965 842 906 706Z',19)}
${shade('M256 673Q326 806 383 766Q416 694 335 590Z',19)}
</g>`],
foot:[359,972,220,140,`<path d="M398 987 C356 1014 346 1093 422 1104Q481 1115 536 1099Q582 1087 566 1029Z" fill="url(#foot)"/>`],
ear:[257,386,154,134,`<path d="M407 393 C323 386 242 441 272 493C290 522 329 515 352 489Q375 460 408 418Z" fill="url(#ear)"/>`],
arm:[228,582,180,210,`<path d="M386 666C355 590 271 574 245 643C220 715 307 798 365 773Q414 750 386 666Z" fill="url(#paw)"/>
${ellipse(362,723,48,62,'#8eb4fb','filter="url(#s11)" opacity=".74"')}`],
other:[827,651,185,217,`<path d="M853 762C865 845 955 893 993 824C1025 757 933 650 904 666Q826 681 853 762Z" fill="url(#paw)"/>`],
eye:[-52,-58,104,116,`${ellipse(0,0,33,44,'#4573c6','filter="url(#s6)" opacity=".48"')}${ellipse(0,0,32,43,'url(#eye)')}${ellipse(-2,-22,9,9,'white')}`],
cheek:[-50,-43,100,86,`${ellipse(0,0,40,32,'#ffb1b8','filter="url(#s6)" opacity=".7"')}${ellipse(0,0,35,30,'url(#blush)')}`],
mouth:[-66,-26,132,65,'<path d="M-41 -8 C-27 12 23 23 43 -7" stroke-width="12" stroke-linecap="round" fill="none" stroke="#142f60"/>'],
smile:[-64,-30,128,100,`<path d="M-43 0 Q0 12 43 0" fill="none" stroke="#172c57" stroke-width="23" stroke-linecap="round"/><path d="M-54 1C-44 84 47 83 54 1" fill="#172c57"/><path d="M-33 42Q-3 15 33 42Q3 76 -33 42" fill="#ff92a4"/>`],
}
const svg=(box,inside)=>`<svg xmlns="http://www.w3.org/2000/svg" width="${box[2]}" height="${box[3]}" viewBox="${box.join(' ')}">${defs}${inside}</svg>`
const png=(source,zoom=1)=>new Resvg(source,{fitTo:{mode:'zoom',value:zoom}}).render().asPng()
for(const [name,[x,y,w,h,markup]] of Object.entries(parts)){
 const img = png(svg([x,y,w,h],markup))
 writeFileSync('artwork/posty/'+name+'.png',img)
}
const layers = [
 // asset name, pivot point in character space, angle, scale
 ['foot',480,1044],['foot',480,1044,0,-1],
 ['body',620,1052],['ear',390,413],['ear',390,413,0,-1],
 ['arm',361,732],['other',903,716],
 ['cheek',444,574,-.26],['cheek',815,538,.25],
 ['eye',502,516,-.06],['eye',751,483,-.16],
 ['mouth',632,532,-.115],['smile',632,532,-.115]
].map(([name,px,py,a=0,s=1],i)=>{
 let [x,y,w,h,markup]=parts[name]; if(x<0){x+=px;y+=py;markup=`<g transform="translate(${px} ${py})">${markup}</g>`}
 return {id:i+3,name,px:s<0?1240-px:px,py,a,s,w,h,originX:(px-x)/w,originY:(py-y)/h,markup,dx:-px,dy:-py,opacity:name==='smile'?0:1}
})
const still = svg([125,212,990,990],layers.map(l=>`<g opacity="${l.opacity}" transform="translate(${l.px} ${l.py}) rotate(${l.a*180/Math.PI}) scale(${l.s} 1) translate(${l.dx} ${l.dy})">${l.markup}</g>`).join(''))
writeFileSync('public/posty.png',png(still,.60))
for (const n of [192,512]) writeFileSync('public/icon-'+n+'.png',png(still.replace('<defs>', '<rect x="125" y="212" width="990" height="990" fill="#e1f3ff"/><defs>'),n/990))
compile(layers)
