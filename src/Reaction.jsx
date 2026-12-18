import React,{useEffect,useRef,useState} from 'react'
import {Illustration,Mood,moods} from './Art'
import {topics} from './content'

// Interactive cards play once per hover or keyboard focus. A tap opens a
// larger, replayable version, so phones don't lose the action to the dialog.
export function ActionButton({children,className='',previewIndex,...props}) {
 const [active,show]=useState(false)
 const timer=useRef(null)
 const button=useRef(null)
 // Preview each activity once when it comes into view. Any deliberate
 // interaction takes precedence, and all idle previews stop in a dialog.
 useEffect(()=>{
   const el=button.current
   const app=el.closest('.app')
   if(previewIndex===undefined||app.matches('.quiet')||!window.IntersectionObserver)return
   let intro
   const observer=new IntersectionObserver(([entry])=>{
     clearTimeout(intro)
     if(!entry.isIntersecting)return
     intro=setTimeout(()=>{
       observer.disconnect()
       if(!app.querySelector('dialog,.moving')&&!app.matches('.quiet'))play()
     },500+previewIndex*900)
   },{threshold:.45})
   observer.observe(el)
   function stop(){observer.disconnect();clearTimeout(intro)}
   app.addEventListener('pointerdown',stop,{once:true})
   app.addEventListener('keydown',stop,{once:true})
   el.addEventListener('pointerenter',stop,{once:true})
   return ()=>{
     stop()
     app.removeEventListener('pointerdown',stop)
     app.removeEventListener('keydown',stop)
     el.removeEventListener('pointerenter',stop)
   }
 },[previewIndex])
 useEffect(()=>()=>clearTimeout(timer.current),[])
 function play(){
   if(active)return
   show(true)
   timer.current=setTimeout(()=>show(false),1940)
 }
 return <button ref={button} {...props} className={className+(active?' act':'')}
   onPointerEnter={e=>{if(e.pointerType==='mouse')play()}}
   onFocus={e=>{if(e.target.matches(':focus-visible')) play()}}>{children}</button>
}

export function Replay({topic,mood,pick=null,count=0,motion}){
 const [take,replay]=useState(0)
 const isFace=mood!==undefined
 const label=isFace?moods[mood]:topics[topic].title
 const key=[label,pick,count,take].join('-')
 const art=isFace?<Mood key={key} index={mood}/>:<Illustration key={key} index={topic} count={count} pick={pick}/>
 const style='mini'+(isFace?' mood':'')
 if(!motion)return <div className={style}>{art}</div>
 return <button type="button" className={style+' act replay'} aria-label={'Spela igen, '+label} onClick={()=>replay(t=>t+1)}>{art}</button>
}
