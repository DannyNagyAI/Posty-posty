import React,{useLayoutEffect,useRef,useState} from 'react'
import {Volume2,Square} from 'lucide-react'
import {getClips} from './clips'
import {greeting,lines} from './narration'
import {audioContext,stopChimes} from './effects'
import {useSpeech} from './Speech'
import './reader.css'

async function listen(ids,signal,ready,point){
 const ctx=audioContext()
 if(ctx.state!=='running')await ctx.resume()
 const pack=await getClips()
 if(signal.aborted)return
 const clips=await Promise.all(ids.map(async id=>{
   const bytes=Uint8Array.from(atob(pack[id]),c=>c.charCodeAt(0))
   const buffer=await ctx.decodeAudioData(bytes.buffer)
   return {buffer,track:pack.mouth?.[id]}
 }))
 if(signal.aborted)return
 const sources=clips.map(clip=>{
   const source=ctx.createBufferSource()
   source.buffer=clip.buffer
   source.connect(ctx.destination)
   return source
 })
 let frame
 try{
   await new Promise(resolve=>{
     sources.at(-1).onended=resolve
     signal.addEventListener('abort',()=>{
       for(const source of sources)source.stop()
       resolve()
     },{once:true})
     let when=ctx.currentTime+.04
     sources.forEach((source,i)=>{
       clips[i].start=when
       source.start(when)
       when+=source.buffer.duration+.16
     })
     // Sample the output clock, including Bluetooth / system playback latency.
     // Each prerecorded clip carries its own alignment and its own start time.
     const clock=()=>{
       const output=ctx.getOutputTimestamp?.().contextTime
       return (output>0?output:ctx.currentTime)+.035
     }
     // Guide the eye from picture to picture using the same clock as the lips.
     if(ids.length>1){
       let current=-1
       const follow=()=>{
         if(signal.aborted)return
         const now=clock()
         while(current+1<clips.length&&now>=clips[current+1].start)point(ids[++current])
         if(current+1<clips.length)frame=requestAnimationFrame(follow)
       }
       follow()
     }
     ready(()=>{
       const now=clock()
       for(const {start,buffer,track} of clips){
         const t=now-start
         if(t<0||t>=buffer.duration)continue
         const wave=buffer.getChannelData(0)
         const at=Math.floor(buffer.sampleRate*t)
         const size=Math.round(buffer.sampleRate*.014)
         let energy=0
         for(let j=Math.max(0,at-size);j<Math.min(at+size,wave.length);j+=4)energy+=wave[j]*wave[j]
         const level=Math.min(1,Math.sqrt(energy*2/size)*8)
         const shape=track?.[Math.floor(t*40)]??(level>.62?'A':'E')
         return {shape:level<.024?'.':shape,level}
       }
       return {shape:'.',level:0}
     })
   })
 }finally{cancelAnimationFrame(frame);for(const source of sources)source.disconnect()}
}

// With no compatible decoder, prefer privacy and require a local Swedish voice.
// OS speech has no alignment data. Word boundaries drive a simple approximation.
function deviceVoice(ids,signal,ready,point){
 const speech=window.speechSynthesis
 const voice=speech?.getVoices().find(v=>v.localService&&/^sv(-|_|$)/i.test(v.lang))
 if(!voice)throw Error('Röst saknas')
 const parts=ids.map(id=>id==='intro'?greeting:lines[id])
 const line=new SpeechSynthesisUtterance(parts.join(' '))
 line.voice=voice
 line.lang=voice.lang
 line.rate=.91
 return new Promise((resolve,reject)=>{
   let last=0
   line.onboundary=e=>{
     last=performance.now()
     let start=0
     for(const [i,text] of parts.entries()){
       start+=text.length+1
       if(e.charIndex<start){point(ids[i]);break}
     }
   }
   line.onstart=()=>{
     if(signal.aborted)return
     last=performance.now()
     ready(()=>{
       const t=performance.now()-last
       return {shape:t%320<75?'O':t%320>270?'M':'E',level:.5+.25*Math.sin(t*.026)}
     })
   }
   line.onend=resolve
   line.onerror=reject
   signal.addEventListener('abort',()=>{speech.cancel();resolve()},{once:true})
   speech.speak(line)
 })
}

export default function Reader({ids,label='Lyssna',auto=false,introRef,stopRef,onStop}){
 const [active,setActive]=useState(false)
 const [error,setError]=useState(false)
 const session=useRef(null)
 const owner=useRef({})
 const control=useRef(null)
 const marked=useRef(null)
 function point(id){
   marked.current?.removeAttribute('data-speaking')
   const group=control.current?.closest('dialog,.app')
   const item=id&&group?.querySelector('[data-cue~="'+id+'"]')
   marked.current=item||null
   if(!item)return
   item.setAttribute('data-speaking','true')
   if(group.tagName==='DIALOG'){
     const top=group.getBoundingClientRect().top
     const bottom=group.getBoundingClientRect().bottom
     const rect=item.getBoundingClientRect()
     if(rect.bottom>bottom-14)group.scrollTop+=rect.bottom-bottom+16
     if(rect.top<top+12)group.scrollTop-=top-rect.top+16
   }else if(group.getRootNode()===document){
     // Keep the picture clear of the mobile menu on short screens.
     const nav=group.querySelector('nav')
     const bottom=nav&&getComputedStyle(nav).position==='fixed'?nav.getBoundingClientRect().top:innerHeight
     const delta=item.getBoundingClientRect().bottom+13-bottom
     if(delta>0)window.scrollBy(0,delta)
   }
 }
 const {begin,end}=useSpeech()
 const key=ids.join(' ')
 function stop(){
   point(null)
   session.current?.abort()
   session.current=null
   end(owner.current)
   setActive(false)
 }
 useLayoutEffect(()=>{
   setError(false)
   const hide=()=>{if(document.hidden)stop()}
   window.addEventListener('pagehide',stop)
   document.addEventListener('visibilitychange',hide)
   // Both controls share a single narration session, including while decoding.
   if(stopRef)stopRef.current=stop
   if(introRef)introRef.current=()=>toggle(['intro'])
   if(auto&&!document.hidden)toggle()
   return ()=>{
     if(stopRef)stopRef.current=null
     if(introRef)introRef.current=null
     stop()
     window.removeEventListener('pagehide',stop)
     document.removeEventListener('visibilitychange',hide)
   }
 },[key,auto,introRef,stopRef])
 async function toggle(playlist=ids){
   if(session.current){onStop?.();return stop()}
   const task=new AbortController()
   session.current=task
   const start=read=>{if(!task.signal.aborted)begin(owner.current,playlist[0],read)}
   setError(false)
   setActive(true)
   end(owner.current)
   stopChimes()
   let success=false
   try{
     const highlight=id=>{if(!task.signal.aborted)point(id)}
     await listen(playlist,task.signal,start,highlight).catch(()=>{
       if(!task.signal.aborted)return deviceVoice(playlist,task.signal,start,highlight)
     })
     success=true
   }catch{
     if(!task.signal.aborted)setError(true)
   }finally{
     if(session.current===task){
       point(null)
       session.current=null
       end(owner.current,success&&playlist[0]!=='peekHide')
       setActive(false)
     }
   }
 }
 return <div className="reader" ref={control}>
   <button type="button" className={'read-aloud'+(active?' speaking':'')} aria-label={active?'Stoppa':label} onClick={()=>toggle()}>
    {active?<Square size={15} fill="currentColor" aria-hidden="true"/>:<Volume2 size={22} fill="currentColor" aria-hidden="true"/>}
    <span>{active?'Stoppa':label}</span>
   </button>
   {error&&<span className="sound-error" role="status">Ljudet kunde inte spelas här. Prova i en annan webbläsare.</span>}
 </div>
}
