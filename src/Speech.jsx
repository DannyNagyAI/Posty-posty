import React,{createContext,useCallback,useContext,useEffect,useRef,useState} from 'react'

const Speech=createContext(null)
export const useSpeech=()=>useContext(Speech)

export function feeling(id){
 if(id.startsWith('hello')||id.startsWith('again')||id==='peekShow')return 'happy'
 if(id==='company'||id==='cuddle')return 'relaxed'
 if(['intro','mood3','mood4','prize','again','read3_3','read1_4','play','welcome','home','stars'].includes(id))return 'happy'
 if(['mood0','mood1','rainy','together','read3_0','read3_1','read3_2','thanks','request1','request2','start2','start4'].includes(id))return 'kind'
 if(['rest','resting','read1_0','read1_1','read0_1','request0'].includes(id))return 'relaxed'
 return 'curious'
}

// Only the currently visible reader owns the mouth. A late decoder callback or a
// page change must never trigger the end of a different line.
export function SpeechStage({children}){
 const [act,set]=useState(null)
 const ending=useRef(null)
 const current=useRef(null)
 const begin=useCallback((owner,id,sample)=>{
   clearTimeout(ending.current)
   current.current=owner
   set({owner,id,sample,feeling:feeling(id),phase:'talk',start:performance.now()})
 },[])
 const end=useCallback((owner,natural=false)=>{
   if(current.current!==owner)return
   clearTimeout(ending.current)
   const clear=()=>{current.current=null;set(null)}
   if(!natural){clear();return}
   set(prev=>prev&&{...prev,sample:null,phase:'react',start:performance.now()})
   ending.current=setTimeout(clear,2300)
 },[])
 useEffect(()=>()=>clearTimeout(ending.current),[])
 return <Speech.Provider value={{act,begin,end}}>{children}</Speech.Provider>
}
