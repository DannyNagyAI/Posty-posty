import { audioPack } from './voice/pack.mjs'
import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'
export default defineConfig({
 server:{allowedHosts:process.env.CODEX_PREVIEW_HOST?[process.env.CODEX_PREVIEW_HOST]:[]},
 plugins:[audioPack(),VitePWA({
  registerType:'autoUpdate',
  workbox:{globPatterns:['**/*.{html,css,js,woff2,wasm,png,riv}'],maximumFileSizeToCacheInBytes:4500000},
  manifest:{
    name:'Posty – Din hälsokompis',short_name:'Posty',lang:'sv',start_url:'/',display:'standalone',
    background_color:'#fffdf7',theme_color:'#c5eaff',
    icons:[192,512].map(size=>({src:'/icon-'+size+'.png',type:'image/png',sizes:size+'x'+size}))
  }
 })]
})
