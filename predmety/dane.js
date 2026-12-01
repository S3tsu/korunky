/* Daňová soustava, podle přednášek 1–5 ZS 2026 (úvod, daň silniční, daň z nemovitých věcí, DPFO)
   a zákonů v úplném znění k 1. 1. 2026 z e-Sbírky (ZDP, ZDPH, ZDNV, zákon o dani silniční, daňový řád). */
// tabulka do lekcí (text zarovnaný vlevo)
const danTab = (head, rows) => `<div class="tbl l"><table><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table></div>`;
KR.predmet({
  id: 'dane', name: 'Daňová soustava', short: 'Daně', icon: 'dan',
  lead: 'Základní daňové pojmy, daň silniční, daň z nemovitých věcí, daně z příjmů, DPH a jak se vyznat v zákonech. Podle přednášek ZS 2026 a zákonů ve znění k 1. 1. 2026.',
  exams: [{ date: '2026-12-14', to: '2026-12-20', what: 'Zápočtová písemka z daní', note: '40 min, 2 příklady z DPFO, DPPO a DPH, −3 b. za chybu, min. 25 ze 40 b.' }],
  test: { label: 'Zkouška', n: 30, min: 35, ok: 2, bad: -1, max: 60 },
  // Memes: k = neano | mozek | nikdo | tlacitka | kdyz, l = texty panelů, why = co si z toho zapamatovat
  memes: [
    { topic: 'p1', k: 'neano', l: ['Odpočet snižuje daň', 'Odpočet snižuje základ, sleva až daň'], why: 'Odpočet od základu daně zmenší základ, sleva na dani zmenší už vypočtenou daň.' },
    { topic: 'p1', k: 'nikdo', l: ['Zaměstnavatel (plátce): „Já to jen odvádím.“ Zaměstnanec (poplatník): „A já to celé platím.“'], why: 'Plátce daň vypočítá, srazí a odvede, poplatník ji ze svého nese.' },
    { topic: 'p1', k: 'tlacitka', l: ['Tipnout (+2, nebo −1 b.)', 'Nechat prázdné (0 b.)'], cap: 'Otázka v testu z daní a nemám tušení', why: 'Správně +2, špatně −1, nic 0. Při čtyřech možnostech se tipovat vyplatí, až když umíš vyloučit aspoň dvě.' },
    { topic: 'p1', k: 'kdyz', l: ['Osobní auto od roku 2022', 'Silniční daň? Neznám.'], why: 'Osobní auta nejsou zdanitelná vozidla. Zdanitelná jsou jen nákladní auta N2, N3 a jejich přípojná vozidla O3, O4, a i z nich ta lehčí mají nulovou sazbu.' },
    { topic: 'p2', k: 'kdyz', l: ['Finanční úřad zaokrouhluje', 'skoro vždycky nahoru'], why: 'U daně z nemovitých věcí se nahoru zaokrouhluje základ (na celé m² nebo koruny), výchozí daň i daň za výpočtový list. Matematicky jen výsledná sazba stavby.' },
    { topic: 'p2', k: 'nikdo', l: ['Metro: „Jsem nemovitá věc.“ Vinný sklep: „Já taky.“'], why: 'Podzemní stavba se samostatným účelovým určením je nemovitá věc (§ 498 OZ).' },
    { topic: 'p3', k: 'mozek', l: ['Hrubá mzda', 'Zaokrouhlit na stovky nahoru', 'Krát 15 %', 'Minus 2 570 Kč sleva na poplatníka'], why: 'Měsíční záloha: hrubá mzda na stovky nahoru × 15 % − sleva na poplatníka − zvýhodnění na děti.' },
    { topic: 'p3', k: 'neano', l: ['Sleva na poplatníka do mínusu', 'Do mínusu (bonus) jen zvýhodnění na děti'], why: 'Slevy snižují daň nejvýš na nulu. Přes nulu umí jít jen daňové zvýhodnění na děti.' },
    { topic: 'p4', k: 'mozek', l: ['Zisk × 21 %', 'Zisk + neuznatelné náklady', 'Minus ztráta a dary do 10 %', 'Tisíce dolů, × 21 %, minus slevy'], why: 'Základ DPPO vychází z výsledku hospodaření upraveného podle § 23 a § 25 ZDP, pak se odečte ztráta (§ 34) a dary (§ 20 odst. 8), zaokrouhlí se na tisíce dolů a vynásobí 21 % (§ 21).' },
    { topic: 'p4', k: 'kdyz', l: ['Firma: „Pohoštění partnerů je náklad.“', 'Finanční úřad: „Pro daně ne.“'], why: 'Výdaje na reprezentaci jsou daňově neuznatelné (§ 25 odst. 1 písm. t) ZDP) a u DPH z nich není ani odpočet (§ 72 odst. 6 ZDPH).' },
    { topic: 'p5', k: 'neano', l: ['DPH z ceny s daní = cena × 21 %', 'DPH = cena − cena / 1,21'], why: '§ 37 písm. b) ZDPH: z ceny s daní je daň rozdíl ceny a ceny vydělené 1,21 (u snížené sazby 1,12).' },
    { topic: 'p5', k: 'tlacitka', l: ['Registrovat se k DPH', 'Zůstat neplátcem'], cap: 'Živnostnice s obratem 1,5 mil. Kč', why: 'Pod 2 000 000 Kč obratu je registrace dobrovolná (§ 94a ZDPH). Plátce si odečte DPH z nákupů, ale musí ji připočítat k cenám a podávat přiznání i kontrolní hlášení.' },
    { topic: 'p6', k: 'nikdo', l: ['Já na zkoušce se zákonem v ruce: „Sazba je v § 21, to stačí najít.“'], why: 'Na písemce i zkoušce smíš mít čisté daňové zákony. Kdo ví, ve kterém paragrafu co je, nemusí si pamatovat každé číslo.' },
    { topic: 'p6', k: 'neano', l: ['Najít 35. paragraf v pořadí', 'Najít „§ 35ba“ podle označení'], why: 'Novely vkládají paragrafy s písmeny (§ 35ba, § 35bb), takže pořadí neodpovídá číslu. Hledej vždy přesné označení.' }
  ],
  topics: [
    {
      id: 'p1', label: '1. Úvod do daní a daň silniční',
      terms: [
        ['Daň', 'Povinná, nenávratná, zákonem určená platba do veřejného rozpočtu. Je neúčelová a neekvivalentní.', 't1'],
        ['Daňová soustava', 'Souhrn daní vybíraných v určitém státě, v určitém čase a upravených v daňových zákonech.', 't2'],
        ['Daňový systém', 'Daňová soustava + organizace + správa daní: všechny daně, vztahy mezi nimi a pravidla jejich výběru.', 't3'],
        ['Daňový mix', 'Struktura a podíl jednotlivých daní na celkovém výnosu státu.', 't4'],
        ['Poplatník', 'Daňový subjekt, jehož příjem nebo majetek je dani podroben.', 't5'],
        ['Plátce', 'Daňový subjekt, který je povinen daň vypočítat, srazit a odvést do veřejného rozpočtu.', 't6'],
        ['Základ daně', 'Předmět daně vyjádřený v měrných jednotkách a upravený podle zákona. Z něj se sazbou vypočte daň.', 't7'],
        ['Sleva na dani', 'Částka, která snižuje už vypočtenou daň.', 't8'],
        ['Odpočet od základu daně', 'Položka, která snižuje základ daně.', 't9'],
        ['Poplatek', 'Peněžní ekvivalent za službu veřejného sektoru. Je účelový, dobrovolný, nepravidelný a nenávratný.', 't10'],
        ['Nepřímá daň', 'Daň placená v cenách zboží a služeb. Poplatníkem je konečný spotřebitel, plátcem výrobce, obchod nebo dovozce.', 't11'],
        ['Daň in rem', 'Daň „na věc“, platí se bez ohledu na platební schopnost poplatníka (spotřební daně, DPH, majetkové daně, ale i DPPO).', 't12']
      ],
      qs: [
        ['Čím se liší plátce od poplatníka?', 'Plátce daň odvádí, poplatník ji ze svého nese', ['Poplatník daň odvádí, plátce ji ze svého nese', 'Plátce je vždy finanční úřad, který daň vybírá', 'Nijak, oba pojmy znamenají totéž'], 'Plátce daň vypočítá, srazí a odvede, poplatníkovi je příjem nebo majetek zdaněn (§ 20 daňového řádu). U daně ze závislé činnosti je plátcem zaměstnavatel a poplatníkem zaměstnanec.', 'q1'],
        ['Která vlastnost k dani nepatří?', 'Ekvivalentní', ['Povinná', 'Nenávratná', 'Zákonná'], 'Daň je neekvivalentní: za zaplacenou daň nedostaneš přímou protihodnotu.', 'q2'],
        ['Co snižuje už vypočtenou daň?', 'Sleva na dani', ['Odpočet od základu daně', 'Osvobození od daně', 'Zdaňovací období'], 'Odpočet snižuje základ daně, sleva až samotnou daň.', 'q3'],
        ['Spotřební daň z alkoholu se počítá z litrů čistého alkoholu. Jde o daň…', 'specifickou (jednotkovou)', ['hodnotovou (ad valorem)', 'bez vztahu k základu daně', 'osobní'], 'Ad valorem mají základ v penězích (DPFO, DPPO).', 'q4'],
        ['Kdo je poplatníkem nepřímé daně?', 'Konečný spotřebitel', ['Výrobce zboží', 'Obchodník se zbožím', 'Finanční úřad'], 'Výrobce, obchod nebo dovozce jsou plátci.', 'q5'],
        ['Která daň patří mezi nepřímé?', 'DPH', ['DPFO', 'Daň z nemovitých věcí', 'DPPO'], 'Nepřímé daně ze spotřeby: DPH, spotřební daně, cla, ekologické daně.', 'q6'],
        ['Který příjem měl v daňovém mixu ČR podle Eurostatu (2026) největší podíl?', 'Sociální pojistné', ['DPH', 'DPFO', 'Daň z nemovitých věcí'], 'Sociální pojistné 46 %, DPH 21 %, DPPO 13 %, DPFO 11 %. Přednáška ho řadí mezi kvazidaně, do daňového mixu se ale počítá.', 'q7'],
        ['Podléhá od roku 2022 dani silniční běžný osobní automobil?', 'Ne, není zdanitelné vozidlo', ['Ano, vždy', 'Jen když ho používá podnikatel', 'Jen dieselový'], 'Zdanitelná vozidla jsou jen nákladní automobily kategorie N2 a N3 a jejich přípojná vozidla O3 a O4 registrovaná v ČR (§ 2 odst. 2 zákona o dani silniční).', 'q8'],
        ['Jaký je rozdíl mezi daní a poplatkem?', 'Poplatek je protihodnota za službu, daň ne', ['Daň je dobrovolná, poplatek povinný', 'Poplatek je návratný, daň nenávratná', 'Žádný, poplatek je jen jiný název daně'], 'Poplatek je účelový, dobrovolný a je protihodnotou za službu veřejného sektoru. Daň je povinná, neúčelová a neekvivalentní.', 'q9'],
        ['Kdo je poplatníkem daně silniční?', 'Provozovatel vozidla zapsaný v registru', ['Řidič, který vozidlo zrovna řídí', 'Výrobce nebo prodejce vozidla', 'Každý vlastník osobního automobilu'], '§ 4 zákona o dani silniční: provozovatel zdanitelného vozidla zapsaný v registru silničních vozidel.', 'q10'],
        ['Dopravce má tahač přívěsů N3 a jezdí s ním přívěs O4. Za co platí daň silniční?', 'Jen za tahač, podle hmotnosti soupravy', ['Za tahač i za přívěs, každý zvlášť', 'Jen za přívěs, tahač je osvobozený', 'Za nic, tahače nejsou zdanitelné'], 'U vlastníka tahače přívěsů jsou přívěsy osvobozené (§ 3 odst. 1 písm. c) zákona o dani silniční). Daň se platí za tahač podle největší povolené hmotnosti jízdní soupravy.', 'q11'],
        ['Dokdy se podává přiznání k dani silniční?', 'Do 31. ledna následujícího roku', ['Do 31. března následujícího roku', 'Do 31. května daného roku', 'Do 30. listopadu daného roku'], '§ 15 zákona o dani silniční: podává se jen elektronicky. Daň je splatná ve stejné lhůtě (§ 135 odst. 3 daňového řádu). Od roku 2022 se neplatí zálohy.', 'q12'],
        ['Daň silniční ti vyšla 80 Kč. Co s ní?', 'Nepředepíše se a neplatí se', ['Zaplatíš ji do 31. ledna', 'Zaokrouhlí se nahoru na 100 Kč', 'Přičte se k dani za další rok'], 'Daň silniční pod 100 Kč se nepředepíše a neplatí (§ 16a).', 'q13'],
        ['Které vozidlo je zdanitelné, ale má nulovou sazbu daně silniční?', 'Nákladní auto N2 pod 12 tun', ['Osobní automobil firmy', 'Autobus pro 50 cestujících', 'Malá dodávka kategorie N1'], 'Osobní auta, autobusy a dodávky N1 nejsou zdanitelná vozidla vůbec. N2 pod 12 tun zdanitelné je, jen s nulovou sazbou (tabulka I v příloze zákona o dani silniční).', 'q14'],
        ['Které vozidlo je od daně silniční osvobozené?', 'Nákladní auto s modrým výstražným světlem', ['Nákladní auto N3 stavební firmy', 'Tahač přívěsů s hmotností 39 t', 'Nákladní auto N2 s hmotností 12 t'], '§ 3 zákona o dani silniční: osvobozená jsou i vozidla státních hmotných rezerv, diplomatických misí, sanitky a vozidla Českého červeného kříže.', 'q15'],
        ['Jak se jmenuje daň, jejíž základ je vyjádřený v penězích?', 'Hodnotová (ad valorem)', ['Specifická (jednotková)', 'Bez vztahu k základu daně', 'Paušální daň z hlavy'], 'Ad valorem je třeba DPFO a DPPO. Specifická daň má základ ve fyzických jednotkách, např. litrech čistého alkoholu.', 'q16'],
        ['Daň z příjmů fyzických osob je podle adresnosti daní…', 'osobní', ['in rem', 'specifickou', 'nepřímou'], 'Osobní daně zohledňují platební schopnost poplatníka: důchodové daně placené fyzickými osobami.', 'q17'],
        ['Daň z příjmů právnických osob je podle adresnosti daní…', 'in rem', ['osobní', 'specifickou', 'nepřímou'], 'In rem jsou daně spotřební, DPH, majetkové a také důchodové daně placené společnostmi.', 'q18']
      ],
      tips: [
        '<b>Odpočet vs. sleva:</b> odpočet snižuje základ, sleva až hotovou daň.',
        '<b>Plátce platí, poplatník „trpí“:</b> plátce daň odvádí, poplatník ji ze svého nese.',
        '<b>Zkouška:</b> 30 otázek za 35 minut, správně +2, špatně −1, bez odpovědi 0. Když vůbec nevíš, je lepší nechat prázdné.'
      ]
    },
    {
      id: 'p2', label: '2. Daň z nemovitých věcí',
      terms: [
        ['Nemovité věci (§ 498 OZ)', 'Pozemky a podzemní stavby se samostatným účelovým určením (metro, vinný sklep) a věcná práva k nim.', 't1'],
        ['Liniové stavby', 'Vodovody, kanalizace, vedení a jiné předměty zasahující více pozemků. Nejsou součástí pozemku.', 't2'],
        ['Jednotka', 'Byt jako prostorově oddělená část domu a podíl na společných částech nemovité věci. Jednotka je věc nemovitá.', 't3'],
        ['Zemědělský pozemek', 'Orná půda, chmelnice, vinice, zahrady, ovocné sady a trvalé travní porosty.', 't4'],
        ['Inflační koeficient', 'Vyhlašuje ho MF, násobí se jím daň z pozemků a staveb. Od roku 2024 je 1,0, u zemědělských pozemků vždy 1,0. Zaokrouhluje se na desetiny dolů (§ 11f ZDNV).', 't5'],
        ['Místní koeficient', 'Stanoví obec vyhláškou. Od roku 2024 v rozmezí 0,5 až 5,0 s přesností na jedno desetinné místo (§ 12 ZDNV).', 't6'],
        ['Výchozí daň', '[(základ daně × sazba) − osvobození] × inflační koeficient. Zaokrouhluje se na celé koruny nahoru.', 't7']
      ],
      qs: [
        ['Kdo je zpravidla poplatníkem daně z pozemků?', 'Vlastník pozemku', ['Nájemce vždy', 'Obec, kde pozemek leží', 'Katastrální úřad'], 'Nájemce nebo pachtýř je poplatníkem u pozemků evidovaných zjednodušeným způsobem.', 'q1'],
        ['Které pozemky nejsou předmětem daně z pozemků?', 'Vodní plochy', ['Orná půda', 'Zahrady', 'Stavební pozemky'], '§ 2 odst. 2 ZDNV: dál třeba pozemky zastavěné zdanitelnými stavbami nebo pozemky pro obranu státu.', 'q2'],
        ['Jaká je od roku 2024 základní sazba daně u stavebních pozemků?', '3,50 Kč/m²', ['2 Kč/m²', '1,35 %', '9 Kč/m²'], '§ 6 odst. 2 písm. c) ZDNV. Sazba se ještě násobí koeficientem podle počtu obyvatel obce (§ 6 odst. 3).', 'q3'],
        ['Jakým koeficientem se násobí sazba u stavebních pozemků v Praze?', '4,5', ['3,5', '2,5', '1,0'], '§ 6 odst. 3 ZDNV: obec do 1 000 obyvatel 1,0, statutární města 3,5, Praha 4,5.', 'q4'],
        ['Jak se zaokrouhluje výchozí daň za výpočtový list?', 'Na celé koruny nahoru', ['Na celé koruny dolů', 'Matematicky na desetikoruny', 'Nezaokrouhluje se'], 'Nahoru se zaokrouhluje i základ daně a daň za výpočtový list (§ 11c a § 11d ZDNV).', 'q5'],
        ['Je metro nemovitou věcí podle občanského zákoníku?', 'Ano, podzemní stavba se samostatným účelem', ['Ne, podzemní stavby jsou vždy movité věci', 'Jen ta část, která leží pod pozemkem státu', 'Ne, nemovité jsou jen pozemky a domy na nich'], 'Podzemní stavba se samostatným účelovým určením je nemovitá věc (§ 498 OZ). Podobně vinný sklep.', 'q6'],
        ['Jaká je od roku 2024 sazba u orné půdy, vinic a zahrad?', '1,35 %', ['0,75 %', '0,45 %', '3,50 Kč/m²'], '§ 6 odst. 1 ZDNV. Do roku 2023 to bylo 0,75 %. Trvalé travní porosty a lesy mají 0,45 %.', 'q7'],
        ['Co je základem daně u zdanitelné stavby?', 'Zastavěná plocha v m² k 1. lednu', ['Podlahová plocha všech podlaží', 'Cena stavby podle znaleckého posudku', 'Zastavěná plocha v m² k 31. prosinci'], '§ 10 odst. 1 ZDNV: zastavěná plocha nadzemní části stavby, zaokrouhlená na celé m² nahoru. U jednotek se bere podlahová plocha × 1,22 nebo 1,20.', 'q8'],
        ['Jak se počítá základ daně u bytu v bytovém domě na pozemku ve spoluvlastnictví vlastníků jednotek?', 'Podlahová plocha × 1,22', ['Podlahová plocha × 1,20', 'Zastavěná plocha × 1,22', 'Podlahová plocha × 3,50'], '§ 10 odst. 3 ZDNV. V ostatních případech je to podlahová plocha × 1,20. Plocha společných částí domu se do podlahové plochy jednotky nepočítá.', 'q9'],
        ['Jaká je od roku 2024 základní sazba daně u garáže?', '14,50 Kč/m²', ['3,50 Kč/m²', '11 Kč/m²', '18 Kč/m²'], '§ 11 odst. 1 ZDNV: obytné domy 3,50 Kč/m², rekreace 11 Kč/m², stavby k podnikání v průmyslu a ostatním podnikání 18 Kč/m².', 'q10'],
        ['Dokdy se podává přiznání k dani z nemovitých věcí?', 'Do 31. ledna, podle stavu k 1. lednu', ['Do 31. března, podle stavu k 31. 12.', 'Do 31. května, podle stavu k 1. lednu', 'Do 30. listopadu, podle stavu k 1. lednu'], '§ 13a odst. 1 ZDNV. Když už ho poplatník podal dřív a nic se nezměnilo, znovu ho nepodává. Změny během roku se nezohledňují.', 'q11'],
        ['Roční daň z nemovitých věcí je 3 200 Kč. Dokdy ji zaplatíš?', 'Najednou do 31. května', ['Ve dvou splátkách do 31. 5. a 30. 11.', 'Najednou do 31. ledna', 'Najednou do 30. listopadu'], '§ 15 ZDNV: daň do 5 000 Kč se platí najednou do 31. 5. Vyšší ve dvou splátkách do 31. 5. a 30. 11., u zemědělců do 31. 8. a 30. 11.', 'q12'],
        ['Kdo stanoví místní koeficient?', 'Obec obecně závaznou vyhláškou', ['Ministerstvo financí sdělením', 'Finanční úřad rozhodnutím', 'Katastrální úřad zápisem'], '§ 12 ZDNV. Inflační koeficient (§ 11f) vyhlašuje Ministerstvo financí, místní koeficient si určuje obec.', 'q13'],
        ['O kolik se zvyšuje základní sazba daně ze staveb za každé další nadzemní podlaží?', '1,40 Kč/m²', ['0,75 Kč/m²', '3,50 Kč/m²', '2,00 Kč/m²'], '§ 11 odst. 2 ZDNV: za každé další nadzemní podlaží, které přesahuje 2/3 zastavěné plochy (u staveb pro podnikání už 1/3). Přednáška uvádí jen „1/3 nebo 2/3“. Výsledná sazba = (základní sazba + zvýšení za podlaží) × koeficient podle počtu obyvatel, zaokrouhlená matematicky na 2 desetinná místa.', 'q14'],
        ['Rodinný dům stojí na vlastním pozemku. Platíš daň z pozemku i za plochu pod domem?', 'Ne, ta není předmětem daně', ['Ano, pozemek se daní vždy celý', 'Ano, ale jen poloviční sazbou', 'Ne, domy jsou od daně osvobozené'], 'Pozemky zastavěné zdanitelnými stavbami nejsou v rozsahu zastavěné plochy předmětem daně z pozemků (§ 2 odst. 2 písm. a) ZDNV). Dům sám se daní daní ze staveb.', 'q15']
      ],
      tips: [
        '<b>Postup výpočtu:</b> základ × sazba (× koeficient obyvatel) → výchozí daň nahoru → × místní koeficient → zase nahoru.',
        '<b>Zaokrouhluje se nahoru</b> základ, výchozí daň i daň za výpočtový list. Matematicky (na 2 desetinná místa) jen výsledná sazba stavby.'
      ]
    },
    {
      id: 'p3', label: '3. Daň z příjmů fyzických osob',
      terms: [
        ['Daňový rezident', 'Fyzická osoba, která má v ČR bydliště nebo se tu obvykle zdržuje (víc než 183 dní v roce). Má neomezenou daňovou povinnost: daní příjmy z ČR i ze zahraničí.', 't1'],
        ['Daňový nerezident', 'Nemá v ČR bydliště a zdržuje se tu méně než 183 dní nebo jen kvůli studiu či léčení. Daní jen příjmy ze zdrojů v ČR (omezená daňová povinnost).', 't2'],
        ['Zdaňovací období DPFO', 'Kalendářní rok (§ 5 ZDP).', 't3'],
        ['Dílčí základy daně', 'Pět skupin příjmů, které se posuzují zvlášť: závislá činnost (§ 6), samostatná činnost (§ 7), kapitálový majetek (§ 8), nájem (§ 9) a ostatní příjmy (§ 10). Jejich souhrnem je základ daně.', 't4'],
        ['Nezdanitelné části základu daně (§ 15)', 'Dary na veřejně prospěšné účely, úroky z úvěrů na bytové potřeby a produkty spoření na stáří (doplňkové penzijní spoření, soukromé životní pojištění). Snižují základ daně.', 't5'],
        ['Daňová ztráta', 'Vzniká, když výdaje převýší příjmy, jen u samostatné činnosti (§ 7) nebo nájmu (§ 9). Nesmí se odečíst od příjmů ze závislé činnosti. Lze ji uplatnit 5 období dopředu a 2 zpětně.', 't6'],
        ['Sazba DPFO (§ 16)', '15 % z části základu daně do 36násobku průměrné mzdy, 23 % z části nad tuto hranici. Roční základ se předtím zaokrouhlí na celé stovky dolů.', 't7'],
        ['Základní sleva na poplatníka', '30 840 Kč za rok, v měsíční záloze 2 570 Kč. Slevy snižují daň nejvýš na nulu.', 't8'],
        ['Sleva na manžela (manželku)', '24 840 Kč, když manžel(ka) ve společné domácnosti má příjem pod 68 000 Kč za rok a pečuje o dítě do 3 let.', 't9'],
        ['Daňové zvýhodnění na dítě (§ 35c)', 'Ročně 15 204 Kč na první dítě, 22 320 Kč na druhé, 27 840 Kč na třetí a další (měsíčně 1 267, 1 860 a 2 320 Kč). Může mít podobu slevy, bonusu nebo jejich kombinace.', 't10'],
        ['Daňový bonus', 'Část zvýhodnění na děti, která převýší daň a stát ji vyplatí. Musí být aspoň 100 Kč a poplatník musí mít příjmy podle § 6 a § 7 aspoň 6× minimální mzdu (2026: 134 400 Kč).', 't11'],
        ['Prohlášení k dani', 'Podepisuje ho zaměstnanec u zaměstnavatele. Jen s ním se v měsíčních zálohách uplatní sleva na poplatníka a zvýhodnění na děti.', 't12'],
        ['Srážková daň u DPP', 'Odměna z dohody o provedení práce pod 12 000 Kč za měsíc bez prohlášení: 15 % se srazí rovnou z odměny, základ i daň se zaokrouhlují na koruny dolů, pojistné se neplatí. Zákon (§ 6 odst. 4 ZDP) hranici váže na částku rozhodnou pro nemocenské pojištění u DPP, pro rok 2026 je to 12 000 Kč.', 't13'],
        ['Pojistné zaměstnance', 'Z hrubé mzdy se strhává zdravotní pojištění 4,5 % a sociální 7,1 %. Zaměstnavatel k tomu navíc odvádí sociální 24,8 % a zdravotní 9 %.', 't14'],
        ['Dílčí základ ze samostatné činnosti (§ 7)', 'Příjmy minus výdaje na jejich dosažení, zajištění a udržení. Když výdaje převýší příjmy, vznikne daňová ztráta.', 't15'],
        ['Výdaje procentem z příjmů (§ 7 odst. 7)', 'Místo skutečných výdajů si podnikatel uplatní výdaje procentem z dosažených příjmů. U řemeslné živnosti je to 80 %.', 't16'],
        ['Spolupracující osoba (§ 13)', 'Na manžela nebo manželku, kteří při samostatné činnosti pomáhají, lze převést část příjmů i výdajů, nejvýš 50 %. Převedenou část pak zdaní oni. Zákon navíc omezuje převedený rozdíl příjmů a výdajů na 540 000 Kč za rok (§ 13 odst. 3), přednáška uvádí jen 50 %.', 't17'],
        ['Společník v.o.s.', 'Základ daně veřejné obchodní společnosti se rozdělí mezi společníky podle společenské smlouvy. Každý ho zdaní jako svůj příjem ze samostatné činnosti (§ 7).', 't18'],
        ['Slevy na invaliditu a ZTP/P (§ 35ba)', 'Invalidita 1. a 2. stupně 2 520 Kč, invalidita 3. stupně 5 040 Kč, držitel průkazu ZTP/P 16 140 Kč za rok.', 't19'],
        ['Sleva za zaměstnance se zdravotním postižením (§ 35)', '18 000 Kč za každého zaměstnance se zdravotním postižením, 60 000 Kč za zaměstnance s těžším zdravotním postižením. Počítá se z průměrného ročního přepočteného počtu.', 't20'],
        ['Limity odpočtů (§ 15)', 'Dary aspoň 1 000 Kč nebo 2 % základu, nejvýš 15 % základu (§ 15 odst. 1). Přednáška píše „30 % (15 %)“, ale 30 % platilo jen dočasně (zákon jmenuje roky 2020 a 2021), pro rok 2026 platí 15 %. Úroky na bytové potřeby nejvýš 150 000 Kč na domácnost (§ 15 odst. 4). Produkty spoření na stáří a od roku 2026 i pojištění dlouhodobé péče v součtu nejvýš 48 000 Kč (§ 15 odst. 6).', 't21']
      ],
      qs: [
        ['Kdo je daňovým rezidentem ČR?', 'Kdo tu má bydliště nebo pobývá přes 183 dní', ['Jen občan ČR, bez ohledu na bydliště', 'Kdo tu aspoň 90 dní v roce studuje', 'Kdo má v ČR aspoň jeden zdroj příjmu'], '§ 2 odst. 2 ZDP. Rezident daní příjmy z ČR i ze zahraničí. Pobyt kvůli studiu nebo léčení se do 183 dní nezapočítává (§ 2 odst. 3).', 'q1'],
        ['Zahraniční studentka celý rok studuje v Brně a bydliště v ČR nemá. Pro DPFO je…', 'nerezidentka, studium se nezapočítává', ['rezidentka, je tu přes 183 dní', 'rezidentka, protože studuje v ČR', 'mimo DPFO, studenti daň neplatí'], 'Kdo se v ČR zdržuje jen kvůli studiu či léčení, je daňový nerezident a daní jen příjmy ze zdrojů v ČR.', 'q2'],
        ['Který příjem není předmětem DPFO?', 'Přijatý úvěr', ['Mzda', 'Nájemné z bytu', 'Úroky z vkladu'], 'Předmětem daně nejsou ani příjmy z restitucí, au-pair nebo rozšíření či zúžení SJM.', 'q3'],
        ['Od kterého dílčího základu daně nesmíš odečíst daňovou ztrátu?', 'Ze závislé činnosti (§ 6)', ['Ze samostatné činnosti (§ 7)', 'Z nájmu (§ 9)', 'Z kapitálového majetku (§ 8)'], '§ 5 odst. 3 ZDP: ztráta vzniká jen u § 7 nebo § 9 a snižuje jen dílčí základy § 7 až 10, ne § 6.', 'q4'],
        ['Jak se zaokrouhluje roční základ daně snížený o odpočty?', 'Na celé stovky dolů', ['Na celé stovky nahoru', 'Na celé koruny nahoru', 'Na desetikoruny matematicky'], '§ 16 odst. 2 ZDP. U měsíční zálohy ze mzdy je to naopak, na celé stovky nahoru (§ 38h odst. 1).', 'q5'],
        ['Jak se zaokrouhluje základ pro měsíční zálohu na daň ze mzdy?', 'Na celé stovky nahoru', ['Na celé stovky dolů', 'Na celé koruny dolů', 'Nezaokrouhluje se'], '§ 38h odst. 1 ZDP. Hrubá mzda 55 050 Kč → základ 55 100 Kč. Na koruny dolů se zaokrouhluje srážková daň z DPP.', 'q6'],
        ['Jaká sazba DPFO platí pro část základu nad 36násobek průměrné mzdy?', '23 %', ['15 %', '19 %', '21 %'], '§ 16 odst. 1 ZDP: do 36násobku průměrné mzdy 15 %, nad něj 23 %.', 'q7'],
        ['Kolik je roční základní sleva na poplatníka v roce 2026?', '30 840 Kč', ['24 840 Kč', '15 204 Kč', '16 140 Kč'], '§ 35ba odst. 1 písm. a) ZDP, měsíčně 2 570 Kč. 24 840 Kč je sleva na manžela, 15 204 Kč zvýhodnění na první dítě, 16 140 Kč sleva pro držitele ZTP/P.', 'q8'],
        ['Slevy na poplatníka a na manželku jsou vyšší než vypočtená daň. Co se stane?', 'Daň klesne na nulu, zbytek propadá', ['Stát rozdíl vyplatí jako bonus', 'Zbytek se převede do dalšího roku', 'Zbytek se odečte od pojistného'], 'Slevy se odečítají nejvýš do nuly. Bonus může vzniknout jen ze zvýhodnění na vyživované dítě (§ 35c odst. 3 ZDP).', 'q9'],
        ['Kolik činí roční daňové zvýhodnění na druhé dítě?', '22 320 Kč', ['15 204 Kč', '27 840 Kč', '24 840 Kč'], '§ 35c odst. 1 ZDP: první dítě 15 204 Kč, druhé 22 320 Kč, třetí a další 27 840 Kč.', 'q10'],
        ['Kdy se daňový bonus vyplatí?', 'Příjmy z § 6 a § 7 aspoň 6× min. mzda', ['Příjmy z § 6 a § 7 aspoň 36× min. mzda', 'Jen poplatníkovi s aspoň dvěma dětmi', 'Jen když bonus činí aspoň 1 000 Kč'], '§ 35c odst. 3 a 4 ZDP. Pro rok 2026 je to 134 400 Kč a bonus musí být aspoň 100 Kč.', 'q11'],
        ['Kdy můžeš uplatnit slevu na manžela?', 'Má příjem pod 68 000 Kč a dítě do 3 let', ['Má příjem pod 134 400 Kč, děti nerozhodují', 'Stačí společná domácnost, příjem nerozhoduje', 'Má příjem pod 68 000 Kč a dítě do 10 let'], '§ 35bb ZDP: sleva je 24 840 Kč za rok, manžel(ka) musí žít ve společné domácnosti.', 'q12'],
        ['Zaměstnanec u zaměstnavatele nepodepsal prohlášení k dani. Co to znamená?', 'Záloha bez slevy na poplatníka i na děti', ['Žádnou zálohu na daň neplatí', 'Neplatí sociální ani zdravotní pojištění', 'Daň se mu počítá sazbou 23 %'], '§ 38h odst. 5 ZDP. Ve vyřešeném příkladu měl zaměstnanec s prohlášením a 3 dětmi zálohu 233 Kč, bez prohlášení 8 250 Kč.', 'q13'],
        ['Odměna z DPP je 5 000 Kč za měsíc, prohlášení podepsané nemá. Jak se zdaní?', 'Srážkovou daní 15 %, bez pojistného', ['Zálohou 15 % a pojistným 11,6 %', 'Vůbec, DPP se nedaní', 'Srážkovou daní 23 % a pojistným'], '§ 6 odst. 4 ZDP: DPP pod 12 000 Kč měsíčně bez prohlášení. Srážková daň 750 Kč, vyplatí se 4 250 Kč.', 'q14'],
        ['Kolik procent z hrubé mzdy platí zaměstnanec na sociálním pojištění?', '7,1 %', ['4,5 %', '24,8 %', '9 %'], 'Zaměstnanec: sociální 7,1 %, zdravotní 4,5 %. Zaměstnavatel: sociální 24,8 %, zdravotní 9 %.', 'q15'],
        ['Kolik lze nejvýš odečíst za úroky z úvěru na bytové potřeby?', '150 000 Kč na domácnost', ['48 000 Kč na osobu', '30 % základu daně', '24 840 Kč na osobu'], '§ 15 odst. 4 ZDP. 48 000 Kč je limit pro produkty spoření na stáří (§ 15 odst. 6), 15 % základu limit u darů (§ 15 odst. 1; 30 % platilo jen dočasně dřív).', 'q16'],
        ['Podnikatelka má z živnosti příjmy 1 200 000 Kč a výdaje 330 000 Kč. Jaký je dílčí základ daně § 7?', '870 000 Kč', ['1 200 000 Kč', '1 530 000 Kč', '330 000 Kč'], 'Dílčí základ ze samostatné činnosti = příjmy − výdaje. Příklad paní Přibylové z 5. přednášky.', 'q17'],
        ['Kolik nejvýš lze podle § 13 převést na spolupracujícího manžela?', '50 % příjmů i výdajů', ['30 % příjmů i výdajů', '100 % příjmů i výdajů', '50 % příjmů, výdaje nic'], '§ 13 odst. 3 ZDP: převádí se podíl na příjmech i na výdajích a převedený rozdíl smí být nejvýš 540 000 Kč za rok. Spolupracující manžel pak převedenou část zdaní sám jako příjem z § 7.', 'q18'],
        ['Manžel s nízkou mzdou pomáhá manželce v živnosti. Proč se vyplatí převést na něj část příjmů?', 'Využije celou slevu na poplatníka', ['Spolupracující osoba daň neplatí', 'Převedené příjmy jsou osvobozené', 'Manželka získá slevu na manžela'], 'Ve vzorovém příkladu měl pan Přibyl daň 22 800 Kč, takže 8 040 Kč z jeho slevy 30 840 Kč propadalo. Po převodu ji využije celou.', 'q19'],
        ['Jak se rozdělí základ daně v.o.s. mezi společníky?', 'Podle společenské smlouvy', ['Vždy rovným dílem ze zákona', 'Podle odpracovaných hodin', 'Nerozdělí se, daní ho v.o.s.'], 'Ve vzorovém příkladu smlouva určila rovné díly. Svůj podíl zdaní každý společník jako příjem ze samostatné činnosti (§ 7).', 'q20'],
        ['Řemeslník má příjmy 200 000 Kč a výdaje uplatňuje 80 % z příjmů. Jaký je dílčí základ daně?', '40 000 Kč', ['160 000 Kč', '200 000 Kč', '120 000 Kč'], '§ 7 odst. 7 písm. a) ZDP. Výdaje = 80 % × 200 000 = 160 000 Kč, základ = 200 000 − 160 000 = 40 000 Kč. 160 000 Kč jsou výdaje, ne základ.', 'q21'],
        ['Kolik činí roční sleva na dani pro poplatníka s invalidním důchodem 3. stupně?', '5 040 Kč', ['2 520 Kč', '16 140 Kč', '30 840 Kč'], '§ 35ba odst. 1 ZDP: invalidita 1. a 2. stupně 2 520 Kč, 3. stupně 5 040 Kč, ZTP/P 16 140 Kč. Sleva na poplatníka 30 840 Kč se k tomu uplatní zvlášť.', 'q22'],
        ['Jaká je sleva na dani za zaměstnance se zdravotním postižením (ne těžším)?', '18 000 Kč', ['60 000 Kč', '5 040 Kč', '24 840 Kč'], '§ 35 odst. 1 ZDP. 60 000 Kč je sleva za zaměstnance s těžším zdravotním postižením. Počítá se z průměrného ročního přepočteného počtu.', 'q23'],
        ['Poplatník platí soukromé životní pojištění 1 000 Kč měsíčně. Kolik si odečte od základu daně?', '12 000 Kč', ['48 000 Kč', '1 000 Kč', '24 000 Kč'], '§ 15 odst. 6 ZDP: u životního pojištění se odečítá zaplacená částka, tedy 12 × 1 000 Kč. 48 000 Kč je jen horní limit pro produkty spoření na stáří.', 'q24'],
        ['Manžel má příjem ze zaměstnání 152 000 Kč za rok. Uplatní manželka slevu na manžela?', 'Ne, jeho příjem je přes 68 000 Kč', ['Ano, když jí pomáhá v podnikání', 'Ano, jeho příjem je pod 36násobkem', 'Ne, tato sleva byla zrušena'], '§ 35bb odst. 2 ZDP: sleva na manžela vyžaduje jeho příjem do 68 000 Kč za rok a dítě do 3 let ve společné domácnosti.', 'q25']
      ],
      tips: [
        '<b>Záloha ze mzdy:</b> hrubá mzda → stovky <b>nahoru</b> → × 15 % → − 2 570 Kč (poplatník) → − zvýhodnění na děti.',
        '<b>Roční zúčtování:</b> základ snížený o odpočty se zaokrouhlí na stovky <b>dolů</b>.',
        '<b>Slevy jen do nuly,</b> přes nulu (bonus) umí jít jen zvýhodnění na děti.',
        '<b>Čistá mzda</b> = hrubá − ZP 4,5 % − SP 7,1 % − záloha na daň.',
        '<b>Spolupracující manžel (§ 13):</b> převést jde nejvýš 50 % příjmů i výdajů (a nejvýš 540 000 Kč rozdílu za rok). Vyplatí se, když by mu jinak propadla sleva na poplatníka.',
        '<b>80 % jsou výdaje, ne základ:</b> u řemeslné živnosti je základ jen 20 % příjmů.'
      ]
    },
    {
      id: 'p4', label: '4. Daň z příjmů právnických osob',
      terms: [
        ['Poplatník DPPO (§ 17 ZDP)', 'Hlavně právnické osoby (s.r.o., a.s., družstvo, spolek), ale i organizační složka státu, podílový nebo svěřenský fond.', 't1'],
        ['Daňový rezident – právnická osoba (§ 17 odst. 3)', 'Má v ČR sídlo nebo místo vedení. Daní příjmy z ČR i ze zahraničí. Nerezident jen příjmy ze zdrojů v ČR.', 't2'],
        ['Předmět DPPO (§ 18 odst. 1)', 'Příjmy z veškeré činnosti a z nakládání s veškerým majetkem, pokud zákon nestanoví jinak.', 't3'],
        ['Zdaňovací období DPPO (§ 21a)', 'Kalendářní rok nebo hospodářský rok (12 měsíců začínajících jinak než 1. ledna), případně období od rozhodného dne přeměny.', 't4'],
        ['Sazba DPPO (§ 21 odst. 1)', '21 % ze základu daně sníženého o odčitatelné položky a dary a zaokrouhleného na celé tisíce dolů. Základní investiční fond 5 %.', 't5'],
        ['Výsledek hospodaření', 'Zisk nebo ztráta z účetnictví před zdaněním. U účetní jednotky z něj vychází základ daně (§ 23 odst. 2).', 't6'],
        ['Položky zvyšující VH (§ 23 odst. 3 písm. a))', 'Částky, o které se zisk z účetnictví zvýší: hlavně náklady, které nelze uznat pro daňové účely (§ 25), a neoprávněně zkrácené příjmy.', 't7'],
        ['Položky snižující VH (§ 23 odst. 3 písm. b) a c))', 'Částky, o které se zisk sníží: např. příjmy osvobozené nebo nezahrnované do základu a uznatelné náklady, které v účetnictví nejsou (daňové odpisy vyšší než účetní).', 't8'],
        ['Daňově neuznatelné náklady (§ 25)', 'Např. pokuty a penále, reprezentace (pohoštění, dary partnerům), účetní odpisy, manka a škody nad náhrady, samotná daň z příjmů.', 't9'],
        ['Daňové odpisy (§ 26 až 33)', 'Do základu daně jdou místo účetních odpisů. Rozdíl „účetní − daňové“ se k výsledku hospodaření přičte, záporný se odečte.', 't10'],
        ['Odčitatelné položky (§ 34)', 'Daňová ztráta (5 období dopředu, 2 zpětně), odpočet na výzkum a vývoj a na odborné vzdělávání.', 't11'],
        ['Dary u DPPO (§ 20 odst. 8)', 'Dar na veřejně prospěšný účel aspoň 2 000 Kč. V úhrnu nejvýš 10 % základu sníženého o odčitatelné položky (§ 34).', 't12'],
        ['Zaokrouhlení základu DPPO (§ 20 odst. 11)', 'Základ snížený o ztrátu a dary se zaokrouhlí na celé tisíce Kč dolů. U DPFO je to na stovky dolů.', 't13'],
        ['Slevy na DPPO (§ 35)', '18 000 Kč za zaměstnance se zdravotním postižením, 60 000 Kč za zaměstnance s těžším zdravotním postižením (podle přepočteného počtu).', 't14'],
        ['Zálohy na DPPO (§ 38a)', 'Podle poslední známé daňové povinnosti: do 30 000 Kč žádné, do 150 000 Kč pololetně 40 %, nad 150 000 Kč čtvrtletně 1/4. Na stokoruny nahoru (§ 146 DŘ).', 't15'],
        ['Lhůta pro přiznání k DPPO (§ 136 DŘ)', 'Do 3 měsíců po skončení zdaňovacího období, při elektronickém podání do 4 měsíců, s daňovým poradcem nebo při povinném auditu do 6 měsíců.', 't16']
      ],
      qs: [
        ['Jaká je v roce 2026 sazba DPPO u běžné s.r.o.?', '21 %', ['19 %', '15 %', '23 %'], '§ 21 odst. 1 ZDP. 19 % platilo do roku 2023, 15 % a 23 % jsou sazby DPFO (§ 16).', 'q1'],
        ['Z čeho se u firmy, která vede účetnictví, vychází při výpočtu základu DPPO?', 'Z výsledku hospodaření', ['Z ročního obratu firmy', 'Z příjmů na bankovním účtu', 'Ze základního kapitálu'], '§ 23 odst. 2 písm. a) ZDP: výsledek hospodaření (zisk nebo ztráta) se pak upraví o položky zvyšující a snižující.', 'q2'],
        ['Pokuta od finančního úřadu je zaúčtovaná v nákladech. Co s ní při výpočtu základu?', 'Přičte se k výsledku hospodaření', ['Odečte se od výsledku hospodaření', 'Nic, je to běžný uznatelný náklad', 'Odečte se až od vypočtené daně'], 'Pokuty a penále jsou daňově neuznatelné (§ 25 odst. 1 písm. f) ZDP). Účetní zisk snížily, proto se k němu přičtou (§ 23 odst. 3 písm. a) bod 2).', 'q3'],
        ['Jak se zaokrouhluje základ DPPO po odečtení ztráty a darů?', 'Na celé tisíce dolů', ['Na celé stovky dolů', 'Na celé tisíce nahoru', 'Na celé koruny nahoru'], '§ 20 odst. 11 a § 21 odst. 1 ZDP. Na stovky dolů se zaokrouhluje základ DPFO (§ 16 odst. 2).', 'q4'],
        ['Kolik nejvýš může s.r.o. odečíst za dary na veřejně prospěšné účely?', '10 % základu po odečtení ztráty', ['15 % základu po odečtení ztráty', '30 % základu daně vždy', 'Celou darovanou částku'], '§ 20 odst. 8 ZDP. 15 % je limit u fyzických osob (§ 15 odst. 1), 30 % platilo jen dočasně za covidová období 2020 a 2021.', 'q5'],
        ['Jaký nejmenší dar může právnická osoba odečíst od základu daně?', '2 000 Kč', ['1 000 Kč', '2 % základu daně', '5 000 Kč'], '§ 20 odst. 8 ZDP: hodnota daru musí být aspoň 2 000 Kč. „1 000 Kč nebo 2 % základu“ platí pro fyzické osoby (§ 15 odst. 1).', 'q6'],
        ['Firma má za rok 2026 daňovou ztrátu. Kdy ji může odečíst od základu daně?', 'Až 5 let dopředu nebo 2 roky zpět', ['Jen v příštím roce', 'Kdykoli, bez časového omezení', 'Jen do 3 let dopředu'], '§ 34 odst. 1 ZDP: ve 2 obdobích před a v 5 obdobích po období, za které se ztráta stanovila.', 'q7'],
        ['Kdy právnická osoba neplatí zálohy na DPPO?', 'Poslední daň nepřesáhla 30 000 Kč', ['Poslední daň nepřesáhla 150 000 Kč', 'Má méně než 10 zaměstnanců', 'Platí DPH čtvrtletně'], '§ 38a odst. 2 písm. a) ZDP. Mezi 30 000 a 150 000 Kč se platí pololetní zálohy, nad 150 000 Kč čtvrtletní.', 'q8'],
        ['Poslední známá daňová povinnost s.r.o. je 400 000 Kč. Jak platí zálohy?', 'Čtvrtletně po 100 000 Kč', ['Pololetně po 160 000 Kč', 'Čtvrtletně po 40 000 Kč', 'Měsíčně po 33 400 Kč'], '§ 38a odst. 4 ZDP: nad 150 000 Kč 1/4 poslední daně, splatné do 15. 3., 6., 9. a 12. měsíce.', 'q9'],
        ['Poslední známá daňová povinnost je 100 000 Kč. Jaké zálohy firma platí?', 'Dvě po 40 000 Kč', ['Čtyři po 25 000 Kč', 'Dvě po 50 000 Kč', 'Žádné, je pod limitem'], '§ 38a odst. 3 ZDP: mezi 30 000 a 150 000 Kč pololetně 40 % poslední daně, splatné do 15. 6. a 15. 12.', 'q10'],
        ['Který náklad je daňově uznatelný?', 'Mzdy zaměstnanců', ['Pohoštění obchodních partnerů', 'Penále za pozdě zaplacenou daň', 'Účetní odpisy stroje'], 'Mzdy jsou výdaje na dosažení, zajištění a udržení příjmů (§ 24 odst. 1). Reprezentace, penále i účetní odpisy vylučuje § 25 odst. 1 (písm. t), f) a zg)).', 'q11'],
        ['Účetní odpisy jsou 300 000 Kč, daňové 200 000 Kč. Jak se upraví výsledek hospodaření?', 'Přičte se 100 000 Kč', ['Odečte se 100 000 Kč', 'Přičte se 300 000 Kč', 'Neupraví se nijak'], 'Účetní odpisy jsou neuznatelné (§ 25 odst. 1 písm. zg)), uznatelné jsou daňové (§ 24 odst. 2 písm. a)). Zisk byl snížený o 300 000, smí jen o 200 000.', 'q12'],
        ['Která firma je pro DPPO daňovým rezidentem ČR?', 'Má v ČR sídlo nebo místo vedení', ['Má českého majitele', 'Má v ČR aspoň jednoho zákazníka', 'Platí v ČR DPH'], '§ 17 odst. 3 ZDP. Rezident daní celosvětové příjmy, nerezident jen příjmy ze zdrojů v ČR (§ 17 odst. 4).', 'q13'],
        ['S.r.o. bez auditu podává přiznání k DPPO za rok 2026 na papíře a sama. Dokdy?', 'Do 3 měsíců po konci roku', ['Do 31. ledna 2027', 'Do 6 měsíců po konci roku', 'Do 25 dnů po konci roku'], '§ 136 odst. 1 daňového řádu (pro kalendářní rok do 1. dubna). Elektronicky do 4 měsíců, s poradcem nebo s povinným auditem do 6 měsíců.', 'q14'],
        ['Kdy se lhůta pro přiznání k DPPO prodlouží na 6 měsíců?', 'Povinný audit nebo podání přes poradce', ['Když firma podává elektronicky', 'Když firma vykázala daňovou ztrátu', 'Když má víc než 50 zaměstnanců'], '§ 136 odst. 2 písm. b) daňového řádu. Elektronické podání prodlouží lhůtu jen na 4 měsíce.', 'q15'],
        ['Firma celý rok zaměstnává jednoho zaměstnance se zdravotním postižením (ne těžším). O kolik se sníží daň?', '18 000 Kč', ['60 000 Kč', '30 840 Kč', '2 520 Kč'], '§ 35 odst. 1 písm. a) ZDP. 60 000 Kč je za zaměstnance s těžším zdravotním postižením, 30 840 Kč sleva na poplatníka jen u fyzických osob.', 'q16'],
        ['Co je předmětem DPPO?', 'Příjmy z veškeré činnosti a majetku', ['Jen příjmy z podnikání na živnost', 'Jen zisk vyplacený společníkům', 'Jen příjmy ze zahraničí'], '§ 18 odst. 1 ZDP. Výjimky (co předmětem není) jsou v § 18 odst. 2, osvobození v § 19.', 'q17'],
        ['Co se od základu DPPO odečítá dřív?', 'Daňová ztráta, až pak dary', ['Dary, až pak daňová ztráta', 'Sleva na dani, až pak ztráta', 'Obojí až od vypočtené daně'], 'Limit darů je 10 % základu „sníženého podle § 34“, tedy už po odečtení ztráty (§ 20 odst. 8). Slevy (§ 35) snižují až daň.', 'q18'],
        ['Je zaplacená DPPO za minulý rok daňově uznatelným nákladem?', 'Ne, daň z příjmů uznatelná není', ['Ano, jako každá jiná daň', 'Ano, ale jen do výše 21 %', 'Jen když byla zaplacena včas'], '§ 25 odst. 1 písm. s) ZDP. Naopak zaplacená daň z nemovitých věcí uznatelná je (§ 24 odst. 2 písm. ch)).', 'q19'],
        ['Firma pohostila obchodní partnery v restauraci za 8 000 Kč. Jak to ovlivní základ daně?', 'Částka se přičte k zisku', ['Částka se od zisku odečte', 'Uzná se polovina, 4 000 Kč', 'Uzná se jen do 2 000 Kč'], 'Výdaje na reprezentaci (pohoštění, občerstvení, dary) jsou neuznatelné podle § 25 odst. 1 písm. t) ZDP.', 'q20'],
        ['Může mít s.r.o. jiné zdaňovací období než kalendářní rok?', 'Ano, hospodářský rok', ['Ne, vždy kalendářní rok', 'Ano, libovolné čtvrtletí', 'Jen když je v likvidaci'], '§ 21a ZDP: kalendářní rok nebo hospodářský rok, výjimečně období od rozhodného dne přeměny.', 'q21'],
        ['S.r.o. má základ daně po úpravách 1 000 000 Kč a dar 150 000 Kč. Kolik daru odečte?', '100 000 Kč', ['150 000 Kč', '2 000 Kč', '50 000 Kč'], 'Limit je 10 % ze základu sníženého o ztrátu: 10 % × 1 000 000 = 100 000 Kč (§ 20 odst. 8). Zbytek daru se neodečte.', 'q22']
      ],
      tips: [
        '<b>Postup DPPO:</b> výsledek hospodaření → + neuznatelné náklady (§ 25) → − ztráta (§ 34) → − dary max. 10 % (§ 20 odst. 8) → tisíce <b>dolů</b> → × 21 % → − slevy (§ 35).',
        '<b>FO × PO:</b> DPFO stovky dolů, 15 % a 23 %; DPPO tisíce dolů, 21 %. Dary: FO od 1 000 Kč (nebo 2 %) do 15 %, PO od 2 000 Kč do 10 %.',
        '<b>Zálohy (§ 38a):</b> do 30 000 Kč nic, do 150 000 Kč 2× 40 %, nad 150 000 Kč 4× 1/4. Vždy na stokoruny nahoru.',
        '<b>Neuznatelné si pamatuj přes „P“:</b> pokuty, penále, pohoštění, podíly na zisku a placená daň z příjmů.'
      ]
    },
    {
      id: 'p5', label: '5. Daň z přidané hodnoty',
      terms: [
        ['Osoba povinná k dani (§ 5 ZDPH)', 'Kdo samostatně uskutečňuje ekonomickou činnost (podnikatel, i spolek s podnikáním). Zaměstnanec ani běžný spotřebitel jí nejsou.', 't1'],
        ['Plátce DPH (§ 6)', 'Osoba povinná k dani se sídlem v ČR, jejíž obrat za kalendářní rok překročil 2 000 000 Kč. Plátcem je od 1. ledna dalšího roku. Registrovat se jde i dobrovolně.', 't2'],
        ['Hranice 2 536 500 Kč (§ 6 odst. 2 písm. b))', 'Když obrat v průběhu roku překročí tuto částku, je osoba plátcem hned ode dne následujícího, ne až od ledna.', 't3'],
        ['Obrat v tuzemsku (§ 4a)', 'Souhrn úplat bez daně za plnění s místem plnění v ČR. Nezahrnuje se do něj prodej dlouhodobého majetku.', 't4'],
        ['Neplátce, „osvobozená osoba“ (§ 50)', 'Osoba povinná k dani pod hranicí obratu. Její plnění jsou osvobozená v režimu pro malé podniky: DPH neúčtuje, ale ani si ji z nákupů neodečte.', 't5'],
        ['Přihláška k registraci (§ 94)', 'Podává se do 10 pracovních dnů ode dne, kdy obrat překročil hranici.', 't6'],
        ['Předmět DPH (§ 2)', 'Dodání zboží a poskytnutí služby za úplatu osobou povinnou k dani s místem plnění v ČR, pořízení zboží z jiného státu EU a dovoz zboží.', 't7'],
        ['Zdanitelné plnění (§ 2 odst. 2)', 'Plnění, které je předmětem daně a není osvobozené od daně.', 't8'],
        ['DUZP (§ 21)', 'Den uskutečnění zdanitelného plnění. U zboží den dodání, u služby den poskytnutí nebo vystavení daňového dokladu, co nastane dřív. K němu vzniká povinnost přiznat daň (§ 20a).', 't9'],
        ['Základ daně DPH (§ 36)', 'Vše, co plátce za plnění dostal nebo má dostat, bez samotné daně. Patří do něj i vedlejší výdaje (balné, doprava, pojištění).', 't10'],
        ['Sazby DPH (§ 47)', 'Základní 21 %, snížená 12 % (zboží v příloze 3, služby v příloze 2: potraviny, ubytování, jídlo v restauraci bez nápojů, hromadná doprava, vstupné).', 't11'],
        ['Daň z ceny s daní (§ 37 písm. b))', 'Daň = cena s daní − cena s daní / 1,21 (u snížené sazby / 1,12). Ne cena s daní × 21 %.', 't12'],
        ['Daň na výstupu (§ 4 odst. 1 písm. c))', 'Daň, kterou plátce uplatní ze svých zdanitelných plnění (účtuje ji odběratelům).', 't13'],
        ['Odpočet daně (§ 72)', 'Daň z přijatých plnění (daň na vstupu), která plátce použije pro svou ekonomickou činnost. Podmínkou je daňový doklad (§ 73).', 't14'],
        ['Vlastní daňová povinnost', 'Daň na výstupu je vyšší než odpočet. Rozdíl plátce zaplatí finančnímu úřadu.', 't15'],
        ['Nadměrný odpočet (§ 4 odst. 1 písm. d))', 'Odpočet je vyšší než daň na výstupu. Rozdíl správce daně plátci vrátí bez žádosti (§ 155b odst. 3 DŘ).', 't16'],
        ['Osvobození bez nároku na odpočet (§ 51)', 'Plnění bez DPH, ze kterých si plátce nesmí odečíst daň z nákupů: finanční a pojišťovací služby, nájem nemovité věci, vzdělávání, zdravotní služby, poštovní služby.', 't17'],
        ['Osvobození s nárokem na odpočet (§ 63)', 'Plnění bez DPH, u kterých si plátce daň z nákupů odečíst smí: dodání zboží do jiného státu EU, vývoz do třetí země.', 't18'],
        ['Přenesení daňové povinnosti (§ 92a)', 'Daň nepřizná dodavatel, ale odběratel, který je plátcem. Dodavatel fakturuje bez daně. Např. stavební práce (§ 92e) nebo šrot (§ 92c).', 't19'],
        ['Zdaňovací období DPH (§ 99, § 99a)', 'Kalendářní měsíc. Čtvrtletí si plátce může zvolit, když obrat za minulý rok nepřesáhl 15 000 000 Kč (ne v roce registrace a v roce po něm).', 't20'],
        ['Přiznání k DPH (§ 101, § 101a)', 'Do 25 dnů po skončení zdaňovacího období, jen elektronicky, lhůtu nejde prodloužit (§ 136 odst. 4 DŘ). Ve stejné lhůtě je daň splatná.', 't21'],
        ['Kontrolní hlášení (§ 101c až 101e)', 'Elektronický přehled vystavených a přijatých daňových dokladů pro finanční úřad. Právnická osoba ho podává každý měsíc do 25 dnů, fyzická osoba ve lhůtě pro přiznání.', 't22']
      ],
      qs: [
        ['Obrat podnikatelky v roce 2026 překročil 2 000 000 Kč, ale ne 2 536 500 Kč. Od kdy je plátcem DPH?', 'Od 1. ledna 2027', ['Ode dne po překročení', 'Od prvního dne dalšího měsíce', 'Ode dne podání přihlášky'], '§ 6 odst. 1 ZDPH. Ode dne po překročení by byla plátcem, jen kdyby obrat přesáhl 2 536 500 Kč nebo by si to sama v přihlášce zvolila (§ 6 odst. 2).', 'q1'],
        ['Obrat firmy v průběhu roku překročí 2 536 500 Kč. Od kdy je plátcem?', 'Ode dne po překročení', ['Od 1. ledna dalšího roku', 'Od prvního dne dalšího měsíce', 'Až od rozhodnutí úřadu'], '§ 6 odst. 2 písm. b) ZDPH. Do 10 pracovních dnů musí podat přihlášku k registraci (§ 94).', 'q2'],
        ['Dokdy musí podat přihlášku k registraci k DPH, když překročí hranici obratu?', 'Do 10 pracovních dnů', ['Do 25 dnů po konci měsíce', 'Do 15 dnů od konce čtvrtletí', 'Do 31. ledna dalšího roku'], '§ 94 odst. 1 ZDPH: do 10 pracovních dnů ode dne překročení částky podle § 6 odst. 1 nebo 2.', 'q3'],
        ['Jaké sazby DPH platí v roce 2026?', '21 % a 12 %', ['21 %, 15 % a 10 %', '21 % a 15 %', '20 % a 10 %'], '§ 47 odst. 1 ZDPH. Od roku 2024 jsou jen dvě sazby, dřívější 15 % a 10 % se sloučily do 12 %.', 'q4'],
        ['Které plnění má sníženou sazbu DPH 12 %?', 'Ubytování v hotelu', ['Oprava auta v servisu', 'Prodej notebooku', 'Účetní služby'], 'Ubytovací služby jsou v příloze č. 2 ZDPH (§ 47 odst. 4). Ostatní služby a zboží mají základní sazbu 21 %.', 'q5'],
        ['Co je zdanitelné plnění?', 'Předmět daně, který není osvobozený', ['Každý příjem plátce DPH', 'Jen dovoz zboží ze třetích zemí', 'Plnění osvobozené s nárokem'], '§ 2 odst. 2 ZDPH. Předmět daně vymezuje § 2 odst. 1, osvobození § 50 až 71l.', 'q6'],
        ['Kdy je při dodání zboží den uskutečnění zdanitelného plnění?', 'Dnem dodání zboží', ['Dnem zaplacení faktury', 'Dnem přijetí objednávky', 'Posledním dnem měsíce'], '§ 21 odst. 1 ZDPH. Pokud odběratel zaplatí předem, vzniká povinnost přiznat daň už ke dni přijetí platby (§ 20a odst. 2).', 'q7'],
        ['Služba byla poskytnuta 20. 3., daňový doklad vystaven už 15. 3. Kdy je DUZP?', '15. 3.', ['20. 3.', '31. 3.', 'Den zaplacení'], '§ 21 odst. 3 ZDPH: dnem poskytnutí služby nebo vystavení daňového dokladu, podle toho, co nastane dřív.', 'q8'],
        ['Cena bez DPH je 10 000 Kč, sazba 21 %. Kolik je DPH?', '2 100 Kč', ['1 735,54 Kč', '12 100 Kč', '1 200 Kč'], '§ 37 písm. a) ZDPH: základ × sazba = 10 000 × 0,21. 12 100 Kč je cena s daní.', 'q9'],
        ['Cena s DPH 21 % je 12 100 Kč. Kolik DPH v ní je?', '2 100 Kč', ['2 541 Kč', '1 210 Kč', '1 452 Kč'], '§ 37 písm. b) ZDPH: 12 100 − 12 100 / 1,21 = 12 100 − 10 000 = 2 100 Kč. 2 541 Kč by vyšlo chybně z 12 100 × 0,21.', 'q10'],
        ['Daň na výstupu je 50 000 Kč, odpočet 80 000 Kč. Co z toho plyne?', 'Nadměrný odpočet 30 000 Kč', ['Doplatek daně 30 000 Kč', 'Nadměrný odpočet 130 000 Kč', 'Převede se do přiznání k DPPO'], '§ 4 odst. 1 písm. d) ZDPH: odpočet vyšší než daň na výstupu je nadměrný odpočet a finanční úřad ho vrátí (§ 155b odst. 3 DŘ).', 'q11'],
        ['Co potřebuje plátce, aby si mohl odečíst DPH z nákupu?', 'Daňový doklad a použití pro podnikání', ['Zaplatit fakturu do 30 dnů od nákupu', 'Být plátcem aspoň jeden celý rok', 'Obrat za minulý rok aspoň 2 mil. Kč'], 'Nárok vzniká u plnění použitého pro ekonomickou činnost (§ 72 odst. 1), uplatnit ho jde s daňovým dokladem (§ 73 odst. 1 písm. a)).', 'q12'],
        ['Dokdy podá plátce s měsíčním zdaňovacím obdobím přiznání k DPH za březen?', 'Do 25. dubna', ['Do 31. března', 'Do 15. dubna', 'Do 30. dubna'], 'Do 25 dnů po skončení zdaňovacího období (§ 136 odst. 4 DŘ), jen elektronicky (§ 101a ZDPH). Daň je splatná ve stejné lhůtě.', 'q13'],
        ['Kdy si plátce může zvolit čtvrtletní zdaňovací období?', 'Obrat za minulý rok do 15 mil. Kč', ['Obrat za minulý rok do 2 mil. Kč', 'Kdykoli, jen to oznámí', 'Jen v prvním roce registrace'], '§ 99a odst. 1 ZDPH. Navíc nesmí být nespolehlivý plátce ani skupina a v roce registrace a v roce po něm čtvrtletí zvolit nejde (§ 99a odst. 3).', 'q14'],
        ['Stavební firma provede stavební práce (CZ-CPA 41–43) pro jiného plátce. Kdo přizná DPH?', 'Odběratel, přenesení daň. povinnosti', ['Dodavatel, jako u běžné faktury', 'Oba, každý polovinu daně', 'Nikdo, práce jsou osvobozené'], '§ 92e a § 92a ZDPH: dodavatel fakturuje bez daně a daň přizná odběratel-plátce. Ten si ji zároveň může odečíst.', 'q15'],
        ['Které plnění je osvobozené od DPH bez nároku na odpočet?', 'Poskytnutí úvěru bankou', ['Vývoz zboží do Číny', 'Prodej pečiva v obchodě', 'Oprava střechy'], 'Finanční činnosti (§ 54) patří mezi plnění osvobozená bez nároku na odpočet (§ 51). Vývoz je osvobozený s nárokem (§ 66).', 'q16'],
        ['Neplátce DPH koupí stroj za 121 000 Kč včetně DPH. Může si DPH odečíst?', 'Ne, nárok na odpočet má jen plátce', ['Ano, celých 21 000 Kč v přiznání', 'Ano, ale až když stroj dál prodá', 'Ano, ale jen polovinu té daně'], '§ 72 odst. 1 ZDPH začíná slovy „Plátce je oprávněn…“. Pro neplátce je DPH součástí ceny.', 'q17'],
        ['Jaké je základní zdaňovací období DPH?', 'Kalendářní měsíc', ['Kalendářní rok', 'Kalendářní čtvrtletí', 'Hospodářský rok'], '§ 99 ZDPH. Čtvrtletí jde zvolit jen za podmínek § 99a.', 'q18'],
        ['Co se nezapočítává do obratu pro povinnou registraci k DPH?', 'Prodej dlouhodobého majetku', ['Tržby za služby v ČR', 'Tržby za prodané zboží v ČR', 'Nájem bytu podnikatelem'], '§ 4a odst. 3 ZDPH, pokud prodej majetku není běžnou součástí činnosti. Nájem nemovité věci se do obratu počítá (§ 4a odst. 1 písm. c)).', 'q19'],
        ['Plátce prodá zboží za 30 000 Kč bez daně a k tomu účtuje dopravu 2 000 Kč. Jaký je základ daně?', '32 000 Kč', ['30 000 Kč', '38 720 Kč', '2 000 Kč'], 'Vedlejší výdaje (balení, přeprava, pojištění) patří do základu daně (§ 36 odst. 3 písm. b) a odst. 4 ZDPH). 38 720 Kč je cena s daní.', 'q20'],
        ['Odběratel zaplatí zálohu předem, zboží dostane za měsíc. Kdy vzniká povinnost přiznat daň ze zálohy?', 'Ke dni přijetí zálohy', ['Ke dni dodání zboží', 'Ke konci kalendářního roku', 'U záloh nikdy'], '§ 20a odst. 2 ZDPH, pokud je plnění v tu chvíli známé dostatečně určitě (zboží, sazba, místo plnění).', 'q21'],
        ['Lze lhůtu pro podání přiznání k DPH prodloužit?', 'Ne, nejde to', ['Ano, o měsíc přes daňového poradce', 'Ano, o 3 měsíce při podání elektronicky', 'Ano, na žádost bez udání důvodu'], '§ 136 odst. 4 daňového řádu: u zdaňovacího období kratšího než rok je to 25 dnů a lhůtu nelze prodloužit.', 'q22'],
        ['Jak často podává kontrolní hlášení plátce, který je právnickou osobou?', 'Každý měsíc do 25 dnů', ['Jednou za čtvrtletí', 'Jednou ročně s přiznáním', 'Jen když ho úřad vyzve'], '§ 101e odst. 1 ZDPH, i když má čtvrtletní zdaňovací období. Fyzická osoba ho podává ve lhůtě pro přiznání (§ 101e odst. 2).', 'q23'],
        ['Daň na výstupu je 84 000 Kč, odpočet 61 500 Kč. Co z toho plyne?', 'Vlastní daňová povinnost 22 500 Kč', ['Nadměrný odpočet 22 500 Kč', 'Vlastní daňová povinnost 145 500 Kč', 'Nadměrný odpočet 61 500 Kč'], 'Výstup − odpočet = 84 000 − 61 500 = 22 500 Kč > 0, plátce ji zaplatí do 25 dnů po skončení období (§ 135 odst. 3 DŘ).', 'q24'],
        ['Plátce pohostil obchodní partnery v restauraci. Může si odečíst DPH z účtu?', 'Ne, reprezentace nárok nezakládá', ['Ano, v plné výši', 'Ano, ale jen ze sazby 12 %', 'Ano, když platil kartou firmy'], '§ 72 odst. 6 ZDPH: u plnění pro reprezentaci, která není uznatelným výdajem podle ZDP (§ 25 odst. 1 písm. t)), nárok na odpočet není.', 'q25']
      ],
      tips: [
        '<b>Plátce:</b> obrat za rok nad 2 000 000 Kč → plátce od 1. ledna. Nad 2 536 500 Kč → plátce hned další den. Přihláška do 10 pracovních dnů.',
        '<b>DPH z ceny s daní:</b> neděl a nenásob 21 %. Daň = cena − cena / 1,21 (u 12 % / 1,12).',
        '<b>Výsledek přiznání:</b> výstup − odpočet. Kladný = vlastní daňová povinnost (platíš), záporný = nadměrný odpočet (stát vrací).',
        '<b>Osvobozená plnění:</b> „bez nároku“ (banka, pojišťovna, nájem, škola, lékař) a „s nárokem“ (vývoz, dodání do EU). Jen u druhých si odečteš daň z nákupů.',
        '<b>Lhůty:</b> přiznání a platba do 25 dnů po skončení měsíce (čtvrtletí), jen elektronicky a bez prodloužení.'
      ]
    },
    {
      id: 'p6', label: '6. Jak se vyznat v zákonech',
      terms: [
        ['Sbírka zákonů', 'Úřední sbírka, ve které se zákony vyhlašují. Zákon se cituje číslem a rokem, např. zákon č. 586/1992 Sb.', 't1'],
        ['e-Sbírka', 'Elektronická Sbírka zákonů zdarma na e-sbirka.gov.cz. Najdeš v ní zákon i jeho úplné znění k vybranému dni.', 't2'],
        ['Novela', 'Zákon, který mění jiný zákon („…kterým se mění zákon o daních z příjmů“). Jeho změny se vpisují do původního zákona.', 't3'],
        ['Úplné znění', 'Text zákona se všemi novelami zapracovanými ke konkrétnímu dni. Pro daně za rok 2026 se čte znění k 1. 1. 2026.', 't4'],
        ['Platnost a účinnost', 'Platný je zákon dnem vyhlášení ve Sbírce. Postupuje se podle něj až ode dne účinnosti, ten bývá pozdější.', 't5'],
        ['Paragraf (§)', 'Základní článek zákona. Nové paragrafy vložené novelou dostanou písmeno (§ 35ba, § 38a), aby se ostatní nemusely přečíslovat.', 't6'],
        ['Odstavec a písmeno', 'Odstavec je číslo v závorce (1), cituje se „odst.“. Písmeno a) se cituje „písm.“, číslovaný bod uvnitř písmene „bod“.', 't7'],
        ['Citace ustanovení', 'Např. § 15 odst. 1 písm. a) ZDP. Čte se od největší části k nejmenší: paragraf 15, v něm odstavec 1, v něm písmeno a), zkratka na konci říká zákon.', 't8'],
        ['Části, hlavy, díly, oddíly', 'Nadpisy, které seskupují paragrafy. Např. ZDP: část první DPFO (§ 2–16b), část druhá DPPO (§ 17–21a), část třetí společná ustanovení.', 't9'],
        ['Poznámka pod čarou', 'Odkaz na jiný předpis nebo směrnici EU. Není závazná, jen pomáhá najít souvislosti.', 't10'],
        ['Přechodná ustanovení', 'Říkají, podle kterého znění se postupuje u starších období. Často jsou jen v novele (čl. II), ne v úplném znění.', 't11'],
        ['Příloha zákona', 'Tabulky a seznamy na konci zákona: výše silniční daně, seznam zboží a služeb se sníženou sazbou DPH.', 't12'],
        ['Hmotné a procesní právo', 'Hmotné zákony říkají, co a kolik se daní (ZDP, ZDPH, ZDNV, silniční). Procesní daňový řád říká, jak se daň spravuje: lhůty, splatnost, zaokrouhlení.', 't13'],
        ['Daňový řád (č. 280/2009 Sb.)', 'Obecný procesní předpis pro všechny daně. Použije se, když zvláštní zákon správu daně neupravuje jinak (§ 4 DŘ).', 't14'],
        ['Zkratky zákonů', 'ZDP = o daních z příjmů (586/1992 Sb.), ZDPH = o DPH (235/2004 Sb.), ZDNV = o dani z nemovitých věcí (338/1992 Sb.), zákon o dani silniční (16/1993 Sb.), DŘ = daňový řád (280/2009 Sb.).', 't15'],
        ['„Ve znění pozdějších předpisů“', 'Dovětek za citací zákona. Říká, že zákon byl novelizovaný a myslí se jeho aktuální znění.', 't16']
      ],
      qs: [
        ['V kterém paragrafu ZDP najdeš sazbu DPFO 15 % a 23 %?', '§ 16', ['§ 15', '§ 21', '§ 35ba'], '§ 16 Sazba daně. § 15 jsou nezdanitelné části základu, § 21 sazba DPPO, § 35ba slevy na dani.', 'q1'],
        ['V kterém paragrafu ZDP najdeš základní slevu na poplatníka 30 840 Kč?', '§ 35ba', ['§ 35c', '§ 15', '§ 16'], '§ 35ba Slevy na dani pro poplatníky DPFO (poplatník, invalidita, ZTP/P). § 35c je zvýhodnění na děti.', 'q2'],
        ['Kde v ZDP najdeš daňové zvýhodnění na děti a daňový bonus?', '§ 35c', ['§ 35ba', '§ 35bb', '§ 6'], '§ 35c: částky na děti, bonus aspoň 100 Kč a 6× minimální mzda. § 35bb je sleva na manžela.', 'q3'],
        ['Kde v ZDP najdeš odpočet darů a úroků z hypotéky u fyzických osob?', '§ 15', ['§ 20', '§ 35', '§ 24'], '§ 15 Nezdanitelná část základu daně. Dary u právnických osob jsou v § 20 odst. 8.', 'q4'],
        ['V kterém paragrafu ZDP najdeš sazbu DPPO 21 %?', '§ 21', ['§ 16', '§ 20', '§ 23'], '§ 21 Sazba a výpočet daně, odst. 1. § 20 je základ daně a položky snižující základ, § 23 úpravy výsledku hospodaření.', 'q5'],
        ['Kde v ZDP najdeš výčet daňově neuznatelných nákladů?', '§ 25', ['§ 24', '§ 23', '§ 34'], '§ 25 odst. 1 (pokuty, reprezentace, účetní odpisy…). Uznatelné výdaje jsou v § 24, odčitatelné položky v § 34.', 'q6'],
        ['Kde v ZDP najdeš, co se přičítá a odečítá od výsledku hospodaření?', '§ 23', ['§ 20', '§ 25', '§ 21'], '§ 23 odst. 3: písm. a) zvyšuje, písm. b) snižuje, písm. c) lze snížit.', 'q7'],
        ['Kde v ZDP najdeš uplatnění daňové ztráty z minulých let?', '§ 34', ['§ 15', '§ 38a', '§ 24'], '§ 34 Položky odčitatelné od základu daně, odst. 1. Správa ztráty je v § 38n.', 'q8'],
        ['Kde v ZDP najdeš odpočet darů u právnických osob?', '§ 20 odst. 8', ['§ 15 odst. 1', '§ 25 odst. 1', '§ 34 odst. 4'], '§ 20 odst. 8: aspoň 2 000 Kč, nejvýš 10 %. § 15 odst. 1 jsou dary fyzických osob, § 34 odst. 4 odpočet na výzkum a vzdělávání.', 'q9'],
        ['Kde v ZDP najdeš zálohy na daň u firem a podnikatelů?', '§ 38a', ['§ 38h', '§ 38g', '§ 21a'], '§ 38a Zálohy. § 38h jsou zálohy ze mzdy, § 38g přiznání k DPFO, § 21a zdaňovací období DPPO.', 'q10'],
        ['Kde v ZDP najdeš výpočet měsíční zálohy na daň ze mzdy?', '§ 38h', ['§ 38a', '§ 6', '§ 38k'], '§ 38h: základ na stokoruny nahoru, 15 %, slevy podle prohlášení. § 38k upravuje prohlášení k dani.', 'q11'],
        ['Kde v ZDP najdeš výdaje procentem z příjmů (80 %, 60 %, 40 %)?', '§ 7 odst. 7', ['§ 6 odst. 4', '§ 13 odst. 3', '§ 24 odst. 2'], '§ 7 odst. 7 i s horními limity (80 % nejvýš 1 600 000 Kč). § 6 odst. 4 je srážková daň, § 13 odst. 3 spolupracující manžel.', 'q12'],
        ['Kde v ZDP najdeš příjmy ze závislé činnosti (mzda, DPP)?', '§ 6', ['§ 7', '§ 8', '§ 10'], '§ 6 závislá činnost, § 7 samostatná činnost, § 8 kapitálový majetek, § 9 nájem, § 10 ostatní příjmy.', 'q13'],
        ['Kde v ZDP najdeš převod příjmů na spolupracujícího manžela?', '§ 13', ['§ 12', '§ 15', '§ 7'], '§ 13 Příjmy a výdaje spolupracujících osob, odst. 3: manžel nejvýš 50 % a 540 000 Kč.', 'q14'],
        ['Kde v ZDP najdeš slevu na manžela?', '§ 35bb', ['§ 35ba', '§ 35c', '§ 13'], '§ 35bb: 24 840 Kč, příjem manžela do 68 000 Kč a dítě do 3 let.', 'q15'],
        ['Kde v ZDP najdeš osvobozené příjmy fyzických osob (třeba stipendium)?', '§ 4', ['§ 3', '§ 19', '§ 15'], '§ 4 Osvobození od daně. § 3 je předmět DPFO, § 19 osvobození u právnických osob.', 'q16'],
        ['V kterém paragrafu ZDPH najdeš sazby 21 % a 12 %?', '§ 47', ['§ 37', '§ 36', '§ 21'], '§ 47 Sazby daně. Seznamy pro sníženou sazbu jsou v přílohách č. 2 (služby) a č. 3 (zboží).', 'q17'],
        ['Kde v ZDPH najdeš, kdo je plátce a hranici obratu 2 000 000 Kč?', '§ 6', ['§ 5', '§ 94', '§ 4a'], '§ 6 Plátci. § 5 je osoba povinná k dani, § 4a co se počítá do obratu, § 94 přihláška k registraci.', 'q18'],
        ['Kde v ZDPH najdeš den uskutečnění zdanitelného plnění?', '§ 21', ['§ 20a', '§ 26', '§ 99'], '§ 21. § 20a říká, že ke DUZP vzniká povinnost přiznat daň, § 26 je daňový doklad, § 99 zdaňovací období.', 'q19'],
        ['Kde v ZDPH najdeš, co patří do základu daně?', '§ 36', ['§ 37', '§ 47', '§ 72'], '§ 36 Základ daně. Výpočet daně (i z ceny s daní) je v § 37.', 'q20'],
        ['Kde v ZDPH najdeš výpočet daně z ceny včetně daně?', '§ 37', ['§ 36', '§ 47', '§ 4'], '§ 37 písm. b): cena s daní − cena s daní / 1,21 (1,12).', 'q21'],
        ['Kde v ZDPH najdeš nárok na odpočet daně?', '§ 72', ['§ 51', '§ 92a', '§ 101'], '§ 72 nárok, § 73 podmínky (daňový doklad). § 51 jsou plnění osvobozená bez nároku na odpočet.', 'q22'],
        ['Kde v ZDPH začíná režim přenesení daňové povinnosti?', '§ 92a', ['§ 72', '§ 56a', '§ 6'], '§ 92a základní ustanovení, § 92b až 92g jednotlivé případy (zlato, šrot, nemovitost, stavební práce).', 'q23'],
        ['Kde v ZDPH najdeš měsíční a čtvrtletní zdaňovací období?', '§ 99 a 99a', ['§ 101 a 101a', '§ 94 a 94a', '§ 47 a 47a'], '§ 99 kalendářní měsíc, § 99a změna na čtvrtletí. § 101 je přiznání, § 94 registrace.', 'q24'],
        ['Kde v ZDPH najdeš výčet plnění osvobozených bez nároku na odpočet?', '§ 51', ['§ 63', '§ 72', '§ 50'], '§ 51 s odkazy na § 52 až 62. Osvobození s nárokem je v § 63, režim pro malé podniky v § 50.', 'q25'],
        ['V kterém paragrafu ZDNV najdeš sazby daně z pozemků?', '§ 6', ['§ 11', '§ 5', '§ 12'], 'Daň z pozemků je v části druhé (§ 2–6), sazby v § 6. Daň ze staveb je v části třetí (§ 7–11a), sazby v § 11.', 'q26'],
        ['V kterém paragrafu ZDNV najdeš sazby daně ze staveb a jednotek?', '§ 11', ['§ 6', '§ 10', '§ 15'], '§ 11, včetně 1,40 Kč za podlaží a koeficientů podle počtu obyvatel. § 10 je základ daně.', 'q27'],
        ['Kde v ZDNV najdeš splatnost daně do 31. 5. a 30. 11.?', '§ 15', ['§ 13a', '§ 12', '§ 11'], '§ 15 Placení daně. § 13a je daňové přiznání do 31. ledna.', 'q28'],
        ['Kde v ZDNV najdeš daňové přiznání do 31. ledna?', '§ 13a', ['§ 15', '§ 2', '§ 12'], '§ 13a odst. 1. Přiznání se nepodává, když se proti předchozímu roku nic nezměnilo.', 'q29'],
        ['Kde v ZDNV najdeš místní koeficient obce?', '§ 12', ['§ 11f', '§ 6', '§ 10'], '§ 12: 0,5 až 5,0. § 11f je inflační koeficient.', 'q30'],
        ['Kde v zákoně o dani silniční najdeš, která vozidla jsou zdanitelná?', '§ 2', ['§ 3', '§ 4', '§ 5'], '§ 2 Předmět daně (N2, N3, O3, O4). § 3 osvobození, § 4 poplatníci, § 5 výše daně.', 'q31'],
        ['Kde v zákoně o dani silniční najdeš osvobozená vozidla (modré světlo)?', '§ 3', ['§ 2', '§ 12', '§ 15'], '§ 3 Osvobození od daně. § 12 je sleva za kombinovanou dopravu, § 15 přiznání.', 'q32'],
        ['Kde v zákoně o dani silniční najdeš výši daně podle hmotnosti a náprav?', 'V příloze zákona', ['V § 12', 'V § 16a', 'Ve vyhlášce MF'], '§ 5 odst. 1 odkazuje na přílohu: tabulky I (nákladní auta), II (tahače) a III (přípojná vozidla).', 'q33'],
        ['V kterém předpisu najdeš lhůtu 3 měsíce pro podání ročního přiznání?', 'Daňový řád', ['Zákon o daních z příjmů', 'Zákon o DPH', 'Zákon o účetnictví'], '§ 136 daňového řádu: 3 měsíce, elektronicky 4, s poradcem nebo auditem 6. ZDP v § 38g a § 38m říká jen, kdo přiznání podává.', 'q34'],
        ['Kde je pravidlo, že se daň zaokrouhluje na celé koruny nahoru?', '§ 146 daňového řádu', ['§ 16 zákona o daních z příjmů', '§ 37 zákona o DPH', '§ 11c zákona o dani z nem. věcí'], '§ 146 DŘ: daň na koruny nahoru, záloha na stokoruny nahoru. Zvláštní zákony mají vlastní pravidla pro základ (ZDP na stovky nebo tisíce dolů).', 'q35'],
        ['Co znamená citace „§ 35ba odst. 1 písm. e)“?', 'Paragraf 35ba, odstavec 1, písmeno e)', ['Paragraf 35, odstavec ba, bod 1e', 'Paragraf 35b, odstavec a1, písm. e)', 'Paragraf 35, písmeno b, odstavec 1'], '„ba“ je součást čísla paragrafu (vložený novelou mezi § 35b a § 35c). Pak následuje odstavec a písmeno.', 'q36'],
        ['Co je novela zákona?', 'Zákon, který mění jiný zákon', ['Úplné znění k určitému dni', 'Komentář k zákonu od odborníka', 'Vyhláška ministerstva'], 'Novela mění text původního zákona. Úplné znění pak ukazuje zákon i se změnami k určitému dni.', 'q37'],
        ['Kde najdeš zdarma úřední text zákona v úplném znění k 1. 1. 2026?', 'V e-Sbírce', ['Jen v placeném komentáři', 'V Obchodním věstníku', 'Na webu ČNB'], 'e-Sbírka (e-sbirka.gov.cz) je elektronická Sbírka zákonů. Umí zobrazit znění k libovolnému dni.', 'q38'],
        ['Proč má ZDP paragrafy jako § 35ba nebo § 38lk?', 'Novely je vložily bez přečíslování', ['Jde o tiskovou chybu ve Sbírce', 'Jsou to už zrušené paragrafy', 'Platí jen pro daňové nerezidenty'], 'Při vložení nového paragrafu se ostatní nepřečíslují, aby citace v jiných předpisech pořád seděly.', 'q39'],
        ['Je poznámka pod čarou v zákoně závazná?', 'Ne, je jen informativní', ['Ano, stejně jako paragraf', 'Ano, ale jen pro úřady', 'Jen když odkazuje na EU'], 'Poznámky pod čarou jen odkazují na související předpisy. Závazný je text paragrafů a příloh.', 'q40'],
        ['Od kdy se podle nového zákona postupuje?', 'Ode dne jeho účinnosti', ['Ode dne platnosti', 'Ode dne schválení ve sněmovně', 'Ode dne podpisu prezidenta'], 'Platnost nastává vyhlášením ve Sbírce, účinnost bývá pozdější. Např. § 42 ZDP se jmenuje „Účinnost“.', 'q41'],
        ['Který předpis je procesní, ne hmotněprávní?', 'Daňový řád', ['Zákon o daních z příjmů', 'Zákon o DPH', 'Zákon o dani silniční'], 'Daňový řád upravuje správu daní (lhůty, splatnost, zaokrouhlení). Ostatní zákony říkají, co se daní, kdo platí a kolik.', 'q42'],
        ['Novela změnila zákon od roku 2026. Kde zjistíš, jak postupovat za rok 2025?', 'V přechodných ustanoveních novely', ['V poznámce pod čarou u paragrafu', 'V příloze na konci zákona', 'V úvodním § 1 původního zákona'], 'Přechodná ustanovení bývají v samotné novele (např. čl. II) a v úplném znění zákona je nemusíš vidět.', 'q43'],
        ['Co znamená dovětek „ve znění pozdějších předpisů“?', 'Zákon byl novelizovaný', ['Zákon byl zrušený', 'Zákon ještě neplatí', 'Jde o návrh zákona'], 'Myslí se aktuální znění se všemi novelami.', 'q44']
      ],
      tips: [
        '<b>Na písemku i zkoušku</b> smíš mít daňové zákony, ale bez komentářů, příkladů, záložek a poznámek. Rychlost hledání je tvoje tajná zbraň.',
        '<b>Kostra každé daně:</b> předmět → poplatník → osvobození → základ → sazba → slevy → přiznání a placení. Zákony jdou zhruba v tomhle pořadí.',
        '<b>Při hledání jdi od největšího:</b> nejdřív §, v něm odstavec (1), v něm písmeno a). A dočti odstavec do konce, výjimky („to neplatí…“) bývají až na konci.',
        '<b>Daňový řád</b> = lhůty a zaokrouhlení pro všechny daně: § 135 splatnost, § 136 přiznání, § 146 zaokrouhlení.',
        '<b>e-Sbírka:</b> u zákona si vyber znění k 1. 1. 2026 (daně za rok 2026).'
      ]
    }
  ],
  lessons: [
    {
      id: 'l1', topic: 'p3', title: 'Daň ze mzdy krok za krokem', min: 8,
      warm: ['p1.q3', 'p1.q1'],
      steps: [
        { h: 'Kdo a co se daní', html: '<p>DPFO platí <b>rezident</b> (bydliště v ČR nebo pobyt přes 183 dní) ze všech příjmů, i ze zahraničí. <b>Nerezident</b> jen z příjmů ze zdrojů v ČR. Pobyt kvůli studiu nebo léčení se nepočítá.</p><p>Zdaňovacím obdobím je <b>kalendářní rok</b>. Příjmy se dělí do pěti <b>dílčích základů</b>: závislá činnost (§ 6), samostatná činnost (§ 7), kapitálový majetek (§ 8), nájem (§ 9) a ostatní (§ 10).</p>', check: 'q2' },
        { h: 'Od příjmů k dani', html: '<p>Souhrn dílčích základů = <b>základ daně</b>. Od něj odečteš <b>nezdanitelné části</b> (§ 15: dary, úroky z hypotéky, penzijní spoření, životní pojištění) a odčitatelné položky (§ 34: daňová ztráta).</p><p>Výsledek zaokrouhlíš na <b>celé stovky dolů</b> a vynásobíš sazbou <b>15 %</b> (z části nad 36násobek průměrné mzdy <b>23 %</b>).</p><p>Pozor: ztrátu z podnikání nebo nájmu nesmíš odečíst od příjmů ze zaměstnání.</p>', check: 'q4' },
        { h: 'Slevy a děti', html: '<p>Z daně odečteš <b>slevy</b>: na poplatníka <b>30 840 Kč</b> ročně (2 570 Kč měsíčně), na manžela 24 840 Kč (příjem pod 68 000 Kč a dítě do 3 let). Slevy jdou <b>nejvýš do nuly</b>.</p><p>Pak <b>daňové zvýhodnění na děti</b>: 15 204 Kč na první, 22 320 Kč na druhé, 27 840 Kč na třetí a další. Když přesáhne daň, vznikne <b>daňový bonus</b> (aspoň 100 Kč a příjmy z § 6 a § 7 aspoň 134 400 Kč za rok).</p>', check: 'q12' },
        { h: 'Měsíční záloha a čistá mzda', html: '<p>Zaměstnavatel je <b>plátce</b>: každý měsíc srazí zálohu na daň. Hrubou mzdu zaokrouhlí na <b>stovky nahoru</b>, vynásobí 15 % a odečte měsíční slevy, ale jen když jsi podepsala <b>prohlášení k dani</b>.</p><p>Ze mzdy se strhává i pojistné: <b>zdravotní 4,5 %</b> a <b>sociální 7,1 %</b>. Čistá mzda = hrubá − ZP − SP − záloha.</p>' },
        { h: 'Řešený příklad', html: '<p>Hrubá mzda <b>48 000 Kč</b>, prohlášení podepsané, dvě děti.</p><p><b>1.</b> Základ zálohy: 48 000 Kč (stovky nahoru, už je zaokrouhlený).<br><b>2.</b> Daň 15 %: 48 000 × 0,15 = 7 200 Kč.<br><b>3.</b> Sleva na poplatníka: 7 200 − 2 570 = 4 630 Kč.<br><b>4.</b> Děti: 1 267 + 1 860 = 3 127 Kč, záloha = 4 630 − 3 127 = <b>1 503 Kč</b>.<br><b>5.</b> ZP 4,5 % = 2 160 Kč, SP 7,1 % = 3 408 Kč.<br><b>6.</b> Čistá mzda = 48 000 − 2 160 − 3 408 − 1 503 = <b>40 929 Kč</b>.</p><p>Bez prohlášení by záloha byla celých 7 200 Kč. Zkus si to spočítat sama v režimu Počítej.</p>' },
        { h: 'Dohoda o provedení práce', html: '<p>U <b>DPP pod 12 000 Kč</b> měsíčně bez prohlášení se platí <b>srážková daň 15 %</b> přímo z odměny, zaokrouhluje se na <b>koruny dolů</b> a <b>pojistné se neplatí</b>. Z odměny 5 000 Kč se srazí 750 Kč a vyplatí se 4 250 Kč.</p><p>U dohody o pracovní činnosti se naopak počítá záloha a platí se i pojistné.</p>' }
      ],
      quiz: ['q1', 'q5', 'q6', 'q8', 'q9', 'q10', 'q11', 'q13', 'q14', 'q15']
    },
    {
      id: 'l2', topic: 'p1', title: 'Co je daň a kdo platí silniční', min: 7,
      steps: [
        { h: 'Co je daň', html: '<p><b>Daň</b> je povinná, nenávratná a zákonem určená platba do veřejného rozpočtu. Je <b>neúčelová</b> a <b>neekvivalentní</b>: za zaplacenou daň nedostaneš přímou protihodnotu.</p><p><b>Poplatek</b> je naopak protihodnota za službu veřejného sektoru: účelový, dobrovolný a nepravidelný. <b>Půjčka</b> je návratná, <b>dar</b> dobrovolný.</p>', check: 'q2' },
        { h: 'Kdo platí a z čeho', html: '<p><b>Poplatník</b> je ten, jehož příjem nebo majetek je dani podroben. <b>Plátce</b> daň vypočítá, srazí a odvede. U daně ze mzdy je plátcem zaměstnavatel a poplatníkem zaměstnanec.</p><p><b>Základ daně</b> je předmět daně v penězích nebo ve fyzických jednotkách. <b>Odpočty</b> snižují základ, <b>slevy</b> až vypočtenou daň.</p>', check: 'q1' },
        { h: 'Jak se daně třídí', html: '<p>U <b>přímých</b> daní se předpokládá, že je nejde přesunout na jiného (DPFO, DPPO, daň z nemovitých věcí). <b>Nepřímé</b> se platí v cenách zboží a služeb (DPH, spotřební daně, cla): poplatníkem je konečný spotřebitel, plátcem výrobce, obchod nebo dovozce.</p><p>Podle sazby: <b>specifické</b> mají základ ve fyzických jednotkách (litr alkoholu), <b>ad valorem</b> v penězích. Podle adresnosti: <b>osobní</b> zohledňují platební schopnost (DPFO), <b>in rem</b> ne.</p>', check: 'q6' },
        { h: 'Daň silniční od roku 2022', html: '<p>Předmětem je <b>zdanitelné vozidlo</b>: nákladní auta <b>N2 a N3</b> a jejich přípojná vozidla <b>O3 a O4</b> zapsaná v registru v ČR. Osobní auta, autobusy a malé dodávky N1 zdanitelné nejsou.</p><p>N2 pod 12 tun je zdanitelné, ale má <b>nulovou sazbu</b>. Zdanitelná nejsou ani vozidla vyřazená z provozu, veteráni se zvláštní značkou, autojeřáby a návěsy.</p>', check: 'q8' },
        { h: 'Řešený příklad: vozový park', html: '<p>Firma vlastní tato vozidla. Projdi je jako na cvičení:</p><p><b>Osobní auto M1</b> → není zdanitelné vozidlo.<br><b>Nákladní auto N1, 3,5 t</b> → není zdanitelné.<br><b>Nákladní auto N2, 11 500 kg</b> → zdanitelné, ale pod 12 tun má nulovou sazbu.<br><b>Traktor a motocykl</b> → nejsou kategorie N ani O, dani nepodléhají.<br><b>Tahač přívěsů N3, 39 t, 3 nápravy</b> → platí daň podle hmotnosti soupravy.<br><b>Přívěs O4, 16 t, jezdí s tímto tahačem</b> → osvobozený, daň se platí jen za tahač.</p><p>Do přiznání půjde tahač a k němu přívěs jako osvobozené vozidlo: uvádí se i osvobozené vozidlo, ze kterého by jinak daň byla (přívěs od 12 t by platil 3 600 Kč). N2 s nulovou sazbou se neuvádí. Výši daně najdeš v příloze zákona o dani silniční.</p>', check: 'q11' },
        { h: 'Poplatník a přiznání', html: '<p>Poplatníkem je <b>provozovatel</b> zapsaný v registru vozidel. Zdaňovacím obdobím je kalendářní rok a od roku 2022 se neplatí zálohy.</p><p>Přiznání se podává jen <b>elektronicky do 31. ledna</b> následujícího roku a ve stejné lhůtě je daň splatná. Daň pod 100 Kč se nepředepíše a neplatí.</p>', check: 'q12' }
      ],
      quiz: ['q3', 'q4', 'q5', 'q9', 'q10', 'q13', 'q14']
    },
    {
      id: 'l3', topic: 'p2', title: 'Daň z pozemků, staveb a bytů', min: 8,
      warm: ['p1.q6', 'p1.q3'],
      steps: [
        { h: 'Co je nemovitá věc', html: '<p>Podle § 498 OZ jsou nemovité věci <b>pozemky</b> a <b>podzemní stavby</b> se samostatným účelem (metro, vinný sklep). Stavba na pozemku je jeho součástí, <b>liniové stavby</b> (vodovody, vedení) ne. <b>Jednotka</b>, tedy byt i s podílem na společných částech domu, je také nemovitá věc.</p><p>Daň z nemovitých věcí = <b>daň z pozemků</b> + <b>daň ze staveb a jednotek</b>.</p>', check: 'q6' },
        { h: 'Co se daní a kdo platí', html: '<p>Daní se pozemky evidované v katastru. <b>Nedaní</b> se pozemky pod zdanitelnými stavbami, vodní plochy, ochranné lesy a pozemky pro obranu státu. Ze staveb se daní budovy, inženýrské stavby a jednotky.</p><p>Poplatníkem je <b>vlastník</b>. U pozemků evidovaných zjednodušeně je to nájemce nebo pachtýř, a když vlastník není znám, uživatel.</p>', check: 'q2' },
        { h: 'Základ a sazba', html: '<p><b>Pozemky:</b> u zemědělských je základem výměra × průměrná cena z vyhlášky (orná půda, zahrady 1,35 %), u stavebních výměra v m² (3,50 Kč/m² × koeficient podle počtu obyvatel 1,0 až 4,5).</p><p><b>Stavby:</b> základem je zastavěná plocha k 1. lednu, u jednotek podlahová plocha × 1,22 nebo 1,20. Sazby: obytné domy 3,50 Kč/m², rekreace 11, garáž 14,50, podnikání v průmyslu a ostatní podnikání 18 Kč/m² (zemědělská prvovýroba 3,50). Za každé další nadzemní podlaží se přičte 1,40 Kč/m²: u obytných a rekreačních budov a garáží, když přesahuje 2/3 zastavěné plochy, u staveb pro podnikání už nad 1/3 (§ 11 odst. 2 ZDNV, přednáška uvádí jen „1/3 nebo 2/3“).</p>', check: 'q10' },
        { h: 'Výpočtový list', html: '<p><b>Výchozí daň</b> = [(základ × sazba) − osvobození] × inflační koeficient (od roku 2024 je 1,0).</p><p><b>Daň za výpočtový list</b> = výchozí daň × <b>místní koeficient</b>, který si obec určí v rozmezí 0,5 až 5,0.</p><p>Základ, výchozí daň i výslednou daň zaokrouhluješ <b>nahoru</b> na celé m² nebo koruny. Jen výslednou sazbu stavby zaokrouhlíš matematicky na 2 desetinná místa.</p>', check: 'q5' },
        { h: 'Řešený příklad: rodinný dům', html: '<p>Rodinný dům v obci s 8 000 obyvateli, zastavěná plocha <b>118,4 m²</b>, dvě nadzemní podlaží (druhé přes celou plochu domu), místní koeficient <b>1,5</b>.</p><p><b>1.</b> Základ: 118,4 m² → nahoru <b>119 m²</b>.<br><b>2.</b> Sazba: (3,50 + 1,40 za podlaží) × 1,6 (obec do 10 000 obyvatel) = <b>7,84 Kč/m²</b>.<br><b>3.</b> Výchozí daň: 119 × 7,84 × 1,0 = 932,96 → nahoru <b>933 Kč</b>.<br><b>4.</b> Daň: 933 × 1,5 = 1 399,50 → nahoru <b>1 400 Kč</b>.</p><p>Pozemek pod domem se nedaní, je zastavěný zdanitelnou stavbou. Daň pod 5 000 Kč zaplatíš najednou do 31. května.</p>', check: 'q14' },
        { h: 'Přiznání a placení', html: '<p>Přiznání se podává do <b>31. ledna</b> podle stavu k 1. lednu. Když už ho poplatník podal dřív a nic se nezměnilo, znovu ho nepodává. Změny během roku se nezohledňují.</p><p>Daň do <b>5 000 Kč</b> se platí najednou do 31. května. Vyšší ve dvou splátkách do 31. 5. a 30. 11., zemědělci do 31. 8. a 30. 11.</p>', check: 'q12' }
      ],
      quiz: ['q1', 'q3', 'q7', 'q8', 'q9', 'q13', 'q15']
    },
    {
      id: 'l4', topic: 'p4', title: 'DPPO: od zisku firmy k dani', min: 9,
      warm: ['p3.q5', 'p1.q18'],
      steps: [
        { h: 'Kdo platí a z čeho', html: '<p>Poplatníkem DPPO jsou hlavně <b>právnické osoby</b>: s.r.o., a.s., družstva, spolky, ale i podílové a svěřenské fondy (§ 17 ZDP). <b>Rezident</b> má v ČR sídlo nebo místo vedení a daní příjmy z celého světa, nerezident jen z ČR.</p><p>Předmětem jsou příjmy <b>z veškeré činnosti a z nakládání s veškerým majetkem</b> (§ 18). Zdaňovacím obdobím je kalendářní nebo hospodářský rok (§ 21a).</p>', check: 'q13' },
        { h: 'Od výsledku hospodaření k základu', html: '<p>Firma, která vede účetnictví, nezačíná od příjmů, ale od <b>výsledku hospodaření</b> (zisku před zdaněním, § 23 odst. 2). Ten upraví podle § 23 odst. 3:</p>' + danTab(['', 'Co', 'Příklad'], [['+', 'položky zvyšující', 'neuznatelné náklady (§ 25), neoprávněně zkrácené příjmy'], ['−', 'položky snižující', 'osvobozené výnosy, uznatelné náklady chybějící v účetnictví'], ['=', 'základ daně', 'z něj se dál odečítá']]) + '<p>Logika: účetnictví ukazuje skutečný zisk, daňový zákon ale některé náklady „neuzná“. Ty se k zisku zase přičtou.</p>', check: 'q2' },
        { h: 'Co zákon neuzná', html: '<p>Výčet je v <b>§ 25 odst. 1 ZDP</b>. Nejčastěji:</p><ul><li>pokuty a penále (písm. f)),</li><li>reprezentace: pohoštění, občerstvení, dary partnerům (písm. t)),</li><li>účetní odpisy (písm. zg)), místo nich se uplatní <b>daňové odpisy</b> podle § 26 až 33,</li><li>manka a škody nad přijaté náhrady (písm. n)),</li><li>samotná daň z příjmů (písm. s)) a vyplacené podíly na zisku (písm. e)).</li></ul><p>Co uznatelné je, říká § 24: mzdy, pojistné za zaměstnance, daňové odpisy, zaplacená daň z nemovitých věcí…</p>', check: 'q3' },
        { h: 'Ztráta, dary, zaokrouhlení, sazba', html: '<p>Pořadí je důležité:</p><p><b>1.</b> Od základu odečti <b>daňovou ztrátu</b> z minulých let (§ 34, 5 let dopředu, 2 zpět).<br><b>2.</b> Pak <b>dary</b> na veřejně prospěšné účely: každý aspoň 2 000 Kč, celkem nejvýš <b>10 %</b> základu po odečtení ztráty (§ 20 odst. 8).<br><b>3.</b> Výsledek zaokrouhli na <b>celé tisíce dolů</b> (§ 20 odst. 11).<br><b>4.</b> Vynásob sazbou <b>21 %</b> (§ 21).<br><b>5.</b> Odečti <b>slevy</b> za zaměstnance se zdravotním postižením (§ 35: 18 000 Kč, s těžším 60 000 Kč).</p>', check: 'q18' },
        { h: 'Řešený příklad', html: '<p>S.r.o. má zisk před zdaněním <b>1 846 350 Kč</b>. V nákladech je pokuta 20 000 Kč, pohoštění partnerů 35 000 Kč a účetní odpisy 400 000 Kč (daňové jsou 330 000 Kč). Ztráta z roku 2024 je 300 000 Kč, firma darovala 100 000 Kč nemocnici.</p><p><b>1.</b> Úpravy: 1 846 350 + 20 000 + 35 000 + (400 000 − 330 000) = <b>1 971 350 Kč</b>.<br><b>2.</b> Ztráta: 1 971 350 − 300 000 = 1 671 350 Kč.<br><b>3.</b> Limit darů: 10 % × 1 671 350 = 167 135 Kč, dar 100 000 Kč se vejde → 1 571 350 Kč.<br><b>4.</b> Tisíce dolů: <b>1 571 000 Kč</b>.<br><b>5.</b> Daň 21 %: 1 571 000 × 0,21 = <b>329 910 Kč</b>.</p><p>Zkus si podobný příklad v režimu Počítej.</p>', check: 'q4' },
        { h: 'Zálohy a přiznání', html: '<p><b>Zálohy</b> se řídí poslední známou daňovou povinností (§ 38a): do 30 000 Kč se neplatí, do 150 000 Kč dvě zálohy po 40 % (15. 6. a 15. 12.), nad 150 000 Kč čtyři po 1/4 (15. 3., 6., 9. a 12.). Zaokrouhlují se na stokoruny nahoru (§ 146 DŘ).</p><p>Pro firmu z příkladu: 329 910 / 4 = 82 477,50 → <b>82 500 Kč</b> čtvrtletně.</p><p><b>Přiznání</b> se podává do 3 měsíců po skončení období, elektronicky do 4, s daňovým poradcem nebo při povinném auditu do 6 měsíců (§ 136 daňového řádu).</p>', check: 'q9' }
      ],
      quiz: ['q1', 'q5', 'q6', 'q7', 'q8', 'q10', 'q11', 'q12', 'q16', 'q20']
    },
    {
      id: 'l5', topic: 'p5', title: 'DPH: kdo, kdy a kolik', min: 10,
      warm: ['p1.q5', 'p1.q6'],
      steps: [
        { h: 'Kdo je plátce', html: '<p><b>Osoba povinná k dani</b> je každý, kdo samostatně podniká (§ 5 ZDPH). <b>Plátcem</b> se stane, když její obrat za kalendářní rok překročí <b>2 000 000 Kč</b>, a to od 1. ledna dalšího roku (§ 6 odst. 1).</p><p>Když obrat překročí už v průběhu roku <b>2 536 500 Kč</b>, je plátcem hned od dalšího dne (§ 6 odst. 2). Přihlášku k registraci podá do <b>10 pracovních dnů</b> (§ 94). Pod hranicí je <b>neplátce</b> (osvobozená osoba, § 50): DPH neúčtuje, ale ani si ji neodečte. Registrovat se může i dobrovolně (§ 94a).</p>', check: 'q1' },
        { h: 'Co se daní', html: '<p>Předmětem daně je dodání zboží a poskytnutí služby za úplatu s místem plnění v ČR, pořízení zboží z jiného státu EU a dovoz (§ 2). <b>Zdanitelné plnění</b> je předmět daně, který není osvobozený.</p><p>Osvobození má dvě skupiny:</p><ul><li><b>bez nároku na odpočet</b> (§ 51): banky, pojišťovny, nájem nemovité věci, školy, zdravotnictví, pošta,</li><li><b>s nárokem na odpočet</b> (§ 63): dodání zboží do jiného státu EU, vývoz.</li></ul>', check: 'q16' },
        { h: 'Kdy', html: '<p>Daň se přiznává ke <b>dni uskutečnění zdanitelného plnění</b> (DUZP, § 20a a § 21). U zboží je to den dodání, u služby den poskytnutí nebo vystavení daňového dokladu, co nastane dřív.</p><p>Když odběratel zaplatí <b>zálohu předem</b>, vzniká povinnost přiznat daň už ke dni jejího přijetí (§ 20a odst. 2).</p>', check: 'q8' },
        { h: 'Kolik', html: '<p><b>Základ daně</b> je vše, co plátce za plnění dostane, bez daně, včetně dopravy a balného (§ 36). Sazby jsou <b>21 %</b> a <b>12 %</b> (§ 47, seznamy pro 12 % v přílohách 2 a 3).</p>' + danTab(['Znáš', 'Výpočet daně (§ 37)', 'Příklad 21 %'], [['cenu bez daně', 'základ × 0,21', '10 000 × 0,21 = 2 100'], ['cenu s daní', 'cena − cena / 1,21', '12 100 − 10 000 = 2 100']]) + '<p>Častá chyba: cena s daní × 21 %. Vyšlo by 2 541 Kč, což je víc, než v ceně skutečně je.</p>', check: 'q10' },
        { h: 'Odpočet a výsledek', html: '<p><b>Daň na výstupu</b> = daň z tvých prodejů. <b>Odpočet</b> = daň z tvých nákupů pro podnikání, když máš daňový doklad (§ 72, § 73). Za reprezentaci (pohoštění partnerů) odpočet není (§ 72 odst. 6).</p>' + danTab(['Výstup − odpočet', 'Výsledek', 'Co se stane'], [['kladný', 'vlastní daňová povinnost', 'plátce zaplatí'], ['záporný', 'nadměrný odpočet', 'finanční úřad vrátí']]) + '<p>Např. výstup 84 000 Kč, odpočet 61 500 Kč → vlastní daňová povinnost <b>22 500 Kč</b>.</p>', check: 'q11' },
        { h: 'Přenesení daňové povinnosti', html: '<p>U vybraných plnění mezi plátci daň <b>nepřizná dodavatel, ale odběratel</b> (§ 92a). Dodavatel vystaví fakturu bez daně, odběratel daň dopočítá, přizná na výstupu a zároveň si ji (při splnění podmínek) odečte.</p><p>Typicky <b>stavební a montážní práce</b> (§ 92e), šrot a odpady (§ 92c, příloha 5), dodání zlata nebo nemovitosti, u které se uplatní daň (§ 92b, § 92d).</p>', check: 'q15' },
        { h: 'Přiznání a lhůty', html: '<p>Zdaňovacím obdobím je <b>měsíc</b>, čtvrtletí si může zvolit plátce s obratem za minulý rok do 15 000 000 Kč (§ 99, § 99a).</p><p>Přiznání se podává <b>jen elektronicky</b> (§ 101a) do <b>25 dnů</b> po skončení období a ve stejné lhůtě je daň splatná. Lhůtu nejde prodloužit (§ 136 odst. 4 DŘ). K tomu <b>kontrolní hlášení</b>: právnická osoba každý měsíc, fyzická osoba spolu s přiznáním (§ 101e).</p>', check: 'q13' }
      ],
      quiz: ['q2', 'q3', 'q4', 'q5', 'q7', 'q9', 'q12', 'q14', 'q17', 'q20', 'q25']
    },
    {
      id: 'l6', topic: 'p6', title: 'Jak číst daňový zákon', min: 8,
      warm: ['p1.q10', 'p3.q7'],
      steps: [
        { h: 'Proč to potřebuješ', html: '<p>Na zápočtové písemce i na zkoušce smíš mít <b>daňové zákony</b>, jen bez komentářů, příkladů, záložek a vlastních poznámek. Kdo ví, kde co v zákoně je, nemusí si pamatovat všechna čísla a za pár vteřin si je ověří.</p><p>Potřebuješ pět předpisů: <b>ZDP</b> (č. 586/1992 Sb., daně z příjmů), <b>ZDPH</b> (č. 235/2004 Sb.), <b>ZDNV</b> (č. 338/1992 Sb., daň z nemovitých věcí), zákon o <b>dani silniční</b> (č. 16/1993 Sb.) a <b>daňový řád</b> (č. 280/2009 Sb.).</p>' },
        { h: 'Kde zákon najít zdarma', html: '<p>Úřední text je v <b>e-Sbírce</b> (e-sbirka.gov.cz), elektronické Sbírce zákonů. Do hledání napiš číslo a rok, třeba „586/1992“.</p><p>Zákon se mnohokrát měnil <b>novelami</b>. Ty nečti zvlášť: e-Sbírka nabízí <b>úplné znění</b> se všemi změnami k vybranému dni. Pro daně za rok 2026 si zvol znění k <b>1. 1. 2026</b>.</p><p>Pozor na rozdíl: zákon je <b>platný</b> vyhlášením, postupuje se podle něj od <b>účinnosti</b>. A jak se nová úprava použije na minulé roky, říkají <b>přechodná ustanovení</b>, často jen v samotné novele.</p>', check: 'q38' },
        { h: 'Stavba zákona', html: '<p>Zákon se dělí na <b>části</b> (ČÁST PRVNÍ…), ty na <b>hlavy, díly a oddíly</b>. Základní jednotkou je <b>paragraf</b> s nadpisem, v něm <b>odstavce</b> (1), (2), v nich <b>písmena</b> a), b) a někdy <b>body</b> 1., 2.</p><p>Novely vkládají nové paragrafy s písmenem za číslem: mezi § 35b a § 35c tak vznikly <b>§ 35ba a § 35bb</b>. Proto nikdy nehledej „35. paragraf v pořadí“, ale přesné označení.</p><p>Na konci bývají <b>přílohy</b> (tabulky sazeb) a <b>poznámky pod čarou</b>, které nejsou závazné.</p>', check: 'q39' },
        { h: 'Jak číst citaci', html: '<p>Citace jde od největší části k nejmenší:</p>' + danTab(['Citace', 'Znamená'], [['§ 15', 'paragraf 15 (celý)'], ['§ 15 odst. 1', 'jeho první odstavec'], ['§ 25 odst. 1 písm. t)', 'paragraf 25, odstavec 1, písmeno t)'], ['§ 6 odst. 1 písm. a) bod 2', 'v písmenu a) ještě bod 2'], ['§ 4 odst. 1 písm. c) ZDPH', 'zkratka na konci říká, ve kterém zákoně']]) + '<p>Při hledání postupuj stejně: najdi paragraf, pak odstavec, pak písmeno. A dočti odstavec do konce, výjimky („to neplatí…“, „s výjimkou…“) bývají až na konci věty.</p>', check: 'q36' },
        { h: 'Stejná kostra u každé daně', html: '<p>Každá daň má stejné konstrukční prvky a zákony je řadí zhruba ve stejném pořadí. Tahle tabulka je mapa celého předmětu:</p>' + danTab(['Prvek', 'DPFO', 'DPPO', 'DPH', 'Nemovité věci', 'Silniční'], [['Předmět', '§ 3', '§ 18', '§ 2', '§ 2, § 7', '§ 2'], ['Poplatník, plátce', '§ 2', '§ 17', '§ 5, § 6', '§ 3, § 8', '§ 4'], ['Osvobození', '§ 4', '§ 19', '§ 50–71l', '§ 4, § 9', '§ 3'], ['Základ', '§ 5–10', '§ 20, 23–33', '§ 36', '§ 5, § 10', 'příloha'], ['Sazba', '§ 16', '§ 21', '§ 47', '§ 6, § 11', '§ 5, příloha'], ['Slevy, odpočty', '§ 15, 35ba–35c', '§ 20, 34, 35', '§ 72 (odpočet)', '–', '§ 12'], ['Období', '§ 16b', '§ 21a', '§ 99, 99a', '§ 12c', '§ 13'], ['Přiznání', '§ 38g', '§ 38m', '§ 101', '§ 13a', '§ 15']]) + '<p>DPFO a DPPO jsou ve stejném zákoně (ZDP), čísla jsou tedy z ZDP. Lhůty, splatnost a zaokrouhlení daně najdeš navíc v <b>daňovém řádu</b> (§ 135, 136, 146).</p>', check: 'q42' }
      ],
      quiz: ['q37', 'q40', 'q41', 'q43', 'q44', 'q1', 'q17', 'q26']
    },
    {
      id: 'l7', topic: 'p6', title: 'Mapa: zákon o daních z příjmů', min: 8,
      warm: ['p6.q36'],
      steps: [
        { h: 'Stavba ZDP (č. 586/1992 Sb.)', html: '<ul><li><b>Část první – DPFO</b> (§ 2–16b): poplatník, předmět, osvobození, dílčí základy § 6–10, nezdanitelné části § 15, sazba § 16.</li><li><b>Část druhá – DPPO</b> (§ 17–21a): poplatník, předmět, osvobození, základ § 20, sazba § 21.</li><li><b>Část třetí – společná ustanovení</b> (§ 21b–38fa): úprava základu a náklady § 23–25, odpisy § 26–33, ztráta § 34, slevy § 35–35d, srážková daň § 36, zálohy § 38a.</li><li><b>Část čtvrtá – správa</b> (§ 38g–38zh): přiznání FO § 38g, daň ze mzdy § 38h–38l, paušální daň, přiznání PO § 38m, ztráta § 38n.</li><li>Části pátá až sedmá: registrace, pravomoci, přechodná ustanovení. Na konci přílohy (odpisové skupiny).</li></ul><p>Důležité: slevy, odpisy i ztráta jsou ve <b>společné části</b>, platí tedy pro fyzické i právnické osoby.</p>', check: 'q8' },
        { h: 'Cesta DPFO zákonem', html: danTab(['Hledáš', 'Kde'], [['rezident, nerezident', '§ 2'], ['co se daní, co ne', '§ 3'], ['osvobozené příjmy', '§ 4'], ['mzda, DPP, srážková daň', '§ 6 (odst. 4)'], ['podnikání, výdaje 80 %', '§ 7 (odst. 7)'], ['spolupracující manžel', '§ 13'], ['dary, hypotéka, penzijko', '§ 15'], ['sazba 15 % a 23 %', '§ 16'], ['daňová ztráta', '§ 34'], ['sleva na poplatníka', '§ 35ba'], ['sleva na manžela', '§ 35bb'], ['děti a bonus', '§ 35c'], ['záloha ze mzdy', '§ 38h'], ['kdo podává přiznání', '§ 38g']]), check: 'q15' },
        { h: 'Cesta DPPO zákonem', html: danTab(['Hledáš', 'Kde'], [['kdo je poplatník, rezident', '§ 17'], ['předmět daně', '§ 18'], ['osvobození', '§ 19'], ['dary (10 %), zaokrouhlení', '§ 20 odst. 8 a 11'], ['sazba 21 %', '§ 21'], ['zdaňovací období', '§ 21a'], ['úpravy výsledku hospodaření', '§ 23'], ['uznatelné náklady', '§ 24'], ['neuznatelné náklady', '§ 25'], ['daňové odpisy', '§ 26–33'], ['ztráta', '§ 34'], ['sleva za zaměstnance se ZP', '§ 35'], ['zálohy', '§ 38a'], ['přiznání', '§ 38m + § 136 DŘ']]), check: 'q6' },
        { h: 'Vyzkoušej: limit darů', html: '<p>Úkol: kolik nejvýš odečte fyzická osoba za dary?</p><p><b>1.</b> Fyzická osoba → <b>část první</b>.<br><b>2.</b> Dary snižují základ → nadpis „Nezdanitelná část základu daně“ → <b>§ 15</b>.<br><b>3.</b> V <b>odst. 1</b> je dlouhý výčet příjemců a účelů. Hledej slova „alespoň“ a „nejvýše“.<br><b>4.</b> Najdeš: dary se odečtou, když jsou aspoň <b>2 % základu nebo 1 000 Kč</b>, a „v úhrnu lze odečíst nejvýše <b>15 %</b> ze základu daně; to neplatí pro… 2020 a 2021, za která… 30 %“.</p><p>Výjimka na konci věty je důvod, proč přednáška píše „30 % (15 %)“: 30 % platilo jen dočasně. Pro rok 2026 je to <b>15 %</b>.</p>', check: 'q4' },
        { h: 'Přednáška × zákon', html: '<p>Kde se slajdy liší od zákona nebo říkají méně, platí <b>zákon k 1. 1. 2026</b>:</p><ul><li><b>Dary u DPFO:</b> slajd „30 % (15 %)“ → zákon <b>15 %</b> (§ 15 odst. 1).</li><li><b>Spolupracující manžel:</b> slajd „max. 50 %“ → zákon navíc <b>nejvýš 540 000 Kč za rok</b> a 45 000 Kč za měsíc spolupráce (§ 13 odst. 3).</li><li><b>DPP:</b> slajd „pod 12 000 Kč“ → zákon váže srážkovou daň na částku rozhodnou pro účast na nemocenském pojištění (§ 6 odst. 4 ZDP). Ta je 25 % průměrné mzdy zaokrouhlených na pětisetkoruny dolů, pro rok 2026 tedy 12 000 Kč.</li><li><b>Hranice 23 %:</b> slajd „36násobek průměrné mzdy“ souhlasí s § 16. Částku průměrné mzdy zákon neuvádí, vyhlašuje se zvlášť.</li></ul>', check: 'q14' }
      ],
      quiz: ['q2', 'q3', 'q5', 'q7', 'q9', 'q10', 'q11', 'q12', 'q13', 'q16']
    },
    {
      id: 'l8', topic: 'p6', title: 'Mapa: zákon o DPH', min: 7,
      warm: ['p6.q37'],
      steps: [
        { h: 'Stavba ZDPH (č. 235/2004 Sb.)', html: '<ul><li><b>Hlava I</b> (§ 1–4b): předmět daně § 2, základní pojmy § 4 (daň na výstupu, nadměrný odpočet…), obrat § 4a.</li><li><b>Hlava II – uplatňování daně</b>: plátci § 5–6l, místo plnění § 7–12, druhy plnění § 13–20, DUZP § 20a–25, daňové doklady § 26–35a, základ a výpočet § 36–46g, sazby § 47–49, osvobození § 50–71l, odpočet § 72–79e, vracení daně § 80–87.</li><li><b>Hlava III</b>: zvláštní režimy (cestovní služba, použité zboží, zlato).</li><li><b>Hlava IV</b> (§ 92a–92i): přenesení daňové povinnosti.</li><li><b>Hlava V – správa daně</b> (od § 93): registrace § 94, zdaňovací období § 99, přiznání § 101, kontrolní hlášení § 101c.</li><li><b>Přílohy</b>: č. 2 služby a č. 3 zboží se sníženou sazbou, č. 5 a 6 přenesení daňové povinnosti.</li></ul>', check: 'q18' },
        { h: 'Příklad zákonem krok za krokem', html: danTab(['Otázka', 'Kde'], [['Je to vůbec předmět daně?', '§ 2'], ['Jsem plátce?', '§ 6'], ['Kdy daň přiznat?', '§ 20a, § 21'], ['Z čeho?', '§ 36'], ['Jakou sazbou?', '§ 47 + přílohy 2, 3'], ['Jak spočítat?', '§ 37'], ['Není to osvobozené?', '§ 51, § 63'], ['Smím odečíst daň z nákupu?', '§ 72, § 73'], ['Nepřiznává to odběratel?', '§ 92a–92e'], ['Dokdy podat?', '§ 99, § 101 + § 136 DŘ']]), check: 'q21' },
        { h: 'Pozor na přílohy', html: '<p>§ 47 odst. 3 a 4 jen řekne, že sníženou sazbu má zboží z <b>přílohy č. 3</b> a služby z <b>přílohy č. 2</b>. Teprve v přílohách je seznam: potraviny (bez nápojů), pitná voda, ubytování, jídlo v restauraci bez nápojů, hromadná doprava, vstupné do kina, divadla nebo ZOO…</p><p>V příloze musí sedět <b>číselný kód i slovní popis</b> zároveň. Co v příloze není, má základní sazbu 21 %.</p>', check: 'q17' }
      ],
      quiz: ['q19', 'q20', 'q22', 'q23', 'q24', 'q25']
    },
    {
      id: 'l9', topic: 'p6', title: 'Mapa: zákon o dani z nemovitých věcí', min: 6,
      warm: ['p2.q5'],
      steps: [
        { h: 'Stejná kostra dvakrát', html: '<p>ZDNV (č. 338/1992 Sb.) má dvě daně za sebou se stejnou stavbou:</p>' + danTab(['Prvek', 'Pozemky (část 2)', 'Stavby a jednotky (část 3)'], [['předmět', '§ 2', '§ 7'], ['poplatník', '§ 3', '§ 8'], ['osvobození', '§ 4', '§ 9'], ['základ', '§ 5', '§ 10'], ['sazba', '§ 6', '§ 11']]) + '<p>Pak <b>část 4</b> výpočet za výpočtový list (§ 11b–11e), <b>část 5</b> společná ustanovení (inflační koeficient § 11f, místní koeficient § 12, zdaňovací období § 12c) a <b>část 6</b> správa (přiznání § 13a, placení § 15).</p>', check: 'q26' },
        { h: 'Co zákon upřesňuje', html: '<p><b>Podlaží (§ 11 odst. 2):</b> přednáška říká „1/3 nebo 2/3“. Zákon to přiřazuje: u obytných a rekreačních budov, garáží a ostatních staveb se 1,40 Kč přičte za podlaží přesahující <b>2/3</b> zastavěné plochy, u staveb pro podnikání už nad <b>1/3</b>.</p><p><b>Zaokrouhlení (§ 11c, § 11d):</b> každý mezivýsledek výpočtového listu jde na celé koruny nahoru.</p><p><b>Inflační koeficient (§ 11f):</b> index cen za květen minulého roku proti květnu 2023, zaokrouhlený na desetiny <b>dolů</b>. Proto zůstává 1,0, dokud ceny nevzrostou zhruba o 10 %. U zemědělských pozemků je vždy 1,0.</p>', check: 'p2.q14' },
        { h: 'Přiznání a placení', html: '<p>Přiznání do <b>31. ledna</b> zdaňovacího období podle stavu k 1. lednu, a jen když se něco změnilo (§ 13a). Daň do 5 000 Kč najednou do <b>31. května</b>, vyšší ve dvou splátkách do 31. 5. a 30. 11., zemědělci do 31. 8. a 30. 11. (§ 15).</p>', check: 'q28' }
      ],
      quiz: ['q27', 'q29', 'q30', 'p2.q11', 'p2.q12']
    },
    {
      id: 'l10', topic: 'p6', title: 'Mapa: daň silniční a daňový řád', min: 6,
      warm: ['p1.q8'],
      steps: [
        { h: 'Zákon o dani silniční na jedné stránce', html: '<p>Zákon č. 16/1993 Sb. je krátký, celý ho přečteš za pár minut:</p>' + danTab(['§', 'Co tam je'], [['§ 2', 'předmět: vozidla N2, N3, O3, O4 registrovaná v ČR'], ['§ 3', 'osvobození: modré světlo, sanitky, přívěs k tahači téhož poplatníka…'], ['§ 4', 'poplatník: provozovatel zapsaný v registru'], ['§ 5', 'výše daně je v příloze'], ['§ 12', 'sleva za kombinovanou dopravu'], ['§ 13', 'zdaňovací období = kalendářní rok'], ['§ 15', 'přiznání do 31. ledna dalšího roku, jen elektronicky'], ['§ 16a', 'daň pod 100 Kč se neplatí']]), check: 'q31' },
        { h: 'Jak číst přílohu', html: '<p>Příloha má tři tabulky: <b>I.</b> nákladní automobily podle počtu náprav a největší povolené hmotnosti, <b>II.</b> tahače podle hmotnosti <b>jízdní soupravy</b>, <b>III.</b> přípojná vozidla: pod 12 t 0 Kč, od 12 t <b>3 600 Kč</b>.</p><p>Sloupce „nejméně“ a „méně než“ vymezují pásmo hmotnosti. U aut a tahačů se částka liší i podle závěsu hnací nápravy (vzduchový, nebo jiný).</p>', check: 'q33' },
        { h: 'Daňový řád: pravidla pro všechny daně', html: '<p>Daňový řád (č. 280/2009 Sb.) se použije vždy, když zvláštní zákon nestanoví jinak (§ 4 DŘ). Nejdůležitější paragrafy:</p><ul><li><b>§ 135 odst. 3</b>: daň je splatná v poslední den lhůty pro podání přiznání.</li><li><b>§ 136</b>: roční přiznání do 3 měsíců (elektronicky 4, s poradcem nebo auditem 6), u období kratšího než rok do 25 dnů.</li><li><b>§ 146</b>: daň na celé koruny nahoru, zálohy na stokoruny nahoru.</li><li><b>§ 155b</b>: lhůty pro vrácení přeplatku a nadměrného odpočtu.</li></ul>', check: 'q34' }
      ],
      quiz: ['q32', 'q35', 'q42', 'p1.q12', 'p1.q13']
    }
  ],
  gens: [
    {
      id: 'dnv', topic: 'p2', title: 'Daň ze stavebního pozemku',
      make(r) {
        const obce = [['do 1 000 obyvatel', 1.0], ['s 3 000 obyvateli', 1.4], ['s 8 000 obyvateli', 1.6], ['s 20 000 obyvateli', 2.0], ['se 40 000 obyvateli', 2.5], ['ve statutárním městě', 3.5], ['v Praze', 4.5]];
        const [kde, k] = r.pick(obce), m2 = r.int(30, 140) * 10, mk = r.pick([1, 1, 1.5, 2, 0.8, 1.2]);
        const sazba = Math.round(3.5 * k * 100) / 100, vych = Math.ceil(Math.round(m2 * sazba * 100) / 100), dan = Math.ceil(Math.round(vych * mk * 100) / 100);
        return {
          q: `Stavební pozemek <b>${KR.num(m2)} m²</b> leží v obci ${kde}. Místní koeficient je ${KR.num(mk)}, inflační koeficient 1,0. Jaká je daň z pozemku za rok 2026?`,
          a: dan, unit: 'Kč',
          steps: [`Sazba = 3,50 Kč/m² × koeficient ${KR.num(k)} = ${KR.num(sazba)} Kč/m²`, `Výchozí daň = ${KR.num(m2)} × ${KR.num(sazba)} × 1,0 = ${KR.num(Math.round(m2 * sazba * 100) / 100)} → nahoru ${KR.num(vych)} Kč`, `Daň = ${KR.num(vych)} × ${KR.num(mk)} = ${KR.num(Math.round(vych * mk * 100) / 100)} → nahoru <b>${KR.num(dan)} Kč</b>`]
        };
      }
    },
    {
      id: 'zaloha', topic: 'p3', title: 'Záloha na daň ze mzdy',
      make(r) {
        const DETI = [1267, 1860, 2320];
        let w, n, zak, dan, po, zv, zal;
        do {
          w = r.int(2500, 9000) * 10 + r.pick([0, 0, 0, 5]) * 10; n = r.pick([0, 0, 1, 1, 2, 3]);
          zak = Math.ceil(w / 100) * 100; dan = zak * 15 / 100; po = dan - 2570;
          zv = DETI.slice(0, n).reduce((a, b) => a + b, 0); zal = po - zv;
        } while (po < 0 || zal < 0);
        const deti = n ? `${n === 1 ? 'jedno dítě' : n === 2 ? 'dvě děti' : 'tři děti'}, na které uplatňuje daňové zvýhodnění` : 'žádné děti';
        const st = [`Základ zálohy: ${KR.num(w)} Kč → stovky nahoru = ${KR.num(zak)} Kč`, `Daň 15 %: ${KR.num(zak)} × 0,15 = ${KR.num(dan)} Kč`, `Sleva na poplatníka: ${KR.num(dan)} − 2 570 = ${KR.num(po)} Kč`];
        if (n) st.push(`Zvýhodnění na děti: ${DETI.slice(0, n).map(KR.num).join(' + ')}${n > 1 ? ` = ${KR.num(zv)}` : ''} Kč`);
        st.push(`Záloha na daň = ${n ? `${KR.num(po)} − ${KR.num(zv)} = ` : ''}<b>${KR.num(zal)} Kč</b>`);
        return {
          q: `Zaměstnankyně má hrubou mzdu <b>${KR.num(w)} Kč</b> měsíčně, u zaměstnavatele podepsala prohlášení k dani a ${n ? 'má ' + deti : 'nemá žádné děti'}. Jaká je měsíční záloha na daň v roce 2026?`,
          a: zal, unit: 'Kč', steps: st,
          rows: [
            { label: 'Základ zálohy (stovky nahoru)', a: zak, unit: 'Kč' },
            { label: 'Daň 15 %', a: dan, unit: 'Kč' },
            { label: 'Sleva na poplatníka', a: 2570, unit: 'Kč' },
            { label: 'Daňové zvýhodnění na děti', a: zv, unit: 'Kč' },
            { label: 'Záloha na daň', a: zal, unit: 'Kč' }
          ]
        };
      }
    },
    {
      id: 'cista', topic: 'p3', title: 'Čistá mzda zaměstnance',
      make(r) {
        const DETI = [1267, 1860, 2320];
        let w, pr, n, dan, zv, zal;
        do {
          w = r.int(25, 90) * 1000; pr = r.pick([true, true, true, false]); n = pr ? r.pick([0, 1, 2, 3]) : 0;
          dan = w * 15 / 100; zv = DETI.slice(0, n).reduce((a, b) => a + b, 0); zal = pr ? dan - 2570 - zv : dan;
        } while (pr && (dan < 2570 || zal < 0));
        const zp = Math.ceil(w * 45 / 1000), sp = Math.ceil(w * 71 / 1000), cm = w - zp - sp - zal;
        const st = [`ZP 4,5 %: ${KR.num(w)} × 0,045 = ${KR.num(zp)} Kč`, `SP 7,1 %: ${KR.num(w)} × 0,071 = ${KR.num(sp)} Kč`, `Daň 15 % ze základu ${KR.num(w)} Kč (stovky nahoru) = ${KR.num(dan)} Kč`];
        st.push(pr ? `Záloha: ${KR.num(dan)} − 2 570 (poplatník)${n ? ` − ${KR.num(zv)} (děti: ${DETI.slice(0, n).map(KR.num).join(' + ')})` : ''} = ${KR.num(zal)} Kč` : `Bez prohlášení se slevy neuplatní, záloha = ${KR.num(zal)} Kč`);
        st.push(`Čistá mzda = ${KR.num(w)} − ${KR.num(zp)} − ${KR.num(sp)} − ${KR.num(zal)} = <b>${KR.num(cm)} Kč</b>`);
        const kdo = pr ? `podepsala prohlášení k dani a ${n ? `uplatňuje zvýhodnění na ${n} ${n === 1 ? 'dítě' : 'děti'}` : 'nemá děti'}` : 'nepodepsala prohlášení k dani';
        return {
          q: `Zaměstnankyně má hrubou mzdu <b>${KR.num(w)} Kč</b>, ${kdo}. Jaká je její čistá mzda (2026)?`,
          a: cm, unit: 'Kč', steps: st,
          rows: [
            { label: 'Zdravotní pojištění 4,5 %', a: zp, unit: 'Kč' },
            { label: 'Sociální pojištění 7,1 %', a: sp, unit: 'Kč' },
            { label: 'Základ zálohy (stovky nahoru)', a: w, unit: 'Kč' },
            { label: 'Daň 15 %', a: dan, unit: 'Kč' },
            { label: 'Slevy a zvýhodnění celkem', a: dan - zal, unit: 'Kč' },
            { label: 'Záloha na daň', a: zal, unit: 'Kč' },
            { label: 'Čistá mzda', a: cm, unit: 'Kč' }
          ]
        };
      }
    },
    {
      id: 'dpp', topic: 'p3', title: 'Srážková daň z DPP',
      make(r) {
        const o = r.int(100, 1190) * 10 + r.pick([0, 0, 5]), d = Math.floor(o * 15 / 100), c = o - d;
        return {
          q: `Studentka má dohodu o provedení práce s odměnou <b>${KR.num(o)} Kč</b> za měsíc a prohlášení k dani nepodepsala. Kolik jí zaměstnavatel vyplatí?`,
          a: c, unit: 'Kč',
          steps: [`Odměna z DPP pod 12 000 Kč bez prohlášení → srážková daň 15 %, pojistné se neplatí`, `Daň: ${KR.num(o)} × 0,15 = ${KR.num(o * 15 / 100)} → koruny dolů = ${KR.num(d)} Kč`, `Vyplatí se ${KR.num(o)} − ${KR.num(d)} = <b>${KR.num(c)} Kč</b>`]
        };
      }
    },
    {
      // přednáška 5, příklad 1 (paní Přibylová): § 13, převod max. 50 % příjmů a výdajů na spolupracujícího manžela
      id: 'spol', topic: 'p3', title: 'Spolupracující manžel (§ 13)',
      make(r) {
        const N = KR.num, d100 = x => Math.floor(x / 100) * 100, dan = z => d100(z) * 15 / 100, po = z => Math.max(0, dan(z) - 30840);
        let P, V, M;
        do { P = r.int(80, 150) * 10000; V = r.int(150, 700) * 1000 + r.int(0, 9) * 100; M = r.int(80, 200) * 1000; } while (P - V < 500000 || P - V > 1080000);
        const Z = P - V, w1 = po(Z), m1 = po(M), Pp = P / 2, Vp = V / 2, Zw = (P - Pp) - (V - Vp), Zm7 = Pp - Vp, Zm = M + Zm7, w2 = po(Zw), m2 = po(Zm), sav = w1 + m1 - w2 - m2;
        return {
          q: `Paní Hrubá vede účetnictví na živnostenský list: příjmy <b>${N(P)} Kč</b>, výdaje <b>${N(V)} Kč</b>. Odpoledne jí pomáhá manžel, který je zároveň zaměstnaný a jeho základ ze závislé činnosti je <b>${N(M)} Kč</b>. Děti nemají, jiné odpočty ani slevy kromě slevy na poplatníka neuplatňují. Spočítej daň obou manželů bez rozdělení (varianta 1) a s převodem nejvyšší možné části na manžela podle § 13 (varianta 2). Kolik varianta 2 ušetří?`,
          a: sav, unit: 'Kč',
          steps: [
            `Varianta 1, manželka: ${N(P)} − ${N(V)} = ${N(Z)} Kč → stovky dolů ${N(d100(Z))} × 0,15 = ${N(dan(Z))} − 30 840 = ${N(w1)} Kč. Slevu na manžela neuplatní, jeho příjem je nad 68 000 Kč.`,
            `Varianta 1, manžel: ${N(M)} × 0,15 = ${N(dan(M))} Kč, sleva na poplatníka ji srazí na ${N(m1)} Kč${dan(M) < 30840 ? ` (${N(30840 - dan(M))} Kč slevy propadá)` : ''}`,
            `Varianta 2: na manžela jde nejvýš 50 %, tedy příjmy ${N(Pp)} Kč a výdaje ${N(Vp)} Kč`,
            `Manželka: ${N(P - Pp)} − ${N(V - Vp)} = ${N(Zw)} Kč → ${N(d100(Zw))} × 0,15 = ${N(dan(Zw))} − 30 840 = ${N(w2)} Kč`,
            `Manžel: § 6 ${N(M)} + § 7 ${N(Zm7)} = ${N(Zm)} Kč → ${N(d100(Zm))} × 0,15 = ${N(dan(Zm))} − 30 840 = ${N(m2)} Kč`,
            `Úspora = (${N(w1)} + ${N(m1)}) − (${N(w2)} + ${N(m2)}) = <b>${N(sav)} Kč</b>`
          ],
          rows: [
            { label: 'Var. 1: daň manželky po slevách', a: w1, unit: 'Kč' },
            { label: 'Var. 1: daň manžela po slevách', a: m1, unit: 'Kč' },
            { label: 'Var. 2: příjmy převedené na manžela', a: Pp, unit: 'Kč' },
            { label: 'Var. 2: výdaje převedené na manžela', a: Vp, unit: 'Kč' },
            { label: 'Var. 2: dílčí základ § 7 manželky', a: Zw, unit: 'Kč' },
            { label: 'Var. 2: daň manželky po slevách', a: w2, unit: 'Kč' },
            { label: 'Var. 2: celkový základ daně manžela', a: Zm, unit: 'Kč' },
            { label: 'Var. 2: daň manžela po slevách', a: m2, unit: 'Kč' },
            { label: 'Úspora díky § 13', a: sav, unit: 'Kč' }
          ]
        };
      }
    },
    {
      // přednáška 5, příklad 2: podíl společníka v.o.s. na základu daně + vlastní živnost s výdaji 80 %
      id: 'vos', topic: 'p3', title: 'Společnice v.o.s.',
      make(r) {
        const N = KR.num;
        let Z, pct, P2, m, inv, sh, z7;
        do {
          Z = r.int(100, 240) * 10000; pct = r.pick([50, 50, 40, 60]); P2 = r.int(100, 400) * 1000 + r.int(0, 99) * 10;
          m = r.pick([0, 500, 1000, 1500, 2000, 4000]); inv = r.pick([[0, ''], [0, ''], [2520, 'invalidní důchod 2. stupně'], [5040, 'invalidní důchod 3. stupně']]);
          sh = Z * pct / 100; z7 = sh + P2 / 5;
        } while (z7 > 1500000);
        const vy = P2 * 4 / 5, nc = 12 * m, zz = Math.floor((z7 - nc) / 100) * 100, d = zz * 15 / 100, sl = 30840 + inv[0], po = Math.max(0, d - sl);
        return {
          q: `V.o.s. mají dva společníci. Podle společenské smlouvy připadá společnici A <b>${pct} %</b> základu daně v.o.s., který činí <b>${N(Z)} Kč</b>. Společnice A má navíc řemeslnou živnost s příjmy <b>${N(P2)} Kč</b> a výdaje uplatňuje procentem z příjmů (80 %). ${m ? `Celý rok platí soukromé životní pojištění ${N(m)} Kč měsíčně.` : 'Životní pojištění neplatí.'}${inv[0] ? ` Pobírá ${inv[1]}.` : ''} Děti nemá. Jaká je její daň z příjmů za rok 2026?`,
          a: po, unit: 'Kč',
          steps: [
            `Podíl na základu daně v.o.s.: ${N(Z)} × ${pct} % = ${N(sh)} Kč`,
            `Živnost: výdaje 80 % = ${N(vy)} Kč, dílčí základ = ${N(P2)} − ${N(vy)} = ${N(P2 / 5)} Kč`,
            `Dílčí základ § 7 celkem: ${N(sh)} + ${N(P2 / 5)} = ${N(z7)} Kč`,
            m ? `Nezdanitelná část: životní pojištění 12 × ${N(m)} = ${N(nc)} Kč (limit 48 000 Kč)` : 'Nezdanitelné části: žádné',
            `Základ: ${N(z7)} − ${N(nc)} = ${N(z7 - nc)} → stovky dolů ${N(zz)} Kč (pod 36násobkem průměrné mzdy, sazba 15 %)`,
            `Daň: ${N(zz)} × 0,15 = ${N(d)} Kč`,
            `Slevy: na poplatníka 30 840${inv[0] ? ` + na invaliditu ${N(inv[0])}` : ''} = ${N(sl)} Kč`,
            `Daň po slevách = ${N(d)} − ${N(sl)} = <b>${N(po)} Kč</b>`
          ],
          rows: [
            { label: 'Podíl na základu daně v.o.s.', a: sh, unit: 'Kč' },
            { label: 'Dílčí základ z živnosti', a: P2 / 5, unit: 'Kč' },
            { label: 'Dílčí základ § 7 celkem', a: z7, unit: 'Kč' },
            { label: 'Nezdanitelné části (živ. pojištění)', a: nc, unit: 'Kč' },
            { label: 'Základ daně zaokrouhlený', a: zz, unit: 'Kč' },
            { label: 'Daň 15 %', a: d, unit: 'Kč' },
            { label: 'Slevy na dani celkem', a: sl, unit: 'Kč' },
            { label: 'Daň po slevách', a: po, unit: 'Kč' }
          ]
        };
      }
    },
    {
      // § 23, § 25, § 34, § 20 odst. 8 a 11, § 21 a § 35 ZDP
      id: 'dppo', topic: 'p4', title: 'Daň z příjmů s.r.o.',
      make(r) {
        const N = KR.num;
        let VH, pok, rep, uo, dO, L, D, Z0, Z1;
        do {
          VH = r.int(40000, 400000) * 10; pok = r.pick([0, 5000, 12000, 25000, 40000]); rep = r.pick([0, 8000, 15000, 30000, 46000]);
          uo = r.int(10, 60) * 10000; dO = uo + r.pick([-90000, -60000, -30000, 0, 20000, 50000]);
          L = r.pick([0, 0, 150000, 300000, 500000]); D = r.pick([0, 20000, 50000, 100000, 250000, 400000]);
          Z0 = VH + pok + rep + uo - dO; Z1 = Z0 - L;
        } while (dO <= 0 || Z1 < 200000);
        const lim = Z1 / 10, dar = Math.min(D, lim), Z2 = Z1 - dar, zz = Math.floor(Z2 / 1000) * 1000, dan = zz * 21 / 100;
        const [sl, slT] = r.pick([[0, ''], [0, ''], [0, ''], [18000, 'jednoho zaměstnance se zdravotním postižením'], [36000, 'dva zaměstnance se zdravotním postižením'], [60000, 'jednoho zaměstnance s těžším zdravotním postižením']]);
        const po = Math.max(0, dan - sl), od = uo - dO;
        const v = [pok ? `pokutu od finančního úřadu ${N(pok)} Kč` : '', rep ? `pohoštění obchodních partnerů ${N(rep)} Kč` : '', `účetní odpisy ${N(uo)} Kč (daňové odpisy jsou ${N(dO)} Kč)`].filter(Boolean);
        return {
          q: [`S.r.o. má za rok 2026 zisk před zdaněním <b>${N(VH)} Kč</b>. V nákladech má mimo jiné ${v.join(', ')}.`, L ? `Z roku 2024 si může odečíst daňovou ztrátu ${N(L)} Kč.` : 'Ztrátu z minulých let nemá.', D ? `Darovala nemocnici ${N(D)} Kč (v nákladech ho nemá).` : 'Dary neposkytla.', sl ? `Celý rok zaměstnává ${slT}.` : '', 'Jaká je daň z příjmů právnických osob?'].filter(Boolean).join(' '),
          a: po, unit: 'Kč',
          steps: [
            `Úpravy výsledku hospodaření (§ 23, § 25): ${N(VH)}${pok ? ` + pokuta ${N(pok)}` : ''}${rep ? ` + pohoštění ${N(rep)}` : ''} ${od >= 0 ? '+' : '−'} rozdíl odpisů ${N(Math.abs(od))} = ${N(Z0)} Kč`,
            L ? `Daňová ztráta (§ 34): ${N(Z0)} − ${N(L)} = ${N(Z1)} Kč` : 'Daňová ztráta: žádná',
            D ? `Dary (§ 20 odst. 8): limit 10 % × ${N(Z1)} = ${N(lim)} Kč, odečte se ${N(dar)} Kč → ${N(Z2)} Kč` : 'Dary: žádné',
            `Zaokrouhlení na tisíce dolů: ${N(zz)} Kč`,
            `Daň 21 %: ${N(zz)} × 0,21 = ${N(dan)} Kč`,
            sl ? `Sleva za zaměstnance se ZP (§ 35): ${N(dan)} − ${N(sl)} = <b>${N(po)} Kč</b>` : `Bez slev, daň je <b>${N(po)} Kč</b>`
          ],
          rows: [
            { label: 'Základ po úpravách VH', a: Z0, unit: 'Kč' },
            { label: 'Odečtená daňová ztráta', a: L, unit: 'Kč' },
            { label: 'Odečtené dary', a: dar, unit: 'Kč' },
            { label: 'Základ zaokrouhlený', a: zz, unit: 'Kč' },
            { label: 'Daň 21 %', a: dan, unit: 'Kč' },
            { label: 'Sleva na dani', a: sl, unit: 'Kč' },
            { label: 'Daň po slevě', a: po, unit: 'Kč' }
          ]
        };
      }
    },
    {
      // § 38a ZDP, zaokrouhlení záloh § 146 odst. 2 DŘ
      id: 'zalppo', topic: 'p4', title: 'Zálohy na DPPO',
      make(r) {
        const N = KR.num, band = r.pick([0, 1, 1, 2, 2]);
        const X = band === 0 ? r.int(500, 3000) * 10 : band === 1 ? r.int(3001, 14999) * 10 + r.pick([0, 5]) : r.int(15001, 120000) * 10 + r.pick([0, 5]);
        const n = band === 0 ? 0 : band === 1 ? 2 : 4, raw = band === 0 ? 0 : band === 1 ? X * 0.4 : X / 4, z = Math.ceil(Math.round(raw * 100) / 100 / 100) * 100;
        const st = band === 0
          ? [`Poslední známá daňová povinnost ${N(X)} Kč nepřesáhla 30 000 Kč`, 'Zálohy se neplatí (§ 38a odst. 2 písm. a)), jedna záloha = <b>0 Kč</b>']
          : band === 1
            ? [`${N(X)} Kč je nad 30 000 a nejvýš 150 000 Kč → 2 pololetní zálohy po 40 % (§ 38a odst. 3)`, `40 % × ${N(X)} = ${N(raw)} Kč → stokoruny nahoru = <b>${N(z)} Kč</b>`, 'Splatné do 15. 6. a 15. 12.']
            : [`${N(X)} Kč je nad 150 000 Kč → 4 čtvrtletní zálohy po 1/4 (§ 38a odst. 4)`, `${N(X)} / 4 = ${N(raw)} Kč → stokoruny nahoru = <b>${N(z)} Kč</b>`, 'Splatné do 15. 3., 15. 6., 15. 9. a 15. 12.'];
        return {
          q: `Poslední známá daňová povinnost s.r.o. (kalendářní rok) je <b>${N(X)} Kč</b>. Kolik záloh na DPPO zaplatí v dalším zálohovém období a jak vysoká bude jedna záloha?`,
          a: z, unit: 'Kč', steps: st,
          rows: [
            { label: 'Počet záloh za rok', a: n },
            { label: 'Výše jedné zálohy', a: z, unit: 'Kč' }
          ]
        };
      }
    },
    {
      // § 37, § 47, § 72 ZDPH, § 4 odst. 1 písm. d)
      id: 'dph', topic: 'p5', title: 'DPH za měsíc',
      make(r) {
        const N = KR.num;
        const S1 = r.int(20, 600) * 1000, S2 = r.pick([0, 0, r.int(10, 200) * 1000]), N1 = r.int(20, 700) * 1000;
        const B = r.int(10, 400) * 100, G = B * 121 / 100, rep = r.pick([0, 0, 2420, 6050, 12100]);
        const o21 = S1 * 21 / 100, o12 = S2 * 12 / 100, vys = o21 + o12, vst = N1 * 21 / 100 + (G - B), res = vys - vst;
        const vdp = Math.max(0, res), nad = Math.max(0, -res);
        const st = [`Daň na výstupu 21 %: ${N(S1)} × 0,21 = ${N(o21)} Kč`];
        if (S2) st.push(`Daň na výstupu 12 %: ${N(S2)} × 0,12 = ${N(o12)} Kč, výstup celkem ${N(vys)} Kč`);
        st.push(`Odpočet z nákupu zboží: ${N(N1)} × 0,21 = ${N(N1 * 21 / 100)} Kč`, `Odpočet z ceny s daní (§ 37 písm. b)): ${N(G)} − ${N(G)} / 1,21 = ${N(G)} − ${N(B)} = ${N(G - B)} Kč`);
        if (rep) st.push(`Pohoštění obchodních partnerů je reprezentace, odpočet není (§ 72 odst. 6)`);
        st.push(`Odpočet celkem: ${N(vst)} Kč`, res >= 0 ? `${N(vys)} − ${N(vst)} = <b>${N(res)} Kč</b> vlastní daňová povinnost` : `${N(vys)} − ${N(vst)} = −${N(-res)} Kč → <b>nadměrný odpočet ${N(-res)} Kč</b>`);
        return {
          q: `Plátce DPH (měsíční plátce) v dubnu 2026 prodal zboží se základní sazbou za <b>${N(S1)} Kč bez daně</b>${S2 ? ` a potraviny za <b>${N(S2)} Kč bez daně</b> (12 %)` : ''}. Nakoupil zboží za ${N(N1)} Kč bez daně (21 %) a zaplatil opravu skladu ${N(G)} Kč včetně DPH 21 %${rep ? ` a pohoštění obchodních partnerů ${N(rep)} Kč včetně DPH` : ''}. Na všechno má daňové doklady. Spočítej vlastní daňovou povinnost, nebo nadměrný odpočet. Řádek, který nenastane, vyplň nulou.`,
          a: res >= 0 ? vdp : nad, unit: 'Kč', steps: st,
          rows: [
            { label: 'Daň na výstupu celkem', a: vys, unit: 'Kč' },
            { label: 'Odpočet daně celkem', a: vst, unit: 'Kč' },
            { label: 'Vlastní daňová povinnost', a: vdp, unit: 'Kč' },
            { label: 'Nadměrný odpočet', a: nad, unit: 'Kč' }
          ]
        };
      }
    },
    {
      // § 37 ZDPH, výpočty na 2 desetinná místa (§ 146 odst. 3 DŘ)
      id: 'dphcena', topic: 'p5', title: 'DPH z ceny',
      make(r) {
        const N = KR.num, sz = r.pick([21, 21, 12]), k = 1 + sz / 100, sDani = r.pick([true, true, false]);
        const what = sz === 21 ? r.pick(['oprava kola', 'nový notebook', 'účetní služby', 'pivo v restauraci']) : r.pick(['nákup potravin', 'ubytování v penzionu', 'oběd v restauraci (bez nápojů)', 'vstupenky do ZOO']);
        if (sDani) {
          const c = r.int(200, 50000), zak = Math.round(c / k * 100) / 100, d = Math.round((c - zak) * 100) / 100;
          return {
            q: `Účtenka za ${what} zní na <b>${N(c)} Kč včetně DPH ${sz} %</b>. Kolik korun v ní je DPH (na haléře)?`,
            a: d, dec: 2, unit: 'Kč',
            steps: [`Z ceny s daní se nenásobí ${sz} %, ale dělí: § 37 písm. b) ZDPH`, `Cena bez daně: ${N(c)} / ${N(k)} = ${N(zak)} Kč`, `DPH = ${N(c)} − ${N(zak)} = <b>${N(d)} Kč</b>`]
          };
        }
        const z = r.int(20, 5000) * 10, d = Math.round(z * sz) / 100;
        return {
          q: `Cena za ${what} je <b>${N(z)} Kč bez DPH</b>, sazba ${sz} %. Kolik zaplatí zákazník včetně daně?`,
          a: z + d, dec: 2, unit: 'Kč',
          steps: [`Daň = základ × sazba (§ 37 písm. a)): ${N(z)} × ${N(sz / 100)} = ${N(d)} Kč`, `Cena s daní = ${N(z)} + ${N(d)} = <b>${N(z + d)} Kč</b>`]
        };
      }
    }
  ],
  // Roztřiď: items = [text, index přihrádky]
  sorts: [
    {
      topic: 'p1', title: 'Přímá, nebo nepřímá daň?', bins: ['Přímá', 'Nepřímá'],
      items: [['Daň z příjmů fyzických osob', 0], ['Daň z příjmů právnických osob', 0], ['Dorovnávací daň', 0], ['Daň z nemovitých věcí', 0], ['Daň, kterou nejde přesunout na jiného', 0], ['DPH', 1], ['Spotřební daň z alkoholu', 1], ['Clo', 1], ['Ekologická daň', 1], ['Daň placená v ceně zboží', 1]]
    },
    {
      topic: 'p1', title: 'Plátce, nebo poplatník?', bins: ['Plátce', 'Poplatník'],
      items: [['Zaměstnavatel u daně ze mzdy', 0], ['Výrobce u nepřímé daně', 0], ['Dovozce u nepřímé daně', 0], ['Kdo daň vypočte, srazí a odvede', 0], ['Firma, která srazí daň z DPP', 0], ['Zaměstnanec u daně ze mzdy', 1], ['Konečný spotřebitel u DPH', 1], ['Vlastník pozemku u daně z pozemků', 1], ['Provozovatel kamionu u daně silniční', 1], ['Ten, jehož příjem je dani podroben', 1], ['Studentka s DPP u srážkové daně', 1]]
    },
    {
      topic: 'p3', title: 'Sleva, odpočet, nebo osvobození?', bins: ['Sleva na dani', 'Odpočet od základu', 'Osvobozený příjem'],
      items: [['Základní sleva na poplatníka', 0], ['Sleva na manžela', 0], ['Sleva na invaliditu', 0], ['Sleva za zaměstnance se ZP', 0], ['Dar na veřejně prospěšný účel', 1], ['Úroky z hypotéky na bydlení', 1], ['Soukromé životní pojištění', 1], ['Daňová ztráta z minulých let', 1], ['Stipendium', 2], ['Dědictví', 2], ['Sociální transfery', 2], ['Penze do 36násobku minimální mzdy', 2]]
    },
    {
      topic: 'p4', title: 'Přičíst, nebo odečíst od zisku?', bins: ['Přičte se', 'Odečte se'],
      items: [['Pokuta zaúčtovaná v nákladech', 0], ['Penále z doměřené daně', 0], ['Pohoštění obchodních partnerů', 0], ['Účetní odpisy vyšší než daňové', 0], ['Manko nad náhradu škody', 0], ['Zaplacená DPPO v nákladech', 0], ['Daňové odpisy vyšší než účetní', 1], ['Osvobozený příjem ve výnosech', 1], ['Nezaplacená smluvní pokuta ve výnosech', 1], ['Příjem, který není předmětem daně', 1]]
    },
    {
      topic: 'p5', title: 'DPH 21 %, nebo 12 %?', bins: ['21 %', '12 %'],
      items: [['Ubytování v hotelu', 1], ['Chleba v pekárně', 1], ['Oběd v restauraci (bez nápojů)', 1], ['Jízdenka na tramvaj', 1], ['Vstupenka do kina', 1], ['Pitná voda z vodovodu', 1], ['Oprava auta', 0], ['Pivo v restauraci', 0], ['Notebook', 0], ['Účetní služby', 0], ['Benzín', 0], ['Kadeřnictví', 0]]
    },
    {
      topic: 'p5', title: 'Zdanitelné, nebo osvobozené plnění?', bins: ['Zdanitelné', 'Osvob. bez nároku', 'Osvob. s nárokem'],
      items: [['Prodej pečiva', 0], ['Oprava střechy', 0], ['Prodej nového notebooku', 0], ['Poskytnutí úvěru bankou', 1], ['Pojištění auta', 1], ['Nájem bytu', 1], ['Výuka ve škole', 1], ['Ošetření u lékaře', 1], ['Vývoz zboží do USA', 2], ['Dodání zboží plátci v Německu', 2]]
    },
    {
      topic: 'p6', title: 'Ve kterém zákoně to najdeš?', bins: ['Daně z příjmů', 'DPH', 'Nemovité věci'],
      items: [['Sazba 21 % u s.r.o.', 0], ['Sleva na poplatníka', 0], ['Odpočet daru', 0], ['Daňová ztráta', 0], ['Hranice obratu 2 000 000 Kč', 1], ['Kontrolní hlášení', 1], ['Přenesení daňové povinnosti', 1], ['Daň na výstupu', 1], ['Místní koeficient', 2], ['Sazba za m² u garáže', 2], ['Splátky do 31. 5. a 30. 11.', 2], ['Zastavěná plocha', 2]]
    },
    {
      topic: 'p6', title: 'Hmotný zákon, nebo daňový řád?', bins: ['Zákon o dani', 'Daňový řád'],
      items: [['Sazba daně', 0], ['Kdo je poplatník', 0], ['Osvobození od daně', 0], ['Základ daně', 0], ['Sleva na dani', 0], ['Lhůta 3 měsíce pro roční přiznání', 1], ['Zaokrouhlení daně na koruny nahoru', 1], ['Splatnost v poslední den lhůty', 1], ['Zálohy na stokoruny nahoru', 1], ['Vrácení přeplatku', 1]]
    }
  ],
  // Najdi chybu: právě jeden krok (bad) je špatně, další kroky pokračují z chybné hodnoty
  errs: [
    {
      topic: 'p3', title: 'Záloha na daň ze mzdy',
      q: 'Hrubá mzda 42 350 Kč, prohlášení k dani podepsané, jedno dítě. Jaká je měsíční záloha na daň?',
      steps: ['Hrubá mzda 42 350 Kč, slevy se uplatní, protože je podepsané prohlášení', 'Základ zálohy: 42 350 Kč → stovky dolů = 42 300 Kč', 'Daň 15 %: 42 300 × 0,15 = 6 345 Kč', 'Sleva na poplatníka: 6 345 − 2 570 = 3 775 Kč', 'Zvýhodnění na první dítě: 3 775 − 1 267 = 2 508 Kč, to je záloha'],
      bad: 1,
      fix: 'Základ měsíční zálohy se zaokrouhluje na celé stovky nahoru: 42 400 Kč. Daň je pak 6 360 Kč, po slevě 3 790 Kč a záloha 2 523 Kč. Dolů na stovky se zaokrouhluje až roční základ daně.'
    },
    {
      topic: 'p3', title: 'Čistá mzda',
      q: 'Hrubá mzda 38 000 Kč, prohlášení k dani podepsané, bez dětí. Jaká je čistá mzda?',
      steps: ['ZP 4,5 %: 38 000 × 0,045 = 1 710 Kč', 'SP 7,1 %: 38 000 × 0,071 = 2 698 Kč', 'Daň 15 %: 38 000 × 0,15 = 5 700 Kč', 'Záloha na daň = 5 700 Kč', 'Čistá mzda = 38 000 − 1 710 − 2 698 − 5 700 = 27 892 Kč'],
      bad: 3,
      fix: 'S podepsaným prohlášením se odečte sleva na poplatníka 2 570 Kč: záloha je 3 130 Kč a čistá mzda 30 462 Kč.'
    },
    {
      topic: 'p2', title: 'Daň ze stavebního pozemku',
      q: 'Stavební pozemek 850 m² v obci se 4 000 obyvateli, místní koeficient 1,5, inflační koeficient 1,0. Jaká je daň z pozemku?',
      steps: ['Sazba: 3,50 Kč/m² × 1,4 (obec do 6 000 obyvatel) = 4,90 Kč/m²', 'Výchozí daň: 850 × 4,90 × 1,0 = 4 165 Kč', 'Daň za výpočtový list: 4 165 × 1,5 = 6 247,50 → 6 247 Kč', 'Daň je přes 5 000 Kč, platí se ve dvou splátkách do 31. 5. a 30. 11.'],
      bad: 2,
      fix: 'Daň za výpočtový list se zaokrouhluje na celé koruny nahoru: 6 248 Kč. U daně z nemovitých věcí se nahoru zaokrouhluje základ, výchozí daň i daň.'
    },
    {
      topic: 'p3', title: 'Společník v.o.s. s živností',
      q: 'Zjednodušený příklad 2 z 5. přednášky (bez daru, zaměstnanců a ztráty v.o.s.): společníkovi připadá polovina základu daně v.o.s. 1 800 000 Kč. Má i řemeslnou živnost s příjmy 200 000 Kč a výdaji 80 % z příjmů. Jiné odpočty ani slevy kromě slevy na poplatníka nemá. Jaká je jeho daň?',
      steps: ['Podíl na základu v.o.s.: 1 800 000 × 50 % = 900 000 Kč', 'Živnost: dílčí základ = 200 000 × 0,8 = 160 000 Kč', 'Dílčí základ § 7 celkem: 900 000 + 160 000 = 1 060 000 Kč', 'Daň 15 %: 1 060 000 × 0,15 = 159 000 Kč', 'Po slevě na poplatníka: 159 000 − 30 840 = 128 160 Kč'],
      bad: 1,
      fix: '80 % z příjmů jsou výdaje, ne základ: 200 000 − 160 000 = 40 000 Kč. Základ je 940 000 Kč, daň 141 000 Kč a po slevě 110 160 Kč.'
    },
    {
      topic: 'p4', title: 'Zaokrouhlení u DPPO',
      q: 'S.r.o. má zisk před zdaněním 1 234 560 Kč, v nákladech je pokuta 15 000 Kč. Ztrátu ani dary nemá. Jaká je daň?',
      steps: ['Pokuta je daňově neuznatelná (§ 25), přičte se: 1 234 560 + 15 000 = 1 249 560 Kč', 'Základ zaokrouhlený na stovky dolů: 1 249 500 Kč', 'Daň 21 %: 1 249 500 × 0,21 = 262 395 Kč'],
      bad: 1,
      fix: 'Základ DPPO se zaokrouhluje na celé tisíce dolů (§ 20 odst. 11 a § 21 odst. 1 ZDP): 1 249 000 Kč, daň 262 290 Kč. Na stovky dolů se zaokrouhluje DPFO.'
    },
    {
      topic: 'p4', title: 'Limit darů u s.r.o.',
      q: 'Základ daně s.r.o. po úpravách výsledku hospodaření je 800 000 Kč, ztrátu nemá. Darovala 100 000 Kč univerzitě. Jaká je daň?',
      steps: ['Základ daně: 800 000 Kč', 'Limit darů: 10 % × 800 000 = 80 000 Kč', 'Odečte se celý dar: 800 000 − 100 000 = 700 000 Kč', 'Daň 21 %: 700 000 × 0,21 = 147 000 Kč'],
      bad: 2,
      fix: 'Odečíst jde jen do limitu 80 000 Kč (§ 20 odst. 8 ZDP): základ 720 000 Kč a daň 151 200 Kč.'
    },
    {
      topic: 'p5', title: 'DPH z ceny s daní',
      q: 'Faktura za opravu auta zní na 24 200 Kč včetně DPH 21 %. Kolik je DPH a jaký je základ daně?',
      steps: ['Oprava auta má základní sazbu 21 %', 'DPH = 24 200 × 0,21 = 5 082 Kč', 'Základ daně = 24 200 − 5 082 = 19 118 Kč'],
      bad: 1,
      fix: 'Z ceny s daní se daň počítá podle § 37 písm. b) ZDPH: 24 200 − 24 200 / 1,21 = 24 200 − 20 000 = 4 200 Kč. Základ je 20 000 Kč.'
    },
    {
      topic: 'p5', title: 'Odpočet u reprezentace',
      q: 'Plátce prodal za 300 000 Kč bez daně, nakoupil zboží za 200 000 Kč bez daně a pohostil obchodní partnery (DPH na účtu 2 100 Kč). Vše se sazbou 21 %. Jaká je vlastní daňová povinnost?',
      steps: ['Daň na výstupu: 300 000 × 0,21 = 63 000 Kč', 'Odpočet z nákupu zboží: 200 000 × 0,21 = 42 000 Kč', 'Odpočet z pohoštění partnerů: 2 100 Kč', 'Odpočet celkem: 42 000 + 2 100 = 44 100 Kč', 'Vlastní daňová povinnost: 63 000 − 44 100 = 18 900 Kč'],
      bad: 2,
      fix: 'Za reprezentaci nárok na odpočet není (§ 72 odst. 6 ZDPH). Odpočet je jen 42 000 Kč a vlastní daňová povinnost 21 000 Kč.'
    },
    {
      topic: 'p5', title: 'Kdy se stát plátcem',
      q: 'Obrat podnikatele za rok 2026 dosáhl 2 300 000 Kč, hranici 2 000 000 Kč překročil 3. 11. 2026. Od kdy je plátcem a kdy podá přihlášku?',
      steps: ['Obrat za kalendářní rok překročil 2 000 000 Kč', 'Částku 2 536 500 Kč nepřekročil', 'Plátcem je proto od 4. 11. 2026', 'Přihlášku podá do 10 pracovních dnů od 3. 11. 2026'],
      bad: 2,
      fix: 'Při obratu mezi 2 000 000 a 2 536 500 Kč je plátcem až od 1. 1. 2027 (§ 6 odst. 1 ZDPH), pokud si sám v přihlášce nezvolí dřívější den. Přihláška do 10 pracovních dnů (§ 94 odst. 1) platí.'
    }
  ]
});
