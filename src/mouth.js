// Half width, jaw opening, lip curve. The coordinates live in Posty's face rig.
const lips={
 M:[37,0,3], A:[44,51,7], I:[52,17,13], O:[31,48,1], U:[24,36,0],
 F:[40,10,5], S:[44,12,8], L:[42,24,7], E:[40,29,9], '.':[42,0,12]
}
export function faceDriver(root){
 const mouth=root.querySelector('.viseme')
 const [outline,tongue,teeth]=mouth.children
 let width=41,depth=0,curve=10,previous
 return (sample,sad,y)=>{
   if(!sample){
     if(previous||mouth.getAttribute('opacity')!=='0'){
       mouth.setAttribute('opacity','0')
       mouth.removeAttribute('data-shape')
       previous=null
     }
     return
   }
   const {shape,level}=sample
   const target=lips[shape]||lips.E
   const closed=!target[1]
   width+=.72*(target[0]-width)
   depth=closed?0:depth+.8*((.75+.32*level)*target[1]-depth)
   curve+=.68*((1-sad)*target[2]-sad*6-curve)
   const w=Math.round(width), h=Math.round(depth), c=Math.round(curve)
   const stamp=[shape,w,h,c,Math.round(y)].join(':')
   if(stamp===previous)return
   previous=stamp
   mouth.setAttribute('data-shape',shape)
   mouth.setAttribute('opacity','1')
   mouth.setAttribute('transform','translate(12 '+y+') rotate(-6)')
   const top=-h*.31
   const body='M '+(-w)+' 0 C '+[-w,top+c,w,top+c,w,0].join(' ')
   outline.setAttribute('d',h?body+' C '+[w,h+c,-w,h+c,-w,0].join(' ')+'Z':'M '+(-w)+' 2Q0 '+(2*c+2)+' '+w+' 2')
   outline.setAttribute('stroke-width',h?7:12)
   outline.setAttribute('fill',h?'#192d57':'none')
   tongue.setAttribute('opacity',h>18?'1':'0')
   if(h>18){
     tongue.setAttribute('cy',.68*c+h*.5)
     tongue.setAttribute('rx',w*.55)
     tongue.setAttribute('ry',h*.17)
   }
   const front=h&&'FIS'.includes(shape)
   teeth.setAttribute('opacity',front?'1':'0')
   if(front)teeth.setAttribute('d','M '+(-w*.71)+' '+c*.4+' Q0 '+c+' '+w*.71+' '+c*.4)
 }
}
