import React,{useState,useEffect,useLayoutEffect,useRef} from 'react'
import {createRoot} from 'react-dom/client'
import {ArrowLeft,Star,Settings,ChevronRight,Check} from 'lucide-react'
import {ArtColors,Illustration, Mood,moods, Spark} from './Art'
import Meadow from './Meadow'
import Buddy,{StoryBuddy} from './Buddy'
import {SpeechStage,useSpeech} from './Speech'
import {Scenery,QuickActions,Experience,defaults} from './World'
import './world.css'
import Activities from './Activities'
import {topics} from './content'
import {chime,stopChimes} from './effects'
import './app.css'
import './dialog.css'
import './motion.css'
import {ActionButton} from './Reaction'
import Reader from './Reader'
import {currentLine} from './narration'

import {Needs,Showing} from './NeedCards'
import Calm from './Calm'
import {Invitation} from './Invitation'
import Navigation,{pages} from './Navigation'
import {playChoices,dayGuide,starsGuide,exploreGuide,gamesGuide} from './guide'
import {games,meeting,welcomeLines} from './companion.js'
import './shell.css'
function useLocal(key,initial){
 const [value,setValue]=useState(()=>{
   try {return JSON.parse(localStorage.getItem('posty-'+key))??initial} catch{return initial}
 })
 useEffect(()=>{try{localStorage.setItem('posty-'+key,JSON.stringify(value))}catch{}},[key,value])
 return [value,setValue]
}
function Header({page,navigate,line,auto,settings,back,introRef,stopRef,onStop}){
 return <header>
 {back?<button className="back-page" onClick={back}><ArrowLeft size={21} aria-hidden="true"/>Tillbaka</button>:
 <button className="logo" onClick={()=>navigate('home')} aria-label="Posty, hem">Posty<Spark size="0.43em"/></button>}
 <Navigation page={page} navigate={navigate}/>
 <div className="tools">
   {line&&<Reader ids={Array.isArray(line)?line:[line]} auto={auto} onStop={onStop} stopRef={stopRef} introRef={page==='home'?introRef:undefined}/>}
   <button className="circle" aria-label="Inställningar" onClick={settings}><Settings/></button>
 </div>
 </header>
}

function Cards({open,explore=false,stars}){
 return <div className={'cards'+(explore?' expanded':'')}>
  {topics.map(({title,color,subtitle},i)=><ActionButton className={'tile '+color} data-cue={'topic'+i} key={title} previewIndex={i} onClick={()=>open({topic:i})}>
   <div className="art"><Illustration index={i}/></div>
   <div className="tile-name">{title}</div>
   {explore&&<div className="desc">{subtitle}</div>}
   <span className="next">{stars.includes(i)?<Check aria-label="Klar"/>:<ChevronRight/>}</span>
  </ActionButton>)}
 </div>
}
function Stars({stars,open,navigate}){
 return <div className="collection">
   {[...topics,{title:'Dagens känsla',color:'sunny'}].map(({title,color},i)=>
     <button key={i} data-cue={'topic'+i} className={'badge '+color+(stars.includes(i)?' earned':'')} onClick={()=>i===5?navigate('day'):open({topic:i})}>
       {i===5?<Mood index={3}/>:<Illustration index={i}/>}
       {stars.includes(i)&&<Star strokeWidth={1.6} size={30} aria-hidden="true"/>}
       <strong>{title}</strong>
       <small>{stars.includes(i)?'Stjärna samlad':'Prova'}</small>
     </button>)}
 </div>
}
function App(){
 const {act}=useSpeech()
 const root=useRef(null)
 const introRef=useRef(null)
 const stopRef=useRef(null)
 const [page,setPage]=useState('home')
 const [calm,setCalm]=useLocal('calm',false)
 const [company,stay]=useState(false)
 const [companyCards,showCards]=useState(false)
 const [memory,saveMemory]=useLocal('game',null)
 const [previous,setPrevious]=useState(memory)
 const [nextRound,setNextRound]=useLocal('nextHello',0)
 const [round]=useState(()=>Number.isInteger(nextRound)?nextRound:0)
 const firstLook=useRef(true)
 const direct=useRef(false)
 const hello=meeting(round,memory===false?null:previous)
 const rememberGame=id=>{
   if(memory!==false&&Object.hasOwn(games,id))saveMemory(id)
 }
 const toggleMemory=()=>{
   setPrevious(null)
   saveMemory(memory===false?null:false)
 }
 useEffect(()=>{
   if(page==='home'&&!calm&&firstLook.current){
     firstLook.current=false
     setNextRound((round+1)%welcomeLines.length)
   }
 },[page,calm])
 const [autoAnswer,allowAnswer]=useState(false)
 const [moreGames,showMoreGames]=useState(false)
 const [peek,setPeek]=useState(null)
 const cuePeek=id=>{
   if(id==='peekHide')allowAnswer(true)
   if(!id){stopRef.current?.();allowAnswer(false)}
   setPeek(id)
 }
 const [choice,choose]=useState(null)
 const returnFocus=useRef(null)
 const show=id=>{
   allowAnswer(false)
   returnFocus.current=!calm&&!company&&mode==='mood'?'.show-someone':'.need-options .need-'+id
   choose(id)
   window.scrollTo(0,0)
 }
 const leaveCard=React.useCallback(()=>choose(null),[])
 const changeCalm=()=>{
   stopChimes()
   allowAnswer(false)
   if(company){
     returnFocus.current='.choose-company'
     stay(false)
     window.scrollTo(0,0)
     return
   }
   returnFocus.current=calm?'.tools .circle':'.calm-exit'
   setCalm(!calm)
   window.scrollTo(0,0)
 }
 useLayoutEffect(()=>{
   if(choice===null&&returnFocus.current){
      root.current?.querySelector(returnFocus.current)?.focus({preventScroll:true})
      returnFocus.current=null
   }
 },[choice,calm,company])
 const [dialog,open]=useState(null)
 const [sound,setSound]=useLocal('sound',true)
 const [autoRead,setAutoRead]=useLocal('autoRead',false)
 const [motion,setMotion]=useLocal('motion',!matchMedia('(prefers-reduced-motion: reduce)').matches)
 const [stars,setStars]=useLocal('stars',[])
 const [world,setWorld]=useLocal('world',defaults)
 const today=new Date().toLocaleDateString('sv-SE')
 const [visit,remember]=useLocal('visit',null)
 const [welcome,greet]=useState(()=>!!visit&&visit!==today)
 useEffect(()=>{if(!calm&&page==='day'&&visit!==today)remember(today)},[page,calm])
 const [mode,setMode]=useState(null)
 const [mood,feel]=useState(null)
 const [rest,setRest]=useState(null)
 const [comforted,comfort]=useState(false)
 const [command,trigger]=useState(null)
 // The child can simply watch. The story never waits for a correct gesture.
 useEffect(()=>{
   if(mood!==0||comforted||dialog||calm||act?.phase==='talk')return
   if(act?.id==='mood0'){comfort(true);return}
   const timeout=setTimeout(()=>comfort(true),act?.id==='rainy'?2200:13000)
   return ()=>clearTimeout(timeout)
 },[mood,comforted,dialog,calm,act])
 const play=name=>trigger({name})
 const water=()=>{setWorld({...world,growth:(world.growth+1)%5});play(world.growth===2?'Hoppa':'Vinka')}
 const go=(next,choice=null)=>{
    greet(false)
    showMoreGames(false)
    setPeek(null)
    allowAnswer(!!next)
    setMode(next)
    feel(next==='story'?0:choice)
    setRest(null)
    comfort(false)
    trigger(null)
    if(next==='rest')play('Gäspa')
    if(choice===4)play('Dansa')
    if(choice===3)play('Vinka')
    window.scrollTo(0,0)
 }
 const navigate=n=>{
   if(n==='home')setPrevious(memory)
   direct.current=false
   const returning=welcome&&n==='day'
   go(null)
   if(returning)greet(true)
   setPage(n)
 }
 const startPlay=()=>{
   direct.current=true
   setPage('day')
   go('play')
   if(playChoices.slice(4).some(([id])=>id===hello.last))showMoreGames(true)
 }
 const startCompany=()=>{
   stopChimes()
   allowAnswer(false)
   returnFocus.current='.calm-exit'
   showCards(false)
   stay(true)
   window.scrollTo(0,0)
 }
 const enterCalm=()=>{
   open(null)
   stay(false)
   stopChimes()
   allowAnswer(false)
   returnFocus.current='.calm-exit'
   setCalm(true)
   window.scrollTo(0,0)
 }
 const toggleSound=()=>{if(!sound)chime([523,659]);setSound(!sound)}
 const collect=id=>{if(!stars.includes(id))setStars([...stars,id])}
 const finish=()=>{
    open({reward:{id:5,first:!stars.includes(5)},gentle:mood<=1})
    collect(5)
    go(null)
 }
 const more=topic=>{collect(5);open({topic,gentle:mood<=1});go(null)}
 const visibleWorld=mode==='rest'||mode==='mood'||mode==='story'?{...world,place:'Sjön'}:world
 const sleep=mode==='rest'
 const auto=autoRead&&autoAnswer&&!!mode&&(command?.name!=='Tittut'||!!peek)
 const back=mode?()=>{
   if(mode==='story')go('play')
   else if(direct.current)navigate('home')
   else go(null)
 }:null
 const lastGame=direct.current&&playChoices.slice(moreGames?4:0,moreGames?8:4).some(([id])=>id===hello.last)?hello.last:null
 const line=page==='home'?hello.audio:page==='explore'?exploreGuide:page==='stars'?starsGuide:page==='day'&&!mode?dayGuide(welcome):
   peek||(mode==='play'?gamesGuide(moreGames,lastGame):currentLine({page,mode,mood,comforted,rest,welcome}))
 const changeGames=()=>{
   setPeek(null)
   trigger(null)
   allowAnswer(false)
   showMoreGames(!moreGames)
 }
 useEffect(()=>{
   function escape(e){
     if(e.key!=='Escape'||choice!==null||dialog||company||calm)return
     if(back)back()
     else if(page!=='home')navigate('home')
   }
   window.addEventListener('keydown',escape)
   return ()=>window.removeEventListener('keydown',escape)
 })
 useLayoutEffect(()=>{
   if(mode)returnFocus.current=null
   if(mode)root.current?.querySelector('.back-page')?.focus({preventScroll:true})
 },[mode])

 if(choice!==null)return <div ref={root} className={'app quiet note-page'+(calm||company?' moonlit':'')}><Showing motion={motion} calm={calm||company} id={choice} close={leaveCard}/></div>
 if(calm||company)return <div ref={root} className="app quiet moonlit"><Calm cards={company&&companyCards} showCards={showCards} company={company} motion={motion} exit={changeCalm} show={show} wear={world.wear}/></div>
 const secondary=page==='explore'||page==='stars'
 return <div ref={root} data-page={page} data-weather={mood} className={'app'+(motion?'':' quiet')+(secondary?' secondary':'')+(mode?' visiting':'')}>
   <ArtColors/>
   <Meadow/>
   <Header auto={auto} onStop={()=>allowAnswer(false)} back={back} page={direct.current?"home":page} {...{navigate,introRef,stopRef}} line={!dialog&&line} settings={()=>{allowAnswer(false);open({settings:true})}}/>
   <main>
     {page==='home'?<>
       <div className="stage">
         <Buddy key="home" {...{motion,sound}} wakeUp={firstLook.current} onTrick={rememberGame} watch={!dialog} wear={world.wear} onGreet={()=>introRef.current?.()} labelText="Hej, jag är Posty!"/>
       </div>
       <Invitation {...{startPlay,startCompany}}/>
       <Needs show={show}/>
     </>:page==='day'?<><div className="stage">
       <Scenery {...{mood,rest,play,water}} world={visibleWorld}/>
       <Buddy key={mode==="play"?mode+moreGames:mode||"day"} labelText={mode==="play"&&lastGame?games[lastGame][0]+"?":undefined} {...{motion,sound,mood,comforted,rest,welcome,command}} story={mode==='story'} resting={sleep} wear={world.wear}
          cuePeek={mode==='play'?cuePeek:undefined} readPeek={autoRead}
          watch={!dialog} onTrick={mode==='play'||!mode?rememberGame:undefined} onWake={()=>setRest(null)} comfort={()=>comfort(true)}/>
     </div>
     {mode?<Experience key={mode} {...{moreGames,changeGames,lastGame,show}} {...{mode,go,mood,comforted,world,setWorld,play,water,rest,setRest,finish,more,motion}}/>:<>
       <section className="checkin" aria-labelledby="question">
         <h1 id="question">Hur mår du idag?</h1>
         <div className="moods">{moods.map((name,i)=><ActionButton data-cue={'face'+i} key={name} onClick={()=>go('mood',i)}><Mood index={i}/>{name}</ActionButton>)}</div>
       </section>
       <QuickActions go={go} open={open}/>
       </>}
       </>:<section className="inside">
       <div className="page-pal"><StoryBuddy motion={motion}/></div>
       <h1>{pages[page]}</h1>
       <p>{page==='explore'?'Vad vill du veta mer om?':stars.length===0?'Här samlas dina stjärnor. Välj något du vill prova!':stars.length===6?'Nu har du upptäckt alla sex stjärnor!':`Du har hittat ${stars.length} av 6 stjärnor. Fortsätt i din takt.`}</p>
       {page==='explore'?<Cards {...{open,stars}} explore/>:<Stars {...{open,navigate,stars}}/>}
       </section>}
   </main>
   {dialog&&<Activities {...{dialog,open,sound,motion,setMotion,enterCalm,toggleSound,collect,stars,autoRead,setAutoRead,toggleMemory}} remember={memory!==false} reset={()=>setStars([])}/>}
 </div>
}
createRoot(document.querySelector('#root')).render(<SpeechStage><App/></SpeechStage>)
