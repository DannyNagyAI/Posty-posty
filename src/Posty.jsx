import React,{useEffect,useRef,useState} from 'react'
import {Heart} from 'lucide-react'
import {chime} from './effects'

const Player=React.lazy(()=>import('./Player'))
const tricks={
 Hoppa:{time:1060,text:'Tjoho!',notes:[392,659,784]},
 Vinka:{time:1450,text:'Hej igen!',notes:[587,740,587]},
 Dansa:{time:1720,text:'Hihi!',notes:[523,659,523,784]},
 Nicka:{time:1900,text:'Jag lyssnar',notes:[392,493]}
}
const home=['Hoppa','Vinka','Dansa']

// Both players consume the very same timelines. A press while the player
// is loading starts its gesture as soon as the first frame is available.
export function Character({motion,sound,auto}){
 const player=useRef(null)
 const turn=useRef(0)
 const [loaded,setLoaded]=useState(false)
 const [move,setMove]=useState(auto||null)
 const [busy,setBusy]=useState(false)
 useEffect(()=>{
   if(!motion)setLoaded(false)
 },[motion])
 useEffect(()=>{
   if(!move||(!loaded&&motion))return
   if(motion) player.current?.playGesture(move)
   setBusy(true)
   const timer=setTimeout(()=>{setBusy(false);setMove(null)},tricks[move].time)
   return ()=>clearTimeout(timer)
 },[move,motion,loaded])
 const play=()=>{
   if(move||busy)return
   const trick=auto||home[turn.current++%home.length]
   if(sound)chime(tricks[trick].notes)
   setMove(trick)
 }
 const show=!auto||motion
 const Wrapper=show?'button':'div'
 return <div className={'friend'+(busy?' moving '+move:'')}>
   <span className="floor"/>
   {!auto&&<div className="bubble" aria-live="polite">{busy?tricks[move].text:'Hej kompis!'} <Heart size="1.1em" fill="#ff7986" color="#ff7986"/></div>}
   <Wrapper className="posty" aria-label={show?(auto?'Spela igen med Posty':'Lek med Posty'):undefined} onClick={show?play:undefined}>
     {motion&&<React.Suspense fallback={null}><Player player={player} ready={setLoaded}/></React.Suspense>}
     {(!motion||!loaded)&&<img alt="" src="/posty.png"/>}
   </Wrapper>
 </div>
}
