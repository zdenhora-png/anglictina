// Slovíčka: [anglicky, česky, příkladová věta]. Další si můžete jednoduše dopsat.
const WORDS = `improve|zlepšit|I want to improve my English.
borrow|půjčit si|Can I borrow your pen?
lend|půjčit někomu|Could you lend me some money?
arrive|přijet, dorazit|We arrive at six.
leave|odejít, odjet|I leave home at seven.
decide|rozhodnout se|I can't decide what to eat.
explain|vysvětlit|Can you explain this word?
remember|pamatovat si|I don't remember his name.
forget|zapomenout|Don't forget your keys.
spend|utratit, strávit|I spend a lot of time here.
choose|vybrat si|You can choose any colour.
expect|očekávat|I expect an answer soon.
suggest|navrhnout|I suggest a short break.
avoid|vyhnout se|I try to avoid traffic.
achieve|dosáhnout|You can achieve your goals.
weather|počasí|The weather is nice today.
journey|cesta|The journey takes two hours.
meeting|schůzka, porada|The meeting starts at nine.
advice|rada|She gave me good advice.
knowledge|znalosti|He has a good knowledge of history.
mistake|chyba|Everybody makes a mistake sometimes.
neighbour|soused|Our neighbour is very friendly.
receipt|účtenka|Keep the receipt, please.
environment|prostředí|We must protect the environment.
experience|zkušenost|Do you have any experience?
opportunity|příležitost|This is a great opportunity.
schedule|rozvrh, plán|My schedule is full.
purpose|účel|What is the purpose of this tool?
busy|zaneprázdněný|I am busy right now.
tired|unavený|She looks tired.
available|dostupný, volný|Is this seat available?
expensive|drahý|That car is too expensive.
cheap|levný|The tickets were cheap.
useful|užitečný|This app is very useful.
difficult|obtížný|The test was difficult.
quiet|tichý|It is a quiet street.
quite|docela|The film was quite good.
already|už|I have already finished.
yet|ještě (v záporu)|He hasn't called yet.
however|avšak|However, there is one problem.
although|ačkoli|Although it rained, we went out.
instead|místo toho|Let's walk instead.`.split('\n').map(l=>l.split('|'));

// Skládání vět: [česky, anglicky]
const SENTENCES = [
['Jak dlouho tady bydlíš?','How long have you lived here?'],
['Nikdy jsem nebyl v Londýně.','I have never been to London.'],
['Co děláš o víkendu?','What do you do at the weekend?'],
['Právě teď vařím večeři.','I am cooking dinner right now.'],
['Včera jsem šel spát pozdě.','I went to bed late yesterday.'],
['Mohl byste mi prosím pomoct?','Could you help me, please?'],
['Zítra bude pravděpodobně pršet.','It will probably rain tomorrow.'],
['Musím dnes dokončit tu práci.','I have to finish the work today.'],
['Kdybych měl čas, přišel bych.','If I had time, I would come.'],
['Těším se, až tě uvidím.','I am looking forward to seeing you.'],
['Tohle je lepší, než jsem čekal.','This is better than I expected.'],
['Kde jsi koupil tu bundu?','Where did you buy that jacket?']];

// Gramatika: [věta s ___, správná možnost, špatné možnosti, vysvětlení]
const GRAMMAR = [
['She ___ to work by bus every day.','goes',['go','is go'],'Přítomný prostý: ve 3. osobě j. č. přidáváme -s/-es.'],
['Look! It ___.','is snowing',['snows','snow'],'Děj právě probíhá: přítomný průběhový.'],
['I ___ him last week.','saw',['have seen','see'],'Určený čas v minulosti (last week): minulý prostý.'],
['I ___ here since 2020.','have lived',['live','am living'],'Trvá od minulosti dodnes (since): předpřítomný čas.'],
['We have known each other ___ ten years.','for',['since','from'],'for + délka období, since + počáteční bod.'],
['If it rains, we ___ at home.','will stay',['would stay','stayed'],'1. kondicionál: if + přítomný čas, will + sloveso.'],
['If I ___ rich, I would travel.','were',['am','will be'],'2. kondicionál: if + minulý tvar, would + sloveso.'],
['There isn\'t ___ milk in the fridge.','much',['many','a few'],'Nepočitatelné podstatné jméno v záporu: much.'],
['This film is ___ than the book.','more interesting',['interestinger','most interesting'],'Delší přídavná jména: more … than.'],
['I enjoy ___ in the evening.','reading',['to read','read'],'Po slovese enjoy následuje tvar s -ing.'],
['I want ___ a new language.','to learn',['learning','learn'],'Po slovese want následuje to + sloveso.'],
['He is interested ___ photography.','in',['on','about'],'Vazba: interested in.'],
['You ___ smoke here. It is forbidden.','mustn\'t',['don\'t have to','needn\'t'],'mustn\'t = zákaz, don\'t have to = není nutné.'],
['When I came home, they ___ TV.','were watching',['watch','have watched'],'Probíhající děj v minulosti: minulý průběhový.'],
['The house ___ in 1950.','was built',['built','has built'],'Trpný rod v minulosti: was/were + příčestí.']];
