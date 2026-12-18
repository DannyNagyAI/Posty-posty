import React,{useEffect,useRef,useState,useId} from 'react'
import {Heart} from 'lucide-react'
import {layers,images,animations,triggers} from './rig'
import {useSpeech} from './Speech'
import {faceDriver} from './mouth'
import {chime} from './effects'

const playText={
 Hoppa:'Tjoho!', Vinka:'Hej igen!', Dansa:'En liten dans!', Nicka:'Jag lyssnar',
 Fnissa:'Hihihi!', Krama:'Kraaaam!', Vifta:'Öronbus!', Klappa:'Mmm, så skönt!',
 Gäspa:'Gäääsp …', Hälsa:'Där är du ju!',Tittut:'Var är jag?'
}
const encore={Hoppa:'Ett skutt till!',Vinka:'Hej på dig!',Dansa:'En sväng till!',Vifta:'Fladder, fladder!',Fnissa:'Det kittlas!',Klappa:'Så mysigt!',Krama:'En kram till!'}
const tones={
 Hoppa:[392,659,784],Vinka:[587,740,587],Dansa:[523,659,523,784],Fnissa:[587,698,587,784],
 Krama:[392,493,587],Vifta:[659,587,659],Klappa:[440,554],Nicka:[392,493],Tittut:[554,440]
}
function valueAt(frames,t,hold){
 for(let i=2;i<frames.length;i+=2){
    if(frames[i]>t){
      if(hold)return frames[i-1]
      const amount=(t-frames[i-2])/(frames[i]-frames[i-2])
      return frames[i-1]+(frames[i+1]-frames[i-1])*amount
    }
 }
 return frames.at(-1)
}
function Outfit({wear,prefix}){
 const yarn=prefix+'yarn'
 if(wear==='Mössa')return <g transform="translate(-10 -699) rotate(-6)">
   <defs><linearGradient id={yarn} x2="0" y2="1"><stop stopColor="#ffbaae"/><stop offset="1" stopColor="#eb516d"/></linearGradient></defs>
   <path d="M-221 -20 Q-202 -157 -16 -165 Q176 -168 220 -23Z" fill={'url(#'+yarn+')'}/>
   <circle cx="-38" cy="-166" r="52" fill="#fff3da"/>
   <path d="M-135 -38Q-121 -106 -76 -124 M143 -42Q120 -104 78 -126M0 -46V-116" fill="none" stroke="#f68286" strokeWidth="16" strokeLinecap="round"/>
   <path d="M-225 -8Q-15 -76 223 -8" fill="none" stroke="#df5569" strokeWidth="87" strokeLinecap="round"/>
   <path d="M-225 -18Q-15 -86 223 -18" fill="none" stroke="#ff9d99" strokeWidth="82" strokeLinecap="round"/>
   <path d="M-224 -28Q-15 -96 223 -28" fill="none" stroke="#ffb5a8" strokeWidth="55" strokeDasharray="4 32" strokeLinecap="round"/>
 </g>
 if(wear==='Blomma')return <g transform="translate(-191 -724) rotate(-8)">
   <path d="M0 0Q-134 24 -120 -44Q-86 -82 0 0M0 0Q42 -108 92 -71Q103 -10 0 0" fill="#58bf92"/>
   {Array.from({length:6},(_,i)=><ellipse key={i} cy="-44" rx="33" ry="43" fill="#fffaf0" transform={'rotate('+i*60+')'}/>)}
   <circle r="33" fill="#ffc650"/><circle cx="-8" cy="-10" r="11" fill="#ffdf75"/>
 </g>
 if(wear==='Fluga')return <g transform="translate(0 -445) rotate(-5)">
   <path d="M0 0C-108 -79 -126 -60 -116 25S-34 34 0 8Q147 103 119 -25T0 0" fill="#825bca"/>
   <path d="M-10 -12Q-145 -116 -111 17Q-102 49 -5 0Q145 72 112 -44Q108 -83 10 -16" fill="#b093fa"/>
   <rect x="-32" y="-35" width="64" height="65" rx="19" fill="#d2baff"/>
 </g>
 return null
}
function Comfort({kind}){
 if(kind==='Hjärta')return <g transform="translate(-8 -205)">
   <path d="M0 166C-65 129 -225 13 -204 -98C-184 -194 -57 -189 0 -107C63 -193 188 -187 205 -98C226 20 57 143 0 166" fill="#e5517b"/>
   <path d="M0 142C-76 90 -216 -8 -198 -108C-175 -203 -54 -185 0 -107C51 -186 181 -194 198 -99C214 1 77 91 0 142" fill="#ff92a7"/>
   <path d="M-157 -97Q-142 -143 -95 -133" stroke="#ffd8dc" strokeWidth="23" strokeLinecap="round" fill="none"/>
   <path d="M-56 -38q18 23 37 -2M22 -40q18 23 37 -2 M-15 -4q16 13 32 0" fill="none" stroke="#95375d" strokeLinecap="round" strokeWidth="12"/>
   <ellipse cx="-63" cy="-4" rx="22" ry="12" fill="#ffccd7"/><ellipse cx="64" cy="-7" rx="22" ry="12" fill="#ffccd7"/>
 </g>
 if(kind==='Filt')return <g>
   <path d="M-320 -273Q0 -336 320 -273L389 -53Q367 25 0 10Q-402 24 -381 -55Z" fill="#9681dd"/>
   <path d="M-318 -251Q0 -306 318 -251L345 -77Q56 -19 -350 -76Z" fill="#bfa8ff"/>
   <path d="M-315 -272Q0 -349 315 -272" fill="none" stroke="#e2d6ff" strokeLinecap="round" strokeWidth="72"/>
   {[-245,-120,0,120,245].map((x,i)=><path key={x} transform={'translate('+x+' '+(i%2?-139:-180)+') scale(.64)'} d="M0 42C-115 -21 -34 -71 0 -29C34 -71 115 -21 0 42" fill="#efe9ff"/>)}
 </g>
 if(kind==='Kudde')return <g transform="translate(-10 -167) rotate(-5)">
  <path d="M-270 -86Q-324 -177 -224 -130Q0 -164 226 -130Q309 -172 273 -74L272 62Q312 163 217 121Q0 161 -222 126Q-331 161 -273 67Z" fill="#ffc791" stroke="#ffb581" strokeWidth="16"/>
  <rect x="-244" y="-111" width="488" height="220" rx="79" fill="#ffe2b7"/>
  <path d="M-80 -9q20 23 40 0m80 0q20 23 40 0M-16 17q16 13 32 0" fill="none" stroke="#aa6958" strokeLinecap="round" strokeWidth="11"/>
 </g>
 return null
}

// Rig coordinates are shared with the animation export. The pointer can
// change gaze and expression independently of the current timeline.
function Rig({pose,move,take,offset=0,motion,wear,rest,gaze,umbrella,watch,still=false,portrait=false}){
 const {act}=useSpeech()
 const reading=watch?act:null
 const prefix=useId().replace(/[^a-z0-9]/gi,'')
 const rig=useRef(null)
 const sadness=useRef(pose==="sad"?1:0)
 const clock=useRef({})
 useEffect(()=>{
   const root=rig.current
   const parts=root.querySelectorAll('[data-layer]')
   const arms=root.querySelectorAll('.peek-arm')
   const brow=root.querySelector('.brow')
   const listening=root.querySelector('.listening')
   const lashes=root.querySelector('.lashes')
   const mouth=faceDriver(root)
   const meter=root.closest('.buddy')?.querySelector('.voice-wave')
   const canMove=motion&&!still
   const [name,duration,tracks]=animations[move?1+triggers.indexOf(move):0]
   const sleepy=pose==='sleep'||pose==='sit'
   const sad=pose==='sad'&&!move
   const from=sadness.current
   const soft=['Krama','Klappa'].includes(move)
   const start=performance.now()
   if(clock.current.move!==move||clock.current.take!==take||!clock.current.start)
     clock.current={move,take,start}
   let frame,prev=-100,dx=0,dy=0
   let lastWord=0,lastNod=-2000
   function draw(now){
     if(motion&&watch&&(!still||reading))frame=requestAnimationFrame(draw)
     if(now-prev<(move||reading?14:32))return
     prev=now
     const elapsed=canMove?offset+Math.max(0,(now-clock.current.start)*.06):offset||duration*.45
     const f=move?Math.min(duration,elapsed):elapsed%duration
     const get=i=>Object.fromEntries(Object.entries(tracks[i]||{}).map(([field,frames])=>[field,valueAt(frames,f,field==='opacity')]))
     const body=get(1)
     const quiet=sleepy&&!move
     const voice=motion&&reading?.sample?.()
     if(meter&&voice)meter.style.setProperty('--level',(.24+voice.level*.76).toFixed(2))
     const reaction=reading?.phase==='react'
     const feel=reading?.feeling
     const happy=feel==='happy', kind=feel==='kind', relaxed=feel==='relaxed'
     const seconds=reading?Math.max(0,(now-reading.start)*.001):0
     const response=reaction?(motion?Math.min(1,seconds*3.4,Math.max(0,2.25-seconds)*2.1):1):0
     // Settle at a phrase break. A brief consonant is too short to trigger a nod.
     if(voice&&voice.shape!=='.')lastWord=now
     if(lastWord&&now-lastWord>170){
       if(now-lastNod>1850)lastNod=now
       lastWord=0
     }
     const pause=voice?Math.sin(Math.PI*Math.min(1,(now-lastNod)/570))**2:0
     const nod=response*Math.sin(Math.min(1,seconds/.85)*Math.PI)+pause*.46
     const empathy=voice&&portrait&&kind?Math.min(1,seconds*2)*(.82+.16*pause):0
     listening.style.opacity=String(empathy)
     const smileEyes=response>.55&&(happy||kind||relaxed)
     const closed=smileEyes||(quiet&&!voice)||soft&&(!motion||(f>12&&f<duration-16))||move==='Fnissa'&&f>9&&f<55||move==='Vakna'&&f<68||move==='Tittut'&&f>103&&f<130
     const t=canMove?Math.min(1,(now-start)/600):1
     const amount=(from+(Number(sad)-from)*t*t*(3-2*t))*(1-response*.68)
     sadness.current=amount
     mouth(voice,Math.max(amount,empathy*.63),-573+amount*36+(quiet?18:0))
     const tilt=happy?.085:kind?-.095:relaxed?-.04:.125
     const lean=(quiet?-.055:.036*amount)+(canMove?(response+.42*pause)*tilt:0)
     const tall=(quiet?.82:1-.054*amount)+(canMove?(happy?.04*response:0)-.055*nod:0)
     root.setAttribute('transform','translate(700 '+(body.y??1380)+') rotate('+((body.rotation||0)+lean)*57.296+') scale('+(body.scaleX??1)+' '+(body.scaleY??1)*tall+')')
     dx+=((move||quiet||reading?0:gaze.current.x)-dx)*.31
     dy+=((move||quiet||reading?0:gaze.current.y)-dy)*.31
     brow.style.opacity=String(amount)
     lashes.style.opacity=closed?'1':'0'
     lashes.setAttribute('transform','translate(0 '+(quiet?12:amount*17)+')')
     for(let i=0;i<layers.length;i++){
       const l=layers[i], tr=get(l.id), part=parts[i]
       let x=tr.x??l.px-620, y=tr.y??l.py-1110, angle=tr.rotation??l.a
       let opacity=tr.opacity??l.opacity
       if(l.name==='eye'){
          x+=dx; y+=dy+amount*17
          if(feel==='curious'&&reaction)tr.scaleY=(tr.scaleY??1)*(1+response*(x<0?.045:.14))
          if(closed)opacity=0
       }
       if(l.name==='mouth'){
          angle+=.07*amount
          tr.scaleY=1-2*amount+.37*response
          y+=45*amount
          if(quiet)y+=20
          if(voice||(response>.5&&happy))opacity=0
       }
       if(l.name==='smile'){
          if(voice)opacity=0
          if(response>.5&&happy){opacity=1;tr.scaleY=.6+.32*response}
       }
       if(l.name==='cheek')tr.scaleY=1+.22*response
       if(l.name==='ear'&&canMove&&reaction)angle+=(l.id===6?1:-1)*response*(happy?.4:relaxed?-.27:kind?.14:l.id===6?.54:-.11)
       if(l.name==='ear')angle+=(l.id===6?-1:1)*(quiet?.38:amount*.69)
       const lower=quiet?1:amount
       if(l.name==='arm'){if(canMove&&reaction)angle+=response*(happy?.58:-.32);angle-=1.98*lower;y+=38*lower;x-=11*lower}
       if(l.name==='other'){angle+=.42*lower;y+=44*lower}
       if(move==='Tittut'&&(l.id===8||l.id===9)){
         const side=l.id===8?-1:1
         const arm=arms[l.id-8]
         const lift=Math.max(0,Math.min(1,(-y-415)/100))
         arm.setAttribute('d','M'+(side*274)+' -376 Q'+(side*260)+' '+(y+18)+' '+x+' '+y)
         arm.setAttribute('opacity',lift)
       }
       if(l.name==='foot'&&quiet)x+=l.s===1?-57:57
       const transform='translate('+x+' '+y+') rotate('+angle*57.296+') scale('+(tr.scaleX??l.s)+' '+(tr.scaleY??1)+')'
       if(part.getAttribute('transform')!==transform)part.setAttribute('transform',transform)
       if(part.getAttribute('opacity')!==String(opacity))part.setAttribute('opacity',opacity)
     }
   }
   draw(start)
   return ()=>cancelAnimationFrame(frame)
 },[move,take,offset,motion,pose,watch,gaze,reading,still,portrait])
 const drawLayers=(a,b)=>layers.slice(a,b).map(l=>
   <g data-layer={l.name} key={l.id} opacity={l.opacity} transform={`translate(${l.px-620} ${l.py-1110}) rotate(${l.a*57.296}) scale(${l.s} 1)`}>
    <image href={images[l.name]} width={l.w} height={l.h} x={-l.w*l.originX} y={-l.h*l.originY}/>
   </g>)
 return <svg className="buddy-svg" data-phase={reading?.phase} data-feeling={reading?.feeling} aria-hidden="true" viewBox={portrait?'280 465 840 620':'0 0 1400 1500'}>
   {umbrella&&<g className="umbrella" transform="rotate(-12 675 520)">
    <path d="M395 455V1000Q392 1083 313 1032" stroke="#b37a56" strokeWidth="24" fill="none" strokeLinecap="round"/>
    <path d="M89 600C-15 148 890 14 1122 360Q1008 305 807 452Q590 355 394 548Q239 477 89 600" fill="#ffbf52"/>
    <path d="M89 600Q46 333 489 188Q333 280 394 548Q239 477 89 600M489 188Q892 113 1122 360Q1008 305 807 452Q701 242 489 188" fill="#ff9177"/>
    <circle cx="488" cy="188" r="30" fill="#ea835d"/>
   </g>}
   <g ref={rig} transform="translate(700 1380)">
     {drawLayers(0,5)}
     {move==='Tittut'&&<g>
       <defs>
         <linearGradient id={prefix+'arm'} x2="0" y2="1">
           <stop stopColor="#91b9fc"/><stop offset=".6" stopColor="#86adf5"/><stop offset="1" stopColor="#7398e2"/>
         </linearGradient>
       </defs>
       <g fill="none" stroke={'url(#'+prefix+'arm)'} strokeWidth="134" strokeLinecap="round">
         <path className="peek-arm"/><path className="peek-arm"/>
       </g>
     </g>}
     {move==='Krama'&&<path className="hug-heart" d="M0 -197C-415 -382 -183 -586 0 -441C173 -586 406 -382 0 -197" fill="#ff778b" stroke="#ffc4c5" strokeWidth="12"/>}
     {drawLayers(5)}
     <g className="viseme" opacity="0">
       <path stroke="#192d57" strokeLinecap="round" strokeLinejoin="round"/>
       <ellipse fill="#ff97a8"/>
       <path stroke="#fff9f5" strokeWidth="5.6" strokeLinecap="round" fill="none"/>
     </g>
     <g className="brow" opacity="0">
      <path d="M-168 -632q42 -2 65 -29 M95 -686q27 23 68 23" stroke="#3b5289" strokeLinecap="round" fill="none" strokeWidth="15"/>
      <path className="blue-tear" d="M-145 -542q-37 47 0 51q34 -4 0 -51" fill="#baf4ff" stroke="#76bbff" strokeWidth="6"/>
     </g>
     <path className="listening" opacity="0" d="M-166 -666q37 -2 62 -22 M97 -715q24 15 62 16" stroke="#3b5289" strokeLinecap="round" fill="none" strokeWidth="13"/>
     <g className="lashes" opacity="0">
      <path d={pose==='sleep'||pose==='sit'||move==='Vakna'||reading?.feeling==='relaxed'?'M-151 -594q32 34 65 -2M97 -627q32 34 65 -2':'M-151 -591q32 -45 66 -4 M97 -620q32 -45 65 -5'} stroke="#1b386b" strokeWidth="16" strokeLinecap="round" fill="none"/>
     </g>
     <Outfit wear={wear} prefix={prefix}/>
     {pose==='sleep'&&<Comfort kind={rest}/>}
   </g>
 </svg>
}
function Greeting({act}){
 const [caption,setCaption]=useState('Hej, jag är Posty!')
 useEffect(()=>{
   const offset=performance.now()-act.start
   const second=setTimeout(()=>setCaption('Vi tar en sak i taget,'),1790-offset)
   const third=setTimeout(()=>setCaption('i din takt.'),3690-offset)
   return ()=>{clearTimeout(second);clearTimeout(third)}
 },[act])
 return caption
}
export default function Buddy({motion,sound,mood,comforted,comfort,wear,rest,welcome,command,story,watch=true,resting=false,onWake,labelText,onGreet,wakeUp,onTrick,cuePeek,readPeek}){
 const {act}=useSpeech()
 const ref=useRef(null)
 const finger=useRef(null),gaze=useRef({x:0,y:0})
 const taps=useRef(),press=useRef(),finish=useRef(),turn=useRef(0)
 const reveal=useRef(),counts=useRef({})
 const [clip,setClip]=useState(null)
 const [sitting,sit]=useState(false)
 const [touch,touchAt]=useState(false)
 const [nap,doze]=useState(false)
 const sad=mood===0&&!comforted
 const pose=rest?'sleep':sitting?'sit':sad?'sad':'normal'
 const move=clip?.name
 const hiding=move==='Tittut'&&clip.line!=='Tittut!'
 const found=()=>{
   clearTimeout(reveal.current)
   clearTimeout(finish.current)
   if(allowChime.current)chime([659,880])
   cuePeek?.('peekShow')
   setClip({name:'Tittut',id:performance.now(),offset:motion?93:115,line:'Tittut!'})
   finish.current=setTimeout(()=>setClip(null),930)
 }
 const latest=useRef(),allowChime=useRef(false)
 allowChime.current=sound&&!act&&watch&&!readPeek
 const play=name=>{
   if(rest){onWake?.();return}
   clearTimeout(finish.current)
   clearTimeout(taps.current)
   clearTimeout(reveal.current)
   sit(false)
   if(['Krama','Klappa','Fnissa'].includes(name)&&sad)comfort?.()
   const peek=name==='Tittut'
   cuePeek?.(peek?'peekHide':null)
   if(tones[name]&&sound&&!act&&!(peek&&readPeek))chime(tones[name])
   const count=counts.current[name]||0
   counts.current[name]=count+1
   const action={name,id:performance.now(),line:count%2&&!peek&&encore[name]||playText[name]}
   onTrick?.(name)
   taps.current=null;setClip(action)
   if(peek)reveal.current=setTimeout(()=>{
     setClip({...action,line:'Tittut!',offset:motion?0:115})
     cuePeek?.('peekShow')
     if(allowChime.current)chime([659,880])
   },motion?1620:1150)
   finish.current=setTimeout(()=>{
     setClip(null)
     if(name==='Gäspa')sit(true)
   },motion?animations[triggers.indexOf(name)+1][1]*1000/60:peek?2150:1400)
 }
 latest.current=play
 useEffect(()=>{
   if(command)latest.current(command.name)
 },[command])
 useEffect(()=>{
   if(wakeUp&&motion)latest.current('Vakna')
   else if(welcome&&motion)latest.current('Hälsa')
   return ()=>[finish,press,taps,reveal].forEach(t=>clearTimeout(t.current))
 },[])
 useEffect(()=>{
   if(!watch||(!motion||act)&&move==='Vakna'){
      clearTimeout(reveal.current)
      if(move==='Vakna'||move==='Tittut'){
        clearTimeout(finish.current)
        setClip(null)
      }
   }
 },[act,watch,motion])
 useEffect(()=>{
   if(!watch||!motion||move||sad||rest||sitting||act)return
   const timeout=setTimeout(()=>latest.current('Gäspa'),28000)
   return ()=>clearTimeout(timeout)
 },[watch,motion,clip,sad,rest,sitting,act])
 useEffect(()=>{
   if(!rest){doze(false);return}
   clearTimeout(finish.current);setClip(null);sit(false)
   if(!motion){doze(true);return}
   const timeout=setTimeout(()=>doze(true),1450)
   return ()=>clearTimeout(timeout)
 },[rest,motion])
 useEffect(()=>{
   if(!watch||!motion||rest)return
   function look(e){
     if(!ref.current)return
     const {left,top,width,height}=ref.current.getBoundingClientRect()
     const limit=n=>Math.max(-1,Math.min(1,n))
     gaze.current={x:limit(((e.clientX-left)/width-.5)*1.45)*24,y:limit(((e.clientY-top)/height-.35)*1.6)*19}
   }
   const release=()=>{gaze.current={x:0,y:0}}
   window.addEventListener('pointermove',look,{passive:true})
   window.addEventListener('pointerup',release)
   window.addEventListener('blur',release)
   return ()=>{
     window.removeEventListener('pointermove',look)
     window.removeEventListener('pointerup',release)
     window.removeEventListener('blur',release)
   }
 },[motion,watch,rest])
 function down(e){
   if(!e.isPrimary||e.button!==0)return
   e.currentTarget.setPointerCapture(e.pointerId)
   const {left,top,width,height}=e.currentTarget.getBoundingClientRect()
   const second=!!taps.current
   clearTimeout(taps.current);taps.current=null
   finger.current={id:e.pointerId,x:(e.clientX-left)/width,y:(e.clientY-top)/height,startX:e.clientX,startY:e.clientY,second}
   touchAt(true)
   press.current=setTimeout(()=>{
     if(finger.current){finger.current.handled=true;play('Krama')}
   },540)
 }
 function drag(e){
   const f=finger.current
   if(!f||f.id!==e.pointerId||f.handled)return
   if(Math.hypot(e.clientX-f.startX,e.clientY-f.startY)>13){
     clearTimeout(press.current)
     f.handled=true
     if(f.y<.53)play('Klappa')
   }
 }
 function cancel(){
   clearTimeout(press.current)
   touchAt(false)
   finger.current=null
 }
 function up(e){
   const f=finger.current
   if(!f||f.id!==e.pointerId)return
   cancel()
   if(f.handled)return
   if(hiding){found();return}
   if(f.second){play('Dansa');return}
   const ear=(f.x<.245||f.x>.755)&&f.y>.11&&f.y<.45
   const trick=ear?'Vifta':f.y>.56&&f.y<.91?'Fnissa':sad||f.y<.22?'Klappa':turn.current++%2?'Vinka':'Hoppa'
   taps.current=setTimeout(()=>{taps.current=null;play(trick)},230)
 }
 const label=hiding?'Hitta Posty':rest?'Väck Posty':'Lek med Posty'
 const speaking=watch&&act?.phase==='talk'
 const Bubble=onGreet?'button':'div'
 const greeting=watch&&act?.id==='intro'
 const message=watch&&act?.phase==='react'?({kind:'Jag är här',relaxed:'I din takt',happy:'Vad fint!',curious:'Jag lyssnar'})[act.feeling]:rest?(nap?'Zzz …':'God natt!'):move&&clip.line?clip.line:sitting?'Paus en stund':sad?(story?'Sitt med mig?':'Jag är här'):resting?'Lite trött …':mood===0?'Här med dig':mood===1?'Vi tar det lugnt':mood===2?'I din takt':mood===3?'Vad fint!':mood===4?'Hurra!':welcome?'Kul att ses!':labelText||'Hej kompis!'
 return <div className={'friend buddy'+(move?' moving '+move:'')+(touch?' touching':'')+(rest?' napping':'')} data-pose={pose}>
   <span className="floor"/>
   <Bubble className="bubble" aria-live="polite" onClick={onGreet}
       aria-label={onGreet?(speaking?'Avbryt uppläsning':'Lyssna på Postys hälsning'):undefined}>
     {onGreet&&<svg aria-hidden="true" width="21" height="21" viewBox="0 0 22 22">
       <circle cx="11" cy="11" r="11" fill="#396edb"/>
       <path fill="white" d={speaking?'M7 7h8v8H7z':'M8 5.8L16 11L8 16.2Z'}/>
     </svg>}
     {greeting?(speaking?<Greeting act={act}/>:'I din takt') :speaking&&act.id.startsWith('peek')?(act.id==='peekHide'?'Var är jag?':'Tittut!'):speaking?
      <span className="voice-wave" role="img" aria-label="Posty pratar"><i/><i/><i/><i/><i/></span>:message}
     {!rest&&!onGreet&&<Heart size="1.05em" fill="#ff7986" color="#ff7986"/>}</Bubble>
   <button ref={ref} className="posty" type="button" aria-label={label} onPointerDown={down} onPointerMove={drag} onPointerUp={up} onPointerCancel={cancel}
    onLostPointerCapture={cancel} onContextMenu={e=>e.preventDefault()} onClick={e=>{if(e.detail===0)hiding?found():play(sad?'Klappa':'Hoppa')}}
    onKeyDown={e=>{const key={k:'Krama',f:'Fnissa',d:'Dansa',v:'Vifta',p:'Klappa'}[e.key];if(key&&!e.repeat)play(key)}}>
      <Rig take={clip?.id} offset={clip?.offset} {...{pose,move,motion,wear,rest,gaze,watch}} umbrella={mood===0&&!rest}/>
      {touch&&motion&&<span className="touch-ring"/>}
   </button>
 </div>
}

// No timers, eye tracking, sound effects or automatic gestures in the quiet scene.
export function StillBuddy({wear,resting,motion,hug}){
 const gaze=useRef({x:0,y:0})
 return <div className="still-buddy" aria-hidden="true">
   <span className="floor"/>
   <Rig pose="sleep" motion={motion} still watch gaze={gaze} wear={wear} rest={hug?'Hjärta':resting?'Filt':'Kudde'}/>
 </div>
}

export function StoryBuddy({motion,still=false,portrait=false}){
 const gaze=useRef({x:0,y:0})
 return <div className={'story-buddy'+(portrait?' portrait':'')} aria-hidden="true">
   {!portrait&&<span className="floor"/>}
   <Rig pose="normal" gaze={gaze} motion={motion} still={still} portrait={portrait} watch/>
 </div>
}

// A single frame from the actual gesture makes each game recognizable.
// These little previews never start an animation loop or copy the narrator.
const poseFrames={Tittut:66,Hoppa:26,Dansa:53,Krama:56,Klappa:35,Vifta:26,Vinka:27,Fnissa:27}
export function GesturePicture({name}){
 const gaze=useRef({x:0,y:0})
 return <span aria-hidden="true" className={'trick-art pose-'+name}>
   <span className="floor"/>
   <Rig pose="normal" move={name} offset={poseFrames[name]} motion={false} watch={false} gaze={gaze} still/>
   <svg viewBox="0 0 100 100" className="cue-art">
    <g fill="none" strokeLinecap="round" strokeWidth="4" stroke="#4874c1">
     {name==='Tittut'&&<path d="M17 33l-7 -3m11 -4 -4 -6"/>}
     {name==='Hoppa'&&<path d="M22 83l-2 -10m8 6 -1 -5m42 2 2 -7m5 13 3 -12" stroke="#ca8727" strokeWidth="3.6"/>}
     {name==='Dansa'&&<g fill="#b44977" stroke="#b44977">
       <path d="M18 45V29l10 -3v15" fill="none"/><circle cx="15" cy="45" r="3"/><circle cx="25" cy="41" r="3"/>
       <path d="M86 29V14l6 3"/><circle cx="83" cy="29" r="3"/>
     </g>}
     {name==='Vinka'&&<path d="M8 45Q6 35 15 31m-12 5q0 -6 6 -10"/>}
     {name==='Vifta'&&<path d="M16 20L11 14m11 1 -2 -7m64 13 5 -6m-11 0 2 -7" stroke="#b44977"/>}
     {name==='Fnissa'&&<path d="M15 68l-6 -3m6 11 -7 2m77 -8 6 -3m-6 10 5 1" stroke="#ca8727"/>}
     {name==='Klappa'&&<path stroke="#de5683" fill="#ff86a9" d="M50 20Q27 3 43 2Q47 2 50 6Q53 2 57 2Q73 3 50 20"/>}
    </g>
   </svg>
 </span>
}
