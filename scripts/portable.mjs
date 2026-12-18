import {readFileSync as read, writeFileSync as write} from 'node:fs'
import {build} from 'vite'
import {audioPack} from '../voice/pack.mjs'

const asset=file=>"Uint8Array.from(atob('"+read(file).toString('base64')+"'),c=>c.charCodeAt(0)).buffer"
const app=await build({
  configFile:false,logLevel:'error',plugins:[audioPack(),{
    name:'offline-rive',enforce:'pre',
    transform(code,id){
      if(id.endsWith('/src/Player.jsx'))return code
        .replace("import wasm from '@rive-app/canvas/rive.wasm?url'","const wasm="+asset('node_modules/@rive-app/canvas/rive.wasm'))
        .replace('setWasmUrl(wasm)','setWasmBinary(wasm)')
        .replace("src:'/posty.riv'","buffer:"+asset('public/posty.riv'))
      if(id.endsWith('/src/Posty.jsx'))return code.replace('src="/posty.png"','src="data:image/png;base64,'+read('public/posty.png').toString('base64')+'"')
    }
  }],
  build:{write:false,assetsInlineLimit:1000000,cssCodeSplit:false,rolldownOptions:{
    input:'src/main.jsx',output:{format:'iife',codeSplitting:false}
  },modulePreload:false}
})
const files=app.output
const css=files.find(f=>f.fileName.endsWith('.css')).source
const js=files.find(f=>f.fileName.endsWith('.js')).code
if(files.length!==2)throw Error('Fristående fil saknar resurser.')
const page=read('index.html','utf8').replace(/<link rel="apple-touch-icon".*?<title>/,'<title>')
  .replace('</head>',()=>'<style>'+css+'</style></head>')
  .replace(/<script.*?<\/script>/,()=>'<script>'+js.replace(/<\/script/gi,'<\\/script')+'</script>')
write('Posty.html',page)
console.log('Posty.html',Buffer.byteLength(page),'bytes')
