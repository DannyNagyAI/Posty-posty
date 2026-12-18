import React,{useEffect,useRef} from "react"
import {Rive,RuntimeLoader} from '@rive-app/canvas'
import wasm from '@rive-app/canvas/rive.wasm?url'
RuntimeLoader.setWasmUrl(wasm)
RuntimeLoader.setWasmFallbackUrl(null)

export default function Player({player,ready}) {
 const canvas=useRef(null)
 useEffect(()=>{
   let active=true
   const resize=()=>rive.resizeDrawingSurfaceToCanvas(Math.min(2.5, Math.max(1.7,window.devicePixelRatio)))
   const observer=new ResizeObserver(resize)
   const rive=new Rive({
      canvas:canvas.current,src:'/posty.riv',stateMachine:'Posty',autoplay:true,
      onLoad(){
        if (!active) return
        resize()
        observer.observe(canvas.current)
        player.current={playGesture(name){
          rive.stateMachineInputs('Posty')?.find(i=>i.name===name)?.fire()
        }}
        requestAnimationFrame(()=>{if(active) ready(true)})
      },
      onLoadError(){if(active)ready(false)}
   })
   return ()=>{
     active=false
     observer.disconnect()
     rive.cleanup()
     player.current=null
   }
 },[])
 return <canvas aria-hidden="true" ref={canvas}/>
}
