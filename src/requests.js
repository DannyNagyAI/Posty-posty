export const needs=[
 ['En paus','Jag behöver en paus.','Kan du hjälpa mig att hitta en lugn plats där jag kan vila?'],
 ['Mer tid','Jag behöver mer tid.','Kan vi bestämma vad jag kan göra senare?'],
 ['Sitt med mig','Jag vill ha sällskap.','Kan du sitta här med mig en stund?']
]
export const requests=Object.fromEntries(needs.map(([,title,action],i)=>['request'+i,title+' '+action]))
requests.pick='Vad behöver du?'
