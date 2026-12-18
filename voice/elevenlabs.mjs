// Optional authoring tool only. Never imported by the browser or a request handler.
import {mkdirSync,readFileSync,writeFileSync,existsSync,renameSync} from 'node:fs'
import {join} from 'node:path'
import {fileURLToPath,pathToFileURL} from 'node:url'
import {lines} from '../src/narration.js'
import posty from './posty/intro.json' with {type:'json'}

export async function generate({mode,dir,key,voice=posty.voiceId,request=fetch}){
  if(!['--sample','--generate'].includes(mode))throw Error('Använd --sample eller --generate.')
  if(!key||!voice||! /^[A-Za-z0-9_-]+$/.test(voice)){
    throw Error('Ange ELEVENLABS_API_KEY som skyddad miljövariabel och kontrollera röstens id.')
  }
  const settings={model_id:'eleven_flash_v2_5',language_code:'sv',
    voice_settings:{stability:.58,similarity_boost:.77,speed:.92}}
  const signature=JSON.stringify({voice,...settings})
  const meta=join(dir,'voice.json')
  const manifest=join(dir,'lines.json')
  mkdirSync(dir,{recursive:true})
  const same=existsSync(meta)&&readFileSync(meta,'utf8')===signature
  const completed=same&&existsSync(manifest)?JSON.parse(readFileSync(manifest,'utf8')):{}
  const targets=mode==='--sample'?['home']:Object.keys(lines)
  let count=0
  for(const name of targets){
    const text=lines[name]
    const path=join(dir,name+'.mp3')
    if(completed[name]===text&&existsSync(path))continue
    const response=await request('https://api.elevenlabs.io/v1/text-to-speech/'+voice+'?output_format=mp3_24000_48',{
      method:'POST',redirect:'error',signal:AbortSignal.timeout(60000),
      headers:{'xi-api-key':key,'Content-Type':'application/json','Accept':'audio/mpeg'},
      body:JSON.stringify({text,...settings})
    })
    if(!response.ok||!response.headers.get('content-type')?.startsWith('audio/')){
      throw Error('ElevenLabs svarade med status '+response.status+' för '+name+'.')
    }
    const mp3=Buffer.from(await response.arrayBuffer())
    if(mp3.length<600||!(mp3.toString('ascii',0,3)==='ID3'||mp3[0]===255&&(mp3[1]&224)===224)){
      throw Error('Ogiltigt MP3-ljud för '+name+'.')
    }
    writeFileSync(path+'.new',mp3)
    renameSync(path+'.new',path)
    completed[name]=text
    writeFileSync(manifest,JSON.stringify(completed,null,2))
    writeFileSync(meta,signature)
    count++
  }
  return count
}

if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const mode=process.argv[2]
  if(!mode){
    console.log(Object.keys(lines).length+' klipp, '+Object.values(lines).join('').length+' tecken. Inget skickat.')
  }else{
    try{
      const count=await generate({mode,dir:fileURLToPath(new URL('./elevenlabs/',import.meta.url)),
        key:process.env.ELEVENLABS_API_KEY,voice:process.env.ELEVENLABS_VOICE_ID})
      console.log(count+' nya ljudklipp i voice/elevenlabs.')
    }catch(error){console.error(error.message);process.exitCode=1}
  }
}
