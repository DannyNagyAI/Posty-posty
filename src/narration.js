import {requests} from './requests.js'
import {guides} from './guide.js'
import {company,helloClips,gameClips} from './companion.js'
import {stories,energy,emotions,feelings,cards,topics} from './content.js'

export const prompts=[
  ['Jag undrar …','Välj en kort berättelse om kroppen.'],
  ['Hur känns ditt batteri?', 'Välj hur mycket ork du har just nu.'],
  [cards[2].title,cards[2].hint],
  ['Vad känner du?', 'Vi kan hitta ord att säga till någon.'],
  [cards[4].title,cards[4].hint]
]
export const experiences={
  play:['Lek med Posty','Tryck på en bild eller på mig!'],
  rainy:['En regnig dag','”Idag känner jag mig lite ensam. Vill du sitta här med mig?”'],
  together:['En stund tillsammans','”Vad skönt att sitta här med dig. Vi kan lyssna på regnet en stund.”'],
  rest:['Posty är trött','”Jag vill leka mer, men kroppen vill vila. Vad skulle kännas skönt?”'],
  resting:['En lugn stund','Du får också vila så länge du vill. Det är okej att ta en paus mitt i leken.'],
}
export const options=[stories,energy,cards[2].options,emotions,cards[4].options]
export function currentLine({page,mode,mood,comforted,rest,welcome}){
  if(page==='home')return 'pick'
  if(page==='explore'||page==='stars')return page
  if(mode==='mood')return 'mood'+mood
  if(mode==='story')return comforted?'together':'rainy'
  if(mode==='rest'&&rest)return 'resting'
  return mode||(welcome?'welcome':'home')
}
export function activityLines(topic,pick,chosen){
  if(pick===null)return ['ask'+topic,...options[topic].map((_,i)=>'option'+topic+'_'+i)]
  if(cards[topic])return ['start'+topic,...chosen.map(n=>'note'+topic+'_'+n),'end'+topic]
  return ['read'+topic+'_'+pick]
}
function say(...parts){
 return parts.map(part=>part.replaceAll('”','').replace(/ …$/,'').replace(/([^.!?])$/,'$1.')).join(' ')
}
// The selected, prerecorded greeting stays out of both generation queues.
export const greeting='Hej, jag är Posty! Vi tar en sak i taget, i din takt.'
// A closed list of author-written lines. The audio generator never reads app state.
export const lines={
 ...requests,
 ...helloClips,...gameClips,...guides,company,
 peekHide:'Var är jag?',
 peekShow:'Tittut!',
 cuddle:'Här får du en mjuk kram. Vi kan stanna här så länge du vill.',
 home:'Hur mår du idag?',
 welcome:'Vad kul att ses igen! Hur mår du idag?',
 rainy:say(experiences.rainy[1]),
 together:say(experiences.together[1]),
 rest:say(experiences.rest[1]),
 resting:say(experiences.resting[1]),
 play:experiences.play[1],
 world:'Välj kläder till mig, en plats där vi kan vara eller en liten vän.',
 explore:'Vad vill du veta mer om?',
 stars:'Här samlas dina stjärnor. Du kan alltid fortsätta i din egen takt.',
 thanks:'Tack för att du berättade.',
 prize:'En stjärna till dig!',
 again:'Fint att ses igen! Du får komma tillbaka när du vill.',
}
feelings.forEach(([title,desc],i)=>{lines['mood'+i]=say(title,desc)})
options.forEach((list,i)=>{
  lines['ask'+i]=say(...prompts[i])
  list.forEach(([label],j)=>{lines['option'+i+'_'+j]=say(label)})
  if(cards[i]){
    lines['start'+i]=cards[i].lead
    list.forEach(([,sentence],j)=>{lines['note'+i+'_'+j]=sentence})
    lines['end'+i]=cards[i].end
  }else{
    list.forEach(([label,body,more],j)=>{
      lines['read'+i+'_'+j]=i===3?say(label,body,'Du kan säga',more):i===1?say(body,more):say(label,body,more)
    })
  }
})
