import {needs} from './requests.js'
import {topics} from './content.js'

export const faces=['Ledsen','Sådär','Okej','Bra','Toppen']
export const playChoices=[
 ['Tittut','Tittut'],['Hoppa','Hoppa'],['Dansa','Dansa'],['Krama','Kram'],
 ['Vinka','Vinka'],['Fnissa','Kittla'],['Vifta','Öronbus'],['Klappa','Klappa']
]
export const choices=['Leka','Vila']
export const question='Vad vill du göra?'
export const helpTitle='Visa en vuxen'
export const guides={
  invite:question, playPick:'Leka med mig.', restPick:'Vila med mig.',
  helpPick:'Du kan också visa ett kort för en vuxen.',
  ...Object.fromEntries(needs.map(([label],i)=>['need'+i,label+'.'])),
  topic5:'Dagens känsla.',tiredPick:'Trötta Posty.',worldPick:'Min värld.',
  ...Object.fromEntries(faces.map((text,i)=>['face'+i,text+'.'])),
  ...Object.fromEntries(topics.map(({title},i)=>['topic'+i,title+'.'])),
  ...Object.fromEntries(playChoices.map(([key,text])=>['do'+key,text+'!'])),
  moreGames:'Fler lekar.', firstGames:'Tillbaka till lekarna.'
}
export const helpGuide=['helpPick',...needs.map((_,i)=>'need'+i)]
export const homeGuide=['invite','playPick','restPick',...helpGuide]
export const dayGuide=welcome=>[welcome?'welcome':'home',...faces.map((_,i)=>'face'+i),'topic1','tiredPick','worldPick']
export const exploreGuide=['explore',...topics.map((_,i)=>'topic'+i)]
export const starsGuide=['stars',...exploreGuide.slice(1),'topic5']
export const gamesGuide=(more,last)=>[
  ...(last?['again'+last]:[]),'play',
  ...playChoices.slice(more?4:0,more?8:4).map(([id])=>'do'+id),more?'firstGames':'moreGames'
]
