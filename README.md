# Posty

Posty är en mobilanpassad webbapp på svenska för barn med postcovid. Den kräver varken konto, betalning eller extern databas. Hälsotexterna är utkast och bör granskas av barnsjukvården före användning med barn.

## Prova tillsammans

Designen utgår från barn i tidig skolålder, ungefär 6–9 år. Det är en målgrupp, ingen verifierad åldersgräns. I `Prova-Posty.pdf` finns tre korta uppgifter att prova tillsammans med en vuxen. Ett barn som ännu inte läser kan behöva hjälp med ljudknappen och meddelanden till skolan eller vården.

## Köra appen

Använd Node.js 24 och npm. Kör `npm ci` och sedan `npm run dev` för utveckling. Kör `npm run build` och sedan `npm run preview` för en lokal förhandsvisning av produktionsversionen. Porten är 3000.

Mappen `dist` innehåller en färdig statisk webbapp. Servera den på rotadressen med HTTPS för installation och offlineläge. Första besöket kräver nätverk. När tjänstearbetaren har sparat filerna fungerar appen offline. På iPhone finns Lägg till på hemskärmen i Safaris delningsmeny. På Android finns motsvarande funktion i webbläsarens meny.

`npm run portable` skapar även `Posty.html` med inbäddade bilder, rörelser, teckensnitt och ljud. Den fungerar direkt utan server i webbläsare som tillåter att du öppnar lokala webbsidor. Om mobilen bara visar en förhandsvisning av filen kan du använda webbappen via HTTPS i stället. Ingen betaltjänst krävs för uppläsning eller lek. Egen domän och drift kan kosta pengar.

Webbläsaren sparar märken, inställningar, den senaste dag du öppnade Min dag samt val av kläder, plats, djurkompis och hur långt plantan vuxit i localStorage när lagring tillåts. Det behövs inget namn eller konto. Känslor och meddelanden finns bara i minnet. Barnet kan själv kopiera en text till enhetens urklipp. Sidan har ingen analyskod.

## När Posty vaknar

När du öppnar appen i vanligt läge gäspar Posty, får syn på dig och vinkar med öronen. Du kan direkt välja **Leka** eller **Vila**. Vila tar dig till en stilla kväll vid sjön. Tryck på Posty eller knappen **En kram** för att växla mellan en kram och filten. Du väljer själv när ni går hem. Det påverkar inte inställningen för Lugnt läge.

Under **Leka → Tittut** gömmer Posty ögonen. Tryck på honom medan han gömmer sig så kikar han fram direkt. Väntar du en stund gör han det själv. Slå på **Läs svar automatiskt** i inställningarna för att höra frågan och svaret i takt med leken. Du kan också trycka på **Lyssna** i leken.

På Hem varierar de tre hälsningarna under Lyssna. En siffra mellan 0 och 2 anger nästa hälsning. När du går hem efter en lek eller öppnar appen på nytt kan Posty föreslå samma lek igen inne i Leka. Knapparna på Hem behåller sina namn och platser. Minnet sparar bara en lek åt gången på enheten. De sex möjliga valen är tittut, dans, hopp, vinkning, kittel och öronbus. Stäng av **Inställningar → Kom ihåg senaste leken** för att radera valet och sluta spara lekar. Inga svar om hälsa eller val av hjälpkort används till förslagen.

## Visa vad du behöver

**Hem** har tre hjälpkort. Välj **En paus**, **Mer tid** eller **Sitt med mig** och visa texten för en vuxen. Ett tryck på **Läs upp** låter Posty prata. **Dölj kort** och Escape stänger kortet. Kortet döljs också när du lämnar fliken.

**Inställningar → Lugnt läge** ger en stilla kvällsbild och samma tre kort. **Bara vila** låter dig vila med Posty så länge du vill. Det finns ingen timer och inget automatiskt ljud. Postys ansikte kan röra sig när du ber honom läsa. Knappen **Vanligt läge** tar dig tillbaka utan att spela upp ett tidigare svar.

## Postys rörelser

I `artwork/posty` finns ett redigerbart Rive CLI-projekt med RML och bildlager. Rive CLI 1.14.1 kan kontrollera det med `rive artwork/posty --verify` och visa det med `rive artwork/posty`. Projektet är lokalt och är inte anslutet till ett Rive-konto.

Postys kropp, öron, tassar och ansiktsdelar har egna lager. Kör `node artwork/draw.mjs` följt av `npm run build` för att återskapa grafik, appikoner, `src/rig.js`, RML och den lokala exporten `public/posty.riv`. Det skriver över manuella ändringar av de genererade filerna. Källorna för former och rörelser är `artwork/draw.mjs` och `artwork/export.mjs`.

Rives tillståndsmaskin Posty har ett viloläge och tretton signaler. Hoppa, Vinka, Dansa, Nicka, Fnissa, Krama, Vifta, Klappa, Gäspa, Hälsa, Trösta, Vakna och Tittut startar var sin rörelse. Rive-spelaren visar firandet i webbappen. Den levande figuren på startsidan spelas upp i SVG med samma bildlager och rörelsedata för att samtidigt kunna följa fingret, byta kläder och visa kombinationer av känslor. Regn, paraply, ögonbryn, sovsaker och de andra interaktiva tilläggen ritas i appen.

## Lek, vila och världen

Tryck på magen eller örat. Dra på huvudet för en klapp, håll kvar för en kram och dubbeltryck för dans. Under **Hem → Leka** och **Fler lekar** finns även knappar för de olika gesterna och berättelsen En regnig dag med Posty. I berättelsen kan barnet sitta med Posty tills han blir glad igen. Det krävs ingen insats. Under **Min dag → Trötta Posty** kan barnet välja filt, kudde eller en lugn plats.

Med tangentbord går det att använda alla knappar med Enter eller mellanslag. När Posty har fokus går det också att trycka K för kram, P för klapp, D för dans, F för fniss eller V för öronbus.

Min värld har tre flikar för kläder, plats och djurkompis. Välj Trädgården och vattna blomman för att se den växa. Välkomsthälsningen spelas upp vid första besöket en ny kalenderdag om det finns en tidigare besöksdag sparad. Ingen förlorar något genom att vara borta.

## Korten och känslorna

Bilderna i `src/Art.jsx` har separata delar som animeras i `src/motion.css`. Komponenten `Replay` spelar om bilden när barnet ändrar sitt val eller trycker direkt på bilden i en övning. Barnets svar styr batterinivån, ansiktet i pratbubblan, antalet saker i väskan och checklistan inför vårdbesöket.

Systemets inställning för minskad rörelse används första gången appen öppnas. Rörelser och ljud kan sedan stängas av var för sig i appen. All information finns kvar när animationerna är avstängda.

## Postys svenska röst

Postys svenska röst skapades med [ElevenLabs](https://elevenlabs.io). Standardbygget använder den valda [rösten Posty](https://elevenlabs.io/app/voice-lab?voiceId=ueWCxb1avcOIfui92BOs) för hälsningen och samtliga 118 repliker. De 115 unika texterna spelades in med Flash v2.5. Tre repliker används på mer än ett ställe. På **Hem** kan du spela den ursprungliga hälsningen genom att trycka på **Hej, jag är Posty!**. Tryck igen eller välj **Stoppa** för att avbryta.

Samtliga färdiga ljudklipp finns i `voice/posty`. En vanlig installation, ett bygge och uppspelning i appen använder inga ElevenLabs-krediter. Varken Vercel eller webbläsaren behöver någon API-nyckel.

Tryck på **Lyssna** i sidhuvudet eller i en övning. Posty läser alternativen ett i taget. En ram visar vilket val rösten beskriver på Hem, i menyn med lekar, under Min dag, i Utforska, i Stjärnor och i övningarnas listor. **Stoppa** avbryter. Uppspelningen avbryts också när du byter text, stänger en övning eller lämnar appen. Under **Inställningar** kan du slå på **Läs svar automatiskt** för svar, berättelser och avslutningar. Det är av från början. Hjälpkort och personliga meddelanden läses alltid upp först efter ett eget tryck. Ljudeffekter styrs separat.

Ljudfilerna hämtas i ett gemensamt paket och fungerar offline när webbappen har sparats på enheten. Meddelanden till skolan och vården spelas upp mening för mening i vald ordning. Varken barnets val eller den sammansatta texten skickas till en taltjänst. Ingen mikrofon används.

### Läppsynk och känslor

`voice/posty/mouth.json` innehåller en uppskattad munform var 25:e millisekund. De svenska språkljuden har fördelats över ordens tidsangivelser från ElevenLabs. För en inspelning med flera repliker användes manuella frasgränser. Den ursprungliga hälsningen har en separat tidslinje i `voice/posty/intro.json`. `src/Reader.jsx` använder ljudets uppspelningsklocka och volym tillsammans med de sparade tidsangivelserna. `src/mouth.js` ritar formen i Postys ansikte och stänger munnen vid pauser. `src/Speech.jsx` väljer ett uttryck för varje svar. När repliken är klar visar Posty glädje, nyfikenhet, omtanke eller lugn en kort stund. Med rörelser avstängda hörs rösten samtidigt som bilden är stilla.

Om ljudformatet inte stöds försöker appen använda en svensk röst som webbläsaren anger är lokal. Läppsynk med reservrösten eller ett tillvalspaket utan egna tidsangivelser blir ungefärlig.

Klippens manus finns i `src/narration.js`, `src/guide.js`, `src/companion.js`, `src/requests.js` och `src/content.js`. Kör `npm test` för att kontrollera manus, minne, ordningsföljd och ElevenLabs-koden med simulerade svar. Kör `npm run build` för att skapa webbappen. Bygget kontrollerar att klippens sparade manus är aktuellt.

### Alternativt röstpaket med Piper

Kör `POSTY_VOICE=sv npm run build` för att använda det tidigare röstpaketet i `voice/sv`. Hälsningen är densamma i båda versionerna. `voice/record.py` beräknar munrörelser från röstmodellens tider för språkljuden.

Den alternativa rösten är syntetiserad med Piper och [sv_SE-nst-medium från KBLab](https://huggingface.co/rhasspy/piper-voices/tree/main/sv/sv_SE/nst/medium). Röstens träningsdata anges som CC0 i modellkortet. Tonhöjd och klang har bearbetats med Praat och ljudstyrkan med FFmpeg. Röstmodellen ingår inte i webbappen.

Om du vill spela in Piper-paketet på nytt, installera FFmpeg samt Pythonpaketen `piper-tts==1.9.2`, `praat-parselmouth==0.4.7`, `onnx==1.23.2` och `numpy`. Lägg modellens onnx- och onnx.json-filer bredvid varandra. Kör `python3 voice/record.py /sökväg/sv_SE-nst-medium.onnx voice/sv` och bygg sedan om appen. Granska uttal, särskilt namn och medicinska ord, före användning med barn.

Lägg till `--missing` efter `voice/sv` om du enbart vill göra nya eller ändrade repliker. Då återanvänds klipp med oförändrad text och sparade munrörelser.

### Valfri inspelning av fler repliker med Postys röst

Stegen nedan gäller en separat nyinspelning i `voice/elevenlabs`. De behövs inte för att använda den färdiga rösten. En nyinspelning drar krediter även om motsvarande klipp finns i `voice/posty`. Ingen ElevenLabs-nyckel behövs för att öppna eller använda Posty. Verktyget läser enbart manus. Inget skickas av det vanliga bygget eller av testerna.

1. Kör `npm run voice` för att se antal klipp och tecken utan anrop. Den färdiga hälsningen ligger utanför denna lista.
2. Ange `ELEVENLABS_API_KEY` i byggmiljön. Postys sparade röst är förvald via `voice/posty/intro.json`. Om du vill byta röst kan du ange `ELEVENLABS_VOICE_ID`. Håll nyckeln hemlig. Använd aldrig VITE-prefix eller klientkod.
3. När användning av krediter är godkänd, kör `npm run voice -- --sample` för enbart inledningen i Min dag. Lyssna på `voice/elevenlabs/home.mp3`.
4. Kör `npm run voice -- --generate` för resten. Redan färdiga klipp återanvänds när rösten, inställningarna och texten är desamma. Varje nytt klipp förbrukar krediter. Verktyget använder [ElevenLabs Create speech](https://elevenlabs.io/docs/api-reference/text-to-speech/convert), Flash v2.5 och språkkoden sv.
5. Kör `POSTY_VOICE=elevenlabs npm run build` för att paketera rösten. En vanlig `npm run build` återställer den färdiga Posty-rösten. Kontrollera [ElevenLabs publiceringsvillkor](https://elevenlabs.io/docs/help-center/legal/can-i-publish-the-content-i-generate-on-the-platform) före distribution. Gratisplanen är för icke-kommersiellt bruk och kräver källangivelse vid publicering.
