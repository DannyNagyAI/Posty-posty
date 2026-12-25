import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync,mkdtempSync,existsSync,rmSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {generate} from './elevenlabs.mjs'
import {lines,activityLines,options,currentLine} from '../src/narration.js'
import {cards} from '../src/content.js'
import {needs} from '../src/requests.js'
import {homeGuide,dayGuide,exploreGuide,starsGuide,gamesGuide,playChoices} from '../src/guide.js'
import {games,meeting,welcomeLines} from '../src/companion.js'
import {recordings} from './pack.mjs'

test('Posty växlar hälsning och erbjuder bara lekar som har egna ljudklipp',()=>{
  const pack=recordings()
  for(const [i,title] of welcomeLines.entries()){
    assert.equal(meeting(i+welcomeLines.length,null).title,title)
    for(const id of [null,...Object.keys(games)]){
      const {last,audio}=meeting(i,id)
      assert.equal(last,id)
      assert.deepEqual(audio,['hello'+i,...homeGuide])
      assert.equal(lines[audio[0]],title)
      if(id)assert.equal(lines['again'+id],games[id][1])
      for(const key of audio)assert.ok(pack[key]?.length>1024,key)
    }
  }
})

test('Lyssna följer bildvalen och läser inget privat kort på startsidan',()=>{
  const pack=recordings()
  const menus=[homeGuide,dayGuide(false),dayGuide(true),exploreGuide,starsGuide]
  for(const [i,[id]] of playChoices.entries()){
    const last=Object.hasOwn(games,id)?id:null
    const list=gamesGuide(i>=4,last)
    assert.ok(list.includes('do'+id))
    assert.equal(list.at(-1),i>=4?'firstGames':'moreGames')
    if(last)assert.equal(list[0],'again'+id)
    menus.push(list)
  }
  for(const key of menus.flat()){
    assert.ok(pack[key]?.length>1024,key)
    assert.doesNotMatch(key,/^(request|note|read|mood)/)
  }
  assert.deepEqual(homeGuide.map(id=>lines[id]).slice(-3),needs.map(([name])=>name+'.'))
})

test('Avstängt minne, känslor, vila och hjälpkort ger inga lekförslag',()=>{
  const neutral=meeting(0,null)
  for(const id of [false,'Ledsen','request1','mood0','sit','Kram','Krama','Klappa','Gäspa','Hälsa','Vakna','constructor','__proto__']){
    assert.deepEqual(meeting(-1,id),neutral)
  }
})

test('Alla repliker i standardbygget kommer från den valda Posty-rösten',()=>{
  const posty=recordings(undefined,'posty')
  if(!process.env.POSTY_VOICE)assert.deepEqual(recordings(),posty)
  for(const id of Object.keys(lines)){
    const mp3=Buffer.from(posty[id],'base64')
    assert.ok(mp3.equals(readFileSync(new URL('./posty/'+id+'.mp3',import.meta.url))),id)
    assert.ok(!mp3.equals(readFileSync(new URL('./sv/'+id+'.mp3',import.meta.url))),id)
  }
  assert.equal(posty.doTittut,posty.peekShow)
  assert.equal(posty.need0,posty.option2_0)
  assert.equal(posty.need1,posty.option2_2)
})

for(const name of ['posty','sv'])test('Munrörelserna täcker alla ljudklipp i '+name,()=>{
  const pack=recordings(undefined,name)
  assert.deepEqual(Object.keys(pack.mouth).sort(),[...Object.keys(lines),'intro'].sort())
  assert.deepEqual(Buffer.from(pack.intro,'base64'),readFileSync(new URL('./posty/intro.mp3',import.meta.url)))
  for(const [id,track] of Object.entries(pack.mouth)){
    assert.match(track,/^[.MAIOUFSLE]+$/,id)
    assert.ok(new Set(track).size>=4,id)
    // Both releases use constant 48 kb/s. Allow for the MP3 header and padding.
    const seconds=Buffer.byteLength(pack[id],'base64')/6000
    assert.ok(Math.abs(track.length/40-seconds)<.15,id)
  }
  for(const [i,[,title,action]] of needs.entries()){
    assert.equal(lines['request'+i],title+' '+action)
  }
})

test('Alla val har ljud och meningarna följer barnets ordning',()=>{
  const audio=recordings()
  const check=id=>assert.ok(audio[id]?.length>1024,id)
  for(const mode of [null,'story','world','rest','play','mood']){
    for(const flag of [false,true])for(let mood=0;mood<5;mood++){
      check(currentLine({mode,mood,comforted:flag,rest:flag,welcome:flag}))
    }
  }
  options.forEach((items,i)=>{
    activityLines(i,null,[]).forEach(check)
    for(const j of items.keys())activityLines(i,j,[j]).forEach(check)
  })
  for(const i of [2,4]){
    const card=cards[i]
    const sequence=activityLines(i,0,[4,0,3]).map(id=>lines[id])
    assert.deepEqual(sequence,[card.lead,card.options[4][1],card.options[0][1],card.options[3][1],card.end])
  }
})

test('Vald Posty-röst används som standard för nya repliker utan att skapa hälsningen igen',async t=>{
  const dir=mkdtempSync(join(tmpdir(),'posty-voice-'))
  t.after(()=>rmSync(dir,{recursive:true,force:true}))
  const selected=JSON.parse(readFileSync(new URL('./posty/intro.json',import.meta.url)))
  const count=await generate({dir,key:'test-only-key',mode:'--sample',request:async(url,params)=>{
    assert.equal(new URL(url).pathname,'/v1/text-to-speech/'+selected.voiceId)
    assert.equal(JSON.parse(params.body).text,lines.home)
    return new Response(readFileSync(new URL('./sv/home.mp3',import.meta.url)),{headers:{'Content-Type':'audio/mpeg'}})
  }})
  assert.equal(count,1)
  assert.equal(existsSync(join(dir,'intro.mp3')),false)
})

test('ElevenLabs får endast manus, sparar inga nycklar och återanvänder klipp',async t=>{
  const dir=mkdtempSync(join(tmpdir(),'posty-audio-'))
  t.after(()=>rmSync(dir,{recursive:true,force:true}))
  const sent=[]
  const mp3=readFileSync(new URL('./sv/home.mp3',import.meta.url))
  const settings={mode:'--sample',dir,key:'test-only-key',voice:'test_voice',request:async(url,params)=>{
    assert.equal(url,'https://api.elevenlabs.io/v1/text-to-speech/test_voice?output_format=mp3_24000_48')
    assert.equal(params.headers['xi-api-key'],'test-only-key')
    const body=JSON.parse(params.body)
    assert.equal(body.language_code,'sv')
    sent.push(body.text)
    return new Response(mp3,{headers:{'Content-Type':'audio/mpeg'}})
  }}
  await assert.rejects(generate({...settings,key:null}),/ELEVENLABS_API_KEY/)
  await assert.rejects(generate({...settings,request:async()=>new Response(null,{status:429})}),/429/)
  assert.equal(existsSync(join(dir,'home.mp3')),false)
  assert.equal(await generate(settings),1)
  assert.deepEqual(sent,[lines.home])
  settings.mode='--generate'
  assert.equal(await generate(settings),Object.keys(lines).length-1)
  assert.equal(await generate(settings),0)
  assert.deepEqual(sent,[lines.home, ...Object.entries(lines).filter(([id])=>id!=='home').map(([,text])=>text)])
  for(const name of ['voice.json','lines.json'])assert(!readFileSync(join(dir,name),'utf8').includes(settings.key))
})
