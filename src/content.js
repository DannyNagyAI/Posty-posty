export const topics=[
 {title:'Min kropp',subtitle:'Varför känns kroppen annorlunda?',color:'pink'},
 {title:'Min energi',subtitle:'Hur mycket orkar jag just nu?',color:'mint'},
 {title:'Min skoldag',subtitle:'Berätta för en lärare vad du behöver.',color:'peach'},
 {title:'Mina känslor',subtitle:'Sätt ord på det som känns.',color:'violet'},
 {title:'Mitt vårdbesök',subtitle:'Förbered frågor till vården.',color:'aqua'}
]

export const feelings=[
 ['Jag är här med dig','Ibland känns det ledsamt. Du får känna så. Finns det någon trygg vuxen du vill sitta med en stund?',3],
 ['En sån där dag','Det kan kännas både bra och jobbigt på samma gång. Vill du känna efter hur mycket ork du har?',1],
 ['Okej är också okej','Du behöver inte känna något särskilt. Om du vill kan vi kolla hur mycket energi du har just nu.',1],
 ['Vad fint!','Vad har känts bra idag? Tänk på en liten stund som du vill komma ihåg.',3],
 ['Åh, vad härligt!','Tänk på något som gjorde dig glad. Finns det någon du vill berätta det för?',3]
]
export const stories=[
 ['Varför är jag så trött?', 'Posty ritade en bild och blev alldeles trött. Men hur kunde det bli så? Posty hade ju suttit still!', 'Hjärnan använder också energi. Att tänka, lyssna och rita kan ta mycket ork. Efter covid kan orken vara mindre än förut. Berätta för en vuxen hur det är för dig.'],
 ['Varför behöver jag vila?', 'Posty lekte en stund och mådde bra. Nästa dag kändes till och med frukosten jobbig.', 'Ibland märks det först senare att något tog mycket energi. Du får pausa innan du är helt slut. Be en vuxen hjälpa dig att hitta en lagom takt.'],
 ['Vad är postcovid?', 'När Posty blev frisk från covid var det fortfarande svårt att tänka klart. Det kändes som om det fanns ett moln i huvudet.', 'När besvär finns kvar länge eller dyker upp efter covid kan det vara postcovid. En del blir trötta och andra får svårt att koncentrera sig. Vården kan hjälpa dig att förstå hur just du mår.']
]
export const energy=[
 ['Nästan tomt','Du får vila.','Kan du hitta en lugn plats? Du kan be en vuxen om hjälp och säga ”Jag behöver en paus nu.”'],
 ['Lite kvar','Vad kan vänta?','Välj något du kan göra lättare eller skjuta upp. Kanske kan någon hjälpa dig att göra det senare.'],
 ['Halvfullt','En sak i taget','Tänk på en sak du vill göra. Går det att göra en liten bit nu och spara resten till senare?'],
 ['Ganska fullt','Spara lite ork','Finns det något roligt som känns lagom just nu? Fundera på när det skulle vara skönt att pausa.'],
 ['Fullt','Fint att ha energi!','Du behöver inte använda all ork på en gång. Vad vill du spara lite energi till?']
]
export const emotions=[
 ['Jag saknar mina kompisar','Det gör ont att sakna någon. En liten hälsning kan vara ett sätt att känna sig närmare.','Jag saknar dig. Kan vi skicka bilder till varandra eller prata en liten stund?'],
 ['Jag är arg','När kroppen inte orkar det du vill kan det kännas orättvist. Det är okej att bli arg.','Jag är arg för att jag inte kan göra som jag brukar. Kan du lyssna en stund?'],
 ['Jag är orolig','Oro kan kännas som en knut i magen. Du ska inte behöva bära den själv.','Jag är orolig. Kan du vara med mig medan jag berättar?'],
 ['Jag är glad','Glädje kan pirra i hela kroppen. Vill du dela den med någon?','Jag vill berätta om något som gjorde mig glad idag!']
]
export const cards={
 2:{
   title:'Vad behöver du i skolan?', hint:'Välj det du vill säga till din lärare.',
   options:[
     ['En paus','Jag behöver kunna ta en paus när jag blir trött.'],
     ['En lugn plats','Jag behöver en lugn plats där jag kan vila.'],
     ['Mer tid','Jag behöver mer tid för att hinna klart med uppgifter.'],
     ['Hjälp att komma igång','Det hjälper om jag får en instruktion i taget.'],
     ['Vara med kompisar','Jag vill hitta ett sätt att träffa kompisar som jag orkar med.']
   ],
   lead:'Hej! Så här kan du hjälpa mig i skolan.', end:'Kan vi göra en plan tillsammans?', recipient:'din lärare'
 },
 4:{
   title:'Vad vill du prata om?',hint:'Välj dina frågor till vården.',
   options:[
     ['Min trötthet','Varför blir jag så trött och vad kan hjälpa?'],
     ['När jag har ont','Hur kan jag få hjälp när jag har ont?'],
     ['Svårt att tänka klart','Vad kan hjälpa när jag har svårt att tänka klart?'],
     ['Trött efteråt','Ibland mår jag sämre efteråt. Hur kan jag få hjälp med det?'],
     ['Vad som händer idag','Kan du förklara vad vi ska göra innan vi börjar?']
   ],
   lead:'Hej! Det här vill jag fråga om idag.', end:'Kan vi ta en fråga i taget?', recipient:'den du träffar i vården'
 }
}
