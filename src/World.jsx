import React,{useState} from 'react'
import {Moon,Bed,TreePine,Sun,Shirt,MapPin,PawPrint,Droplets,Cloud,HeartHandshake,ArrowRight,ArrowLeft,Hand,Heart} from 'lucide-react'
import {GesturePicture} from './Buddy'
import {playChoices} from './guide'
import {Illustration} from './Art'
import {Replay} from './Reaction'
import {feelings,topics} from './content'
import {experiences,currentLine} from './narration'

export const defaults={wear:'Utan',place:'Sjön',pet:'Ingen',growth:0}
const choices=[
 ['Kläder','wear',Shirt,['Utan','Mössa','Blomma','Fluga']],
 ['Plats','place',MapPin,['Sjön','Rummet','Trädgården']],
 ['Vänner','pet',PawPrint,['Ingen','Kanin','Kyckling']]
]
function Room(){
 return <div className="room" aria-hidden="true">
  <svg viewBox="0 0 760 360" preserveAspectRatio="xMidYMax slice">
   <path fill="#cb9e87" d="M0 277H760V360H0Z"/>
   <path stroke="#fff1d2" strokeWidth="14" d="M0 276H760"/>
   <path d="M0 315H760M95 285L79 316M610 285L624 316M296 318L267 352M701 318L734 352" stroke="#b48177" strokeWidth="3" opacity=".56"/>
   <ellipse cx="380" cy="324" rx="211" ry="25" fill="#e99797"/>
   <ellipse cx="380" cy="322" rx="188" ry="19" fill="#ffb5a7"/>
   <rect x="108" y="72" width="147" height="141" rx="47" fill="#85a6e2" stroke="#fff5da" strokeWidth="13"/>
   <circle cx="201" cy="113" r="21" fill="#fff3ba"/><circle cx="193" cy="105" r="19" fill="#85a6e2"/>
   <path d="M116 162Q146 146 182 170Q220 152 248 163V177Q248 206 205 206H155Q115 205 116 171" fill="#6486c6"/>
   <path d="M180 72V206M110 142H254" stroke="#fff3db" strokeWidth="9"/>
   <rect x="86" y="208" width="187" height="14" rx="7" fill="#fff8eb"/>
   <path d="M513 287L524 175H670L680 287Z" fill="#a97a70"/>
   <rect x="515" y="187" width="160" height="42" rx="6" fill="#e1ae8d"/>
   <rect x="512" y="236" width="167" height="43" rx="6" fill="#efb895"/>
   <rect x="505" y="167" width="182" height="18" rx="9" fill="#ffe3c3"/>
   <circle cx="594" cy="210" r="6" fill="#995f57"/><circle cx="594" cy="258" r="6" fill="#995f57"/>
   <path d="M607 159H660M619 149H663" stroke="#9e89da" strokeWidth="11" strokeLinecap="round"/>
   <path d="M566 145Q490 82 524 85Q554 87 560 136Q536 38 563 48Q590 49 568 133Q604 55 618 82Q626 112 566 145" fill="#5bb394"/>
   <path d="M535 122H592L585 164Q566 173 541 164Z" fill="#ff9e74"/>
  </svg>
 </div>
}
function Butterfly(){
 return <svg viewBox="0 0 64 58" aria-hidden="true">
  <path d="M32 23Q29 15 23 14M32 23Q35 15 41 14" stroke="#85548f" strokeWidth="3" fill="none" strokeLinecap="round"/>
  <g className="wings">
    <path d="M32 28C3 -24 -11 29 18 32C-7 58 27 60 32 35C39 60 70 58 48 32C79 25 61 -24 32 28" fill="#b385ed"/>
    <path d="M23 27Q4 14 13 13Q21 15 23 27M41 27Q60 14 51 13Q43 15 41 27" fill="#f3cfff"/>
    <circle cx="20" cy="42" r="4" fill="#ffe296"/><circle cx="44" cy="42" r="4" fill="#ffe296"/>
  </g><rect x="29" y="22" width="6" height="22" rx="3" fill="#79579b"/>
 </svg>
}
function Plant({growth}){
 return <svg className="plant" key={growth} viewBox="0 0 120 148" aria-hidden="true">
   <path d="M60 121V75Q60 46 68 35" fill="none" stroke="#349e7d" strokeWidth="7" strokeLinecap="round" transform={'translate(0 '+(3-growth)*18+')'}/>
   <path d="M60 105Q-14 56 18 61Q48 53 60 105M62 105Q76 56 110 71Q108 103 62 105" fill="#64ca89"/>
   {growth>0&&<path d="M61 74Q5 40 37 34Q61 35 61 74M60 72Q88 34 100 48Q109 66 60 72" fill="#4ab887"/>}
   {growth===2&&<ellipse cx="64" cy="47" rx="15" ry="20" fill="#ff97ab"/>}
   {growth>=3&&<g className="bloom" transform="translate(67 38)">
     {Array.from({length:7},(_,i)=><ellipse key={i} cy="-18" rx="11" ry="19" fill={growth>=4?'#ffc759':'#ff9bb5'} transform={'rotate('+i*360/7+')'}/>)}
     <circle r="16" fill="#ffefa1"/><path d="M-8 -3v2M8 -3v2M-3 5q3 3 6 0" fill="none" stroke="#805139" strokeLinecap="round" strokeWidth="3"/>
   </g>}
   <path d="M22 104H99L89 140Q60 151 31 140Z" fill="#e98b69"/><rect x="17" y="96" width="86" height="18" rx="8" fill="#ffb588"/>
 </svg>
}
function Pet({pet}){
 const rabbit=pet==='Kanin'
 return <svg className="pet" aria-hidden="true" viewBox="0 0 126 152">
  <ellipse cx="63" cy="141" rx="49" ry="8" fill="#536484" opacity=".2"/>
  <g className="animal">
  {rabbit?<g transform="rotate(-10 63 86)">
    {[39,84].map((x,i)=><g key={x} transform={'rotate('+(i?10:-12)+' '+x+' 61)'}><ellipse cx={x} cy="43" rx="17" ry="41" fill="#fffbf2" stroke="#ebcdc7" strokeWidth="3"/><ellipse cx={x} cy="41" rx="8" ry="30" fill="#ffb8bf"/></g>)}
   </g>:<path d="M56 59Q24 15 51 23Q63 29 61 49Q77 11 89 26Q91 47 56 59" fill="#ffa646"/>}
  <path d="M28 144L41 136M97 144L85 136" stroke={rabbit?'#e4ad9e':'#f08a40'} strokeWidth="12" strokeLinecap="round"/>
  <path d="M8 96Q8 47 64 47Q117 48 117 97T64 143Q8 143 8 96" fill={rabbit?'#fffbf2':'#ffdb6c'} stroke={rabbit?'#eecfc0':'#ffbc4c'} strokeWidth="3"/>
  <path d="M39 88v6m48 -6v6" stroke="#243754" strokeWidth="9" strokeLinecap="round"/>
  <path d="M26 104h8m58 0h8" stroke="#ffacb3" strokeWidth="9" strokeLinecap="round"/>
  {rabbit?<><path d="M52 105q6 7 11 0q5 7 11 0" fill="none" stroke="#774859" strokeWidth="4" strokeLinecap="round"/><ellipse cx="63" cy="100" rx="6" ry="4" fill="#e68094"/></>:<path d="M47 102Q62 89 79 102Q62 120 47 102" fill="#f39132"/>}
  </g>
 </svg>
}
export function Scenery({mood,world,rest,play,water}){
 const room=world.place==='Rummet'||rest==='Lugn vrå'
 return <>
  {room&&<Room/>}
  <div className="weather" aria-hidden="true">
   {mood===0&&Array.from({length:32},(_,i)=><i key={i} style={{left:(i*17%100)+'%',top:(i*43%88)+'%',animationDelay:(-i*.37)+'s'}}/>)}
   {mood===1&&<div className="soft-cloud"/>}
   {(mood===2||mood===3||world.growth===4&&world.place==='Trädgården')&&<div className="butterfly"><Butterfly/></div>}
   {mood===4&&<svg className="swallows" viewBox="0 0 130 80">{[[5,45],[55,17],[86,42]].map(([x,y])=><path key={x} d="M1 0Q15 0 21 13Q28 -1 42 0" transform={'translate('+x+' '+y+')'} stroke="#537dba" fill="none" strokeWidth="5" strokeLinecap="round"/>)}</svg>}
  </div>
  {world.pet!=='Ingen'&&<button className="pet-button" aria-label={'Lek med '+world.pet.toLowerCase()} onClick={()=>play('Vinka')}><Pet pet={world.pet}/></button>}
  {!room&&world.place==='Trädgården'&&<button className="plant-button" aria-label={world.growth===4?'Nytt frö i krukan':'Ge plantan vatten'} onClick={water}><Plant growth={world.growth}/></button>}
 </>
}

export function QuickActions({go,open}){
 return <div className="quick">
   <button data-cue="topic1" onClick={()=>open({topic:1})}><Illustration index={1}/>Min energi</button>
   <button data-cue="tiredPick" onClick={()=>go('rest')}><GesturePicture name="Klappa"/>Trötta Posty</button>
   <button data-cue="worldPick" onClick={()=>go('world')}><Pet pet="Kanin"/>Min värld</button>
 </div>
}
export function Experience({mode,go,mood,comforted,world,setWorld,play,water,rest,setRest,finish,more,motion,moreGames,changeGames,lastGame,show}){
 const [tab,choose]=useState(0)
 const [,key,,items]=choices[tab]
 const [title,desc,topic]=feelings[mood]||[]
 const [heading,text]=experiences[currentLine({mode,comforted,rest})]||[]
 const back=()=>go(null)
 const putOn=item=>{
    setWorld({...world,[key]:item})
    play(['Vinka','Hoppa','Hälsa'][tab])
 }
 return <section className={'experience '+mode} aria-live="polite">
   {mode==='play'&&<>
    <h1>{heading}</h1>
    <p>{text}</p>
    <div className="tricks">{playChoices.slice(moreGames?4:0,moreGames?8:4).map(([name,label])=>
       <button key={name} onClick={()=>play(name)} data-cue={'do'+name+' again'+name} className={lastGame===name?'favorite':''}>
         <GesturePicture name={name}/>{label}
       </button>)}</div>
    <button className="switch-games" data-cue={moreGames?'firstGames':'moreGames'} onClick={changeGames}>
      {moreGames?<><ArrowLeft size={20}/>Första lekarna</>:<>Fler lekar<ArrowRight size={20}/></>}
    </button>
    <button className="link" onClick={()=>go('story')}><Cloud size={21}/> En regnig dag med Posty</button>
   </>}
   {mode==='story'&&<>
    <h1>{heading}</h1>
    <p>{text}</p>
    <div className="picks"><button onClick={()=>play('Klappa')}><Hand/>Klappa Posty</button><button onClick={()=>play('Krama')}><Heart/>Kram</button></div>
    <button className="link" onClick={()=>go('play')}>Tillbaka till leken</button>
   </>}
   {mode==='rest'&&<>
    <h1>{heading}</h1>
    <p>{text}</p>
    {!rest?<div className="picks">{[['Filt',Moon],['Kudde',Bed],['Lugn vrå',TreePine]].map(([name,Icon])=><button key={name} onClick={()=>setRest(name)}><Icon/>{name}</button>)}</div>:
     <button className="link" onClick={()=>{setRest(null);play('Hälsa')}}><Sun size={21}/>God morgon, Posty!</button>}
   </>}
   {mode==='world'&&<>
    <h1>Min värld</h1>
    <div className="wardrobe">
     {choices.map(([label,field,Icon],i)=><button key={field} onClick={()=>choose(i)} aria-pressed={i===tab}><Icon/>{label}</button>)}
    </div>
    <div className="picks">{items.map(item=><button key={item} onClick={()=>putOn(item)} aria-pressed={world[key]===item}>{item}</button>)}</div>
    {world.place==='Trädgården'&&<button className="link" onClick={water}><Droplets size={18}/>{world.growth>=4?'Plantera ett nytt frö':'Vattna blomman'}</button>}
    {world.place!=='Trädgården'&&<button className="link" onClick={back}>Klar</button>}
   </>}
   {mode==='mood'&&<>
     <div className="mood-title"><Replay {...{mood,motion}}/><h1>{title}</h1></div>
     <p>{desc}</p>
     {mood===0&&<button className="show-someone" onClick={()=>show(2)}>Visa en vuxen · Sitt med mig</button>}
     <div className="picks"><button onClick={()=>play('Krama')}><HeartHandshake/>Kram</button><button onClick={finish} className="done">Klar för nu</button></div>
     <button className="link" onClick={()=>more(topic)}>Utforska {topics[topic].title.toLowerCase()}</button>
   </>}
 </section>
}
