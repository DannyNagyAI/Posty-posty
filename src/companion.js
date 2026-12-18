// Only playful gestures can become a memory. Never store a mood, request or health answer.
export const games={
  Dansa:['Dansa igen','Vi dansade sist. Ska vi dansa igen?'],
  Hoppa:['Hoppa igen','Sist hoppade vi. Ska vi ta ett skutt till?'],
  Fnissa:['Kittla igen','Du fick mig att fnissa sist. Mer kittel?'],
  Vifta:['Mer öronbus','Kommer du ihåg mitt öronbus? En gång till?'],
  Vinka:['Vinka igen','Vi vinkade till varandra sist. Ska vi vinka igen?'],
  Tittut:['Tittut igen','Sist lekte vi tittut. Ska vi leka igen?']
}
export const welcomeLines=['Åh, där är du ju!', 'Hej igen, kompis!', 'Vad kul att ses!']
import {homeGuide} from './guide.js'
export const company='Vi kan sitta här tillsammans. Du behöver inte göra någonting.'
export const helloClips=Object.fromEntries(welcomeLines.map((text,i)=>['hello'+i,text]))
export const gameClips=Object.fromEntries(Object.entries(games).map(([id,[,text]])=>['again'+id,text]))
export function meeting(round,game){
  const i=Number.isInteger(round)&&round>=0?round%welcomeLines.length:0
  const last=Object.hasOwn(games,game)?game:null
  return {
    title:welcomeLines[i],
    audio:['hello'+i,...homeGuide],
    last
  }
}
