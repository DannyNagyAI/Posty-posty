import React,{useEffect,useLayoutEffect,useRef,useState} from 'react'
import {Moon,ArrowLeft,Check,ChevronRight,Copy,X} from 'lucide-react'
import {topics,energy,cards} from './content'
import {prompts,activityLines,options} from './narration'
import Reader from './Reader'
import {Replay} from './Reaction'
import {useSpeech} from './Speech'
import {StoryBuddy} from './Buddy'
import {Character} from './Posty'
import {chime,celebrate} from './effects'

function Settings({enterCalm,sound,toggleSound,motion,setMotion,reset,close,autoRead,setAutoRead,remember,toggleMemory}){
 const [confirm,ask]=useState(false)
 if(confirm)return <>
   <h2>Ta bort alla stjärnor?</h2>
   <p>Stjärnorna på den här enheten försvinner. Du kan alltid samla dem igen.</p>
   <button className="primary" onClick={()=>{reset();close()}}>Ta bort alla</button>
   <button className="plain" onClick={()=>ask(false)}>Avbryt</button>
 </>
 return <>
  <h2>Inställningar</h2>
  {[[sound,'Ljudeffekter',toggleSound],[motion,'Rörelser och konfetti',()=>setMotion(!motion)],[autoRead,'Läs svar automatiskt',()=>setAutoRead(!autoRead)],[remember,'Kom ihåg senaste leken',toggleMemory]].map(([value,label,change])=>
    <button className="setting" key={label} role="switch" aria-checked={value} onClick={change}>{label}<span/></button>)}
  <p className="memory-note">Stäng av för att glömma leken direkt.</p>
  <button className="calm-start" onClick={enterCalm}><Moon size={20}/>Lugnt läge</button>
  <details className="about">
   <summary>För vuxna · Om Posty</summary>
   <p>Lugnt läge visar bara hjälpkort och vila. Du kan lämna det med knappen Vanligt läge.</p>
   <p>Posty är en gratis kompis för barn med postcovid. Här finns inga poängkrav. Du får pausa när du vill.</p>
   <p>Postys röst är förinspelad med ElevenLabs (elevenlabs.io). Uppspelningen sker på enheten. Inga svar skickas till ElevenLabs.</p>
   <p>Tryck på Lyssna för att höra Posty. Du kan lyssna även om ljudeffekterna är avstängda.</p>
   <p>Posty kan inte bedöma hur du mår. Berätta för en trygg vuxen om du mår dåligt. Kontakta vården om du har frågor om din hälsa.</p>
   <p>Hjälpkorten och dina egna meddelanden läses bara upp när du trycker på knappen. I Lugnt läge rör sig bara Postys ansikte när du lyssnar.</p>
   <p>Posty minns dina stjärnor, din värld, inställningar och senaste besöksdag när det går att spara. Dina svar om hur du mår sparas inte.</p>
  </details>
  <button className="plain" onClick={()=>ask(true)}>Nollställ stjärnor</button>
 </>
}
function Select({topic,options,select,chosen}){
 return <div className="options">
  {options.map(([label],i)=><button key={i} data-cue={'option'+topic+'_'+i} onClick={()=>select(i)} aria-pressed={chosen?.includes(i)}>
   {label}{chosen?<span className="square">{chosen.includes(i)&&<Check size={17}/>}</span>:<ChevronRight size={20}/>}
  </button>)}
 </div>
}
function Message({info,chosen,reader}){
 const [copied,status]=useState('')
 const note=useRef(null)
 const text=[info.lead,...chosen.map(n=>info.options[n][1]),info.end].join('\n\n')
 async function copy(){
   try{
     await navigator.clipboard.writeText(text)
     status('Kopierat!')
   }catch{
     const range=document.createRange()
     range.selectNodeContents(note.current)
     const selection=window.getSelection()
     selection.removeAllRanges()
     selection.addRange(range)
     status('Markera och kopiera texten')
   }
 }
 return <>
   <h2>Dina ord</h2>
   {reader}
   <p>Du kan visa det här för {info.recipient}.</p>
   <p className="note" ref={note}>{text}</p>
   <button className="copy" onClick={copy} aria-live="polite">{copied==='Kopierat!'?<Check size={18}/>:<Copy size={18}/>}{copied||'Kopiera text'}</button>
 </>
}
function Topic({topic,pick,select,chosen,setChosen,finish,motion,autoRead}){
 const {act}=useSpeech()
 const isMessage=!!cards[topic]
 const [title,hint]=prompts[topic]
 const reader=<Reader auto={autoRead&&pick!==null&&!isMessage} ids={activityLines(topic,pick,chosen)}/>
 const result=pick!==null
 return <>
  <div className="story-place">
    {act?<StoryBuddy motion={motion} portrait/>:<Replay topic={topic} motion={motion} pick={pick} count={chosen.length}/>}
  </div>
  {isMessage?
   result?<Message info={cards[topic]} chosen={chosen} reader={reader}/>:<>
    <h2>{title}</h2>{reader}<p>{hint}</p>
    <Select topic={topic} options={cards[topic].options} chosen={chosen} select={i=>setChosen(chosen.includes(i)?chosen.filter(x=>x!==i):[...chosen,i])}/>
    <button className="primary" disabled={!chosen.length} onClick={()=>select(0)}>Visa min text</button>
   </>:result?<Read topic={topic} choice={options[topic][pick]} reader={reader}/>:<>
    <h2>{title}</h2>
    {reader}
    <p>{hint}</p>
    {topic===1?<div className="options power">{energy.map(([label],i)=>
     <button key={i} data-cue={'option1_'+i} onClick={()=>select(i)}><span className="powerIcon">{energy.map((_,j)=><i key={j} className={j<=i?'lit':''}/>)}</span>{label}<ChevronRight size={20}/></button>)}</div>
     :<Select topic={topic} options={options[topic]} select={select}/>}
   </>}
  {result&&<button className="primary" onClick={finish}>Klar för nu <Check size={20}/></button>}
 </>
}
function Read({topic,choice:[label,body,more],reader}){
 return <>
  <h2>{topic===1?body:label}</h2>
  {reader}
  {topic!==1&&<p>{body}</p>}
  {topic===3&&<strong>Du kan säga</strong>}
  <p className="note">{topic===3?'”'+more+'”':more}</p>
 </>
}

function Reward({id,close,motion,sound,first,calm,autoRead}){
 const {act}=useSpeech()
 const canvas=useRef(null)
 const gesture=calm?'Nicka':['Vinka','Hoppa','Dansa','Vinka','Vinka','Dansa'][id]
 useEffect(()=>{
   if(sound&&!autoRead)chime(calm?[392,493]:[523,659,784,1047])
   if(motion&&!calm)return celebrate(canvas.current)
 },[])
 return <>
  <canvas ref={canvas} className="confetti"/>
  <div className="prize">
    <div hidden={!!act}><Character {...{motion,sound}} auto={gesture}/></div>
    {act&&<StoryBuddy motion={motion}/>}
  </div>
  <h2>{calm?'Tack för att du berättade':first?'En stjärna till dig!':'Fint att ses igen!'}</h2>
  <Reader auto={autoRead} ids={[calm?'thanks':first?'prize':'again']}/>
  <p>{first?'Nu finns stjärnan för '+(topics[id]?.title||'Dagens känsla')+' i din samling.':'Du får komma tillbaka när du vill. Dina stjärnor finns kvar.'}</p>
  <button className="primary" onClick={close}>Tillbaka</button>
 </>
}
export default function Activities(props){
 const {dialog:{topic,settings},open,collect,stars,sound,motion,autoRead}=props
 const box=useRef(null)
 const [pick,select]=useState(null)
 const [chosen,setChosen]=useState([])
 const [reward,setReward]=useState(props.dialog.reward||null)
 const id=topic??5
 const close=()=>open(null)
 function finish(){
    setReward({id,first:!stars.includes(id)})
    collect(id)
 }
 useLayoutEffect(()=>{
   const el=box.current
   el.showModal()
   return ()=>el.close()
 },[])
 useLayoutEffect(()=>{
    const heading=box.current.querySelector('h2')
    heading.tabIndex=-1
    heading.focus({preventScroll:true})
    box.current.scrollTop=0
 },[pick,reward,topic])
 return <dialog ref={box} aria-label={settings?'Inställningar':topics[topic]?.title||'Dagens känsla'} onCancel={close}
   onClick={e=>{if(e.target===box.current)close()}}>
  <div className={'panel '+(topics[topic]?.color||'aqua')}>
    <button className="circle close" aria-label="Stäng" onClick={close}><X size={21}/></button>
    {pick!==null&&!reward&&<button className="circle back" aria-label="Tillbaka" onClick={()=>select(null)}><ArrowLeft size={21}/></button>}
    {settings?<Settings {...props} close={close}/>
      :reward?<Reward {...{motion,sound,close,autoRead,...reward}} calm={props.dialog.gentle||(topic===1&&pick<2)||(topic===3&&pick<3)}/>
      :<Topic {...{topic,pick,select,chosen,setChosen,finish,motion,autoRead}}/>}
  </div>
 </dialog>
}
