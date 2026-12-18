import confetti from 'canvas-confetti'

let context
const playing=new Set()
export function stopChimes(){
  for(const osc of playing)osc.stop()
  playing.clear()
}
export function audioContext(){
  const Audio=window.AudioContext||window.webkitAudioContext
  if(!context||context.state==='closed')context=new Audio()
  return context
}
export function chime(notes) {
  try {
    audioContext()
    if (context.state==='suspended') context.resume()
    notes.forEach((f,i)=>{
      const osc=context.createOscillator(), gain=context.createGain()
      const start=context.currentTime+.095*i
      osc.frequency.value=f
      gain.gain.setValueAtTime(0,start)
      gain.gain.linearRampToValueAtTime(.055,start+.02)
      gain.gain.exponentialRampToValueAtTime(.0001,start+.56)
      osc.connect(gain).connect(context.destination)
      playing.add(osc)
      osc.onended=()=>playing.delete(osc)
      osc.start(start)
      osc.stop(start+.58)
    })
  }catch{ /* Sound is optional on devices without the Web Audio API. */ }
}
const colors=['#ffc63d','#fd8d9f','#92b5ff','#a093ff','#72dfb7','#ffe785']
export function celebrate(canvas){
 const fire=confetti.create(canvas,{resize:true})
 for(const left of [true,false]){
   fire({colors,origin:{x:left?.03:.97,y:.7},angle:left?59:121,particleCount:50,spread:75,
     startVelocity:34,ticks:144,gravity:.86,shapes:['square','circle']})
 }
 return ()=>fire.reset()
}
