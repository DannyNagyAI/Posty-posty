import {readFileSync as read} from 'node:fs'
import {greeting,lines} from '../src/narration.js'

// Every screen loads the same pack. Neither URLs nor server logs reveal the
// selected feeling or which sentences were put together for a visit.
export function recordings(encode=bytes=>bytes,name=process.env.POSTY_VOICE||'posty') {
  // posty is the finished ElevenLabs recording. Keep draft API exports opt-in.
  if(!['posty','sv','elevenlabs'].includes(name))throw new Error('Okänt röstpaket')
  const dir=new URL('./'+name+'/',import.meta.url)
  const saved=JSON.parse(read(new URL('lines.json',dir),'utf8'))
  const tracks=name==='elevenlabs'?{}:JSON.parse(read(new URL('mouth.json',dir),'utf8'))
  const pack=Object.fromEntries(Object.entries(lines).map(([id,line])=>{
    if(saved[id]!==line)throw new Error('Uppdatera ljudklippet '+id+' i '+name)
    if(name!=='elevenlabs'&&!tracks[id])throw new Error('Munrörelser saknas för '+id+' i '+name)
    const audio=read(new URL(id+'.mp3',dir))
    return [id,encode(audio,id).toString('base64')]
  }))
  const intro=JSON.parse(read(new URL('./posty/intro.json',import.meta.url),'utf8'))
  if(intro.text!==greeting)throw Error('Uppdatera Postys hälsning')
  pack.intro=encode(read(new URL('./posty/intro.mp3',import.meta.url)),'intro').toString('base64')
  pack.mouth=tracks
  pack.mouth.intro=intro.mouth
  return pack
}
export function audioPack(){
  const id='virtual:posty-voice'
  return {
    name:'posty-voice',
    resolveId(input){ if(input===id)return '\0'+id },
    load(input){if(input==='\0'+id)return 'export default '+JSON.stringify(recordings())}
  }
}
