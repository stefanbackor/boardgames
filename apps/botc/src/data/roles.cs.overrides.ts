/**
 * Czech translations and overrides for Blood on the Clocktower roles.
 * This file contains translations for role names, abilities, and reminders.
 *
 * Auto-generated from roles.cs.json
 * Usage: Import this file and merge with the base roles data to get Czech localization.
 */

import { RoleTranslation } from './types'

export const roleTranslationsCs: Record<string, RoleTranslation> = {
  washerwoman: {
    name: 'Pradlena',
    ability: 'Začínáš s informací, že 1 ze 2 hráčů je konkrétní Měšťan.',
    reminders: ['Měšťan', 'Někdo jiný'],
    firstNightReminder:
      'Ukažte jí žeton Měšťana. Ukažte na oba hráče označené Pradleninými žetony MĚŠŤAN a NĚKDO JINÝ.',
  },
  librarian: {
    name: 'Knihovník',
    ability:
      'Začínáš s informací, že 1 ze 2 hráčů je konkrétní Podivín. (Nebo že ve hře není žádný Podivín.)',
    reminders: ['Podivín', 'Někdo jiný'],
    firstNightReminder:
      'Ukažte mu žeton Podivína. Ukažte na oba hráče označené Knihovníkovými žetony PODIVÍN a NĚKDO JINÝ.',
  },
  investigator: {
    name: 'Vyšetřovatel',
    ability: 'Začínáš s informací, že 1 ze 2 hráčů je konkrétní Přisluhovač.',
    reminders: ['Přisluhovač', 'Někdo jiný'],
    firstNightReminder:
      'Ukažte mu žeton Přisluhovače. Ukažte na oba hráče označené Vyšetřovatelovými žetony PŘISLUHOVAČ a NĚKDO JINÝ.',
  },
  chef: {
    name: 'Kuchař',
    ability: 'Začínáš s informací, kolik párů zlých hráčů je ve hře.',
    firstNightReminder: 'Ukažte počet prstů.',
  },
  empath: {
    name: 'Empat',
    ability: 'Každou noc se dozvíš, kolik z tvých 2 živých sousedů je zlých.',
    firstNightReminder: 'Ukažte počet prstů.',
    otherNightReminder: 'Ukažte počet prstů.',
  },
  fortuneteller: {
    name: 'Vědma',
    ability:
      'Každou noc vybereš 2 hráče: dozvíš se, je-li mezi nimi Démon. Jeden dobrý hráč se ti jeví jako Démon.',
    reminders: ['Návnada'],
    firstNightReminder:
      'Vědma vybere 2 hráče. Přikývněte, pokud je mezi nimi Démon (nebo NÁVNADA).',
    otherNightReminder:
      'Vědma vybere 2 hráče. Přikývněte, pokud je mezi nimi Démon (nebo NÁVNADA).',
  },
  undertaker: {
    name: 'Hrobník',
    ability: 'Každou noc* se dozvíš, která postava byla ten den popravena.',
    reminders: ['Popraven'],
    otherNightReminder:
      'Pokud byl dnes některý hráč popraven, ukažte Hrobníkovi žeton jeho postavy.',
  },
  monk: {
    name: 'Mnich',
    ability:
      'Každou noc* vybereš 1 hráče (ne sebe): tu noc je v bezpečí před Démonem.',
    reminders: ['Chráněný'],
    otherNightReminder: 'Mnich vybere 1 hráče.',
  },
  ravenkeeper: {
    name: 'Strážkyně krkavců',
    ability:
      'Pokud zemřeš v noci, budeš hned probuzena a vybereš 1 hráče: dozvíš se jeho postavu.',
    otherNightReminder:
      'Pokud dnes v noci Strážkyně krkavců zemřela, vybere 1 hráče. Ukažte jí žeton postavy tohoto hráče.',
  },
  virgin: {
    name: 'Panna',
    ability:
      'Když tě poprvé někdo nominuje a nominujícím je Měšťan, je ihned popraven.',
    reminders: ['Bez schopnosti'],
  },
  slayer: {
    name: 'Zabiják',
    ability:
      'Jednou za hru, během dne, veřejně označíš 1 hráče: Je-li to Démon, zemře.',
    reminders: ['Bez schopnosti'],
  },
  soldier: {
    name: 'Voják',
    ability: 'Jsi v bezpečí před Démonem.',
  },
  mayor: {
    name: 'Starosta',
    ability:
      'Jsou-li naživu pouze 3 hráči a neproběhne žádná poprava, tvůj tým vyhrává. Pokud v noci zemřeš, může namísto tebe zemřít jiný hráč.',
  },
  butler: {
    name: 'Sluha',
    ability:
      'Každou noc vybereš 1 hráče (ne sebe): následující den můžeš hlasovat pouze tehdy, pokud hlasuje i tento hráč.',
    reminders: ['Pán'],
    firstNightReminder: 'Sluha si vybere 1 hráče.',
    otherNightReminder: 'Sluha si vybere 1 hráče.',
  },
  drunk: {
    name: 'Opilec',
    ability: 'Nevíš, že jsi Opilec. Myslíš si, že jsi Měšťan, ale nejsi.',
    remindersGlobal: ['Opilý'],
  },
  recluse: {
    name: 'Samotář',
    ability:
      'Můžeš se jevit jako zlý, jako Přisluhovač nebo Démon, i když jsi mrtvý.',
  },
  saint: {
    name: 'Světec',
    ability: 'Pokud zemřeš popravou, tvůj tým prohrává.',
  },
  poisoner: {
    name: 'Travič',
    ability:
      'Každou noc vybereš 1 hráče: je otrávený po celou tuto noc a následující den.',
    reminders: ['Otrávený'],
    firstNightReminder: 'Travič vybere 1 hráče.',
    otherNightReminder: 'Travič vybere 1 hráče.',
  },
  spy: {
    name: 'Špeh',
    ability:
      'Každou noc nahlédneš do grimoáru. Můžeš se jevit jako dobrý, Měšťan, nebo Podivín, i když jsi mrtvý.',
    firstNightReminder: 'Ukažte mu grimoár na tak dlouho, jak potřebuje.',
    otherNightReminder: 'Ukažte mu grimoár na tak dlouho, jak potřebuje.',
  },
  scarletwoman: {
    name: 'Šarlatová žena',
    ability:
      'Pokud je naživu alespoň 5 hráčů a zemře Démon, stáváš se Démonem. (Pocestní se nepočítají.)',
    reminders: ['Démon'],
    otherNightReminder:
      'Pokud se dnes Šarlatová žena stala Démonem, ukažte jí žeton JSI a pak žeton Démona.',
  },
  baron: {
    name: 'Baron',
    ability: 'Ve hře jsou dva Podivíni navíc. [+2 Podivíni]',
  },
  imp: {
    name: 'Čert',
    ability:
      'Každou noc* vybereš 1 hráče: ten zemře. Pokud takto zabiješ sebe, Přisluhovač se stane Čertem.',
    reminders: ['Mrtvý'],
    otherNightReminder:
      'Čert vybere 1 hráče. Pokud Čert vybere sám sebe: Nahraďte žeton 1 živého Přisluhovače náhradním žetonem Čerta. Uspěte starého Čerta. Probuďte nového Čerta. Ukažte mu žeton JSI a pak žeton Čerta.',
  },
  bureaucrat: {
    name: 'Byrokrat',
    ability:
      'Každou noc vybereš 1 hráče (ne sebe): jeho hlas se následující den počítá za 3 hlasy.',
    reminders: ['3 hlasy'],
    firstNightReminder: 'Byrokrat vybere 1 hráče.',
    otherNightReminder: 'Byrokrat vybere 1 hráče.',
  },
  thief: {
    name: 'Zloděj',
    ability:
      'Každou noc vybereš 1 hráče (ne sebe): jeho hlas je následující den negativní.',
    reminders: ['Negativní hlas'],
    firstNightReminder: 'Zloděj vybere 1 hráče.',
    otherNightReminder: 'Zloděj vybere 1 hráče.',
  },
  gunslinger: {
    name: 'Pistolník',
    ability:
      'Každý den po sečtení hlasů prvního hlasování můžeš vybrat 1 hráče, který hlasoval: ten zemře.',
  },
  scapegoat: {
    name: 'Obětní beránek',
    ability:
      'Pokud je popraven hráč tvé příslušnosti, můžeš být popraven místo něj.',
  },
  beggar: {
    name: 'Žebrák',
    ability:
      'K hlasování musíš použít hlasovací žeton. Pokud ti mrtvý hráč dá svůj hlasovací žeton, dozvíš se jeho příslušnost. Jsi zdravý a střízlivý.',
  },
  grandmother: {
    name: 'Babička',
    ability:
      'Začínáš s informací o jednom dobrém hráči a jeho postavě. Pokud ho zabije Démon, zemřeš také.',
    reminders: ['Vnouče', 'Mrtvý'],
    firstNightReminder:
      'Ukažte na hráče, který je její vnouče a ukažte jí žeton jeho postavy.',
    otherNightReminder: 'Pokud Démon zabil vnouče, Babička zemře.',
  },
  sailor: {
    name: 'Námořník',
    ability:
      'Každou noc vybereš 1 živého hráče: buď ty, nebo on jste až do soumraku opilí. Nemůžeš zemřít.',
    reminders: ['Opilý'],
    firstNightReminder: 'Námořník vybere 1 živého hráče.',
    otherNightReminder: 'Námořník vybere 1 živého hráče.',
  },
  chambermaid: {
    name: 'Komorná',
    ability:
      'Každou noc vybereš 2 živé hráče (ne sebe): dozvíš se, kolik z nich bylo tu noc probuzeno na základě jejich schopnosti.',
    firstNightReminder: 'Komorná vybere 2 živé hráče. Ukažte počet prstů.',
    otherNightReminder: 'Komorná vybere 2 živé hráče. Ukažte počet prstů.',
  },
  exorcist: {
    name: 'Exorcista',
    ability:
      'Každou noc* vybereš 1 hráče (jiného než tu minulou): pokud to bude Démon, dozví se, kdo jsi, ale tu noc se neprobudí.',
    reminders: ['Vybraný'],
    otherNightReminder:
      'Exorcista vybere 1 hráče. Uspěte Exorcistu. Pokud Exorcista vybral Démona: Probuďte Démona. Ukažte mu žeton TATO POSTAVA TĚ VYBRALA a žeton Exorcisty. Ukažte na Exorcistu.',
  },
  innkeeper: {
    name: 'Hostinský',
    ability:
      'Každou noc* vybereš 2 hráče: tu noc nemůžou zemřít, ale 1 z nich je až do soumraku opilý.',
    reminders: ['Chráněný', 'Opilý'],
    otherNightReminder: 'Hostinský vybere 2 hráče.',
  },
  gambler: {
    name: 'Gambler',
    ability:
      'Každou noc* vybereš 1 hráče a zkusíš uhodnout jeho postavu: pokud bude tvůj tip špatný, zemřeš.',
    reminders: ['Mrtvý'],
    otherNightReminder: 'Gambler vybere 1 hráče a 1 postavu.',
  },
  gossip: {
    name: 'Drbna',
    ability:
      'Každý den můžeš učinit veřejné prohlášení. Pokud bude pravdivé, tu noc někdo zemře.',
    reminders: ['Mrtvý'],
    otherNightReminder: 'Pokud se Drbně podařilo zabít hráče, zemře.',
  },
  courtier: {
    name: 'Lichotník',
    ability:
      'Jednou za hru, v noci, vybereš 1 postavu: bude opilá 3 noci a 3 dny.',
    reminders: ['Opilý 3', 'Opilý 2', 'Opilý 1', 'Bez schopnosti'],
    firstNightReminder: 'Lichotník může vybrat 1 postavu.',
    otherNightReminder: 'Lichotník může vybrat 1 postavu.',
  },
  professor: {
    name: 'Profesor',
    ability:
      'Jednou za hru, v noci*, vybereš 1 mrtvého hráče: pokud je to Měšťan, je oživen.',
    reminders: ['Živý', 'Bez schopnosti'],
    otherNightReminder: 'Profesor může vybrat 1 mrtvého hráče.',
  },
  minstrel: {
    name: 'Pěvec',
    ability:
      'Když Přisluhovač zemře popravou, všichni ostatní hráči (až na Pocestné) jsou až do soumraku dalšího dne opilí.',
    reminders: ['Všichni jsou opilí'],
  },
  tealady: {
    name: 'Čajová dáma',
    ability:
      'Pokud jsou oba tví nejbližší živí sousedé (1 z každé strany) na straně dobra, nemohou zemřít.',
    reminders: ['Nemůže zemřít'],
  },
  pacifist: {
    name: 'Pacifista',
    ability: 'Popravení hráči dobra nemusí zemřít.',
  },
  fool: {
    name: 'Šašek',
    ability: 'Když máš zemřít poprvé, nezemřeš.',
    reminders: ['Bez schopnosti'],
  },
  tinker: {
    name: 'Dráteník',
    ability: 'Můžeš kdykoli zemřít.',
    reminders: ['Mrtvý'],
    otherNightReminder: 'Dráteník může zemřít.',
  },
  moonchild: {
    name: 'Dítě měsíce',
    ability:
      'Když se dozvíš o své smrti, veřejně vybereš 1 živého hráče. Pokud je na straně dobra, tu noc zemře.',
    reminders: ['Mrtvý'],
    otherNightReminder:
      'Pokud se Dítěti měsíce podařilo zabít dobrého hráče, zemře.',
  },
  goon: {
    name: 'Hňup',
    ability:
      'Každou noc první hráč, který tě označí na základě své schopnosti, je až do soumraku opilý. Získáváš jeho příslušnost.',
    reminders: ['Opilý'],
  },
  lunatic: {
    name: 'Blázen',
    ability:
      'Myslíš si, že jsi Démon, ale nejsi. Démon ví, kdo jsi a koho v noci vybíráš.',
    reminders: ['Útok 1', 'Útok 2', 'Útok 3'],
    firstNightReminder:
      'Pokud je ve hře alespoň 7 hráčů, probuďte Blázna. Ukažte mu žeton TOTO JSOU TVÍ PŘISLUHOVAČI. Ukažte na libovolné hráče. Ukažte mu žeton TYTO POSTAVY NEJSOU VE HŘE. Ukažte mu 3 žetony dobrých postav. Uspěte Blázna. Probuďte Démona. Ukažte mu žeton JSI a pak žeton Démona. Ukažte mu žeton TENTO HRÁČ JE a pak žeton Blázna. Ukažte na Blázna.',
    otherNightReminder:
      'Udělejte vše tak, aby to vypadalo, že jedná skutečný Démon. Uspěte Blázna. Probuďte Démona. Ukažte mu žeton Blázna a ukažte na Blázna, pak na hráče, které Blázen vybral.',
  },
  godfather: {
    name: 'Kmotr',
    ability:
      'Začínáš s informací, kteří Podivíni jsou ve hře. Pokud 1 z nich ve dne zemře, vybereš tu noc 1 hráče: ten zemře. [-1 nebo +1 Podivín]',
    reminders: ['Dnes zemřel', 'Mrtvý'],
    firstNightReminder: 'Ukažte mu žetony postav všech podivínů ve hře.',
    otherNightReminder: 'Pokud dnes zemřel Podivín, Kmotr vybere hráče.',
  },
  devilsadvocate: {
    name: 'Ďáblův advokát',
    ability:
      'Každou noc vybereš 1 živého hráče (jiného než tu minulou): pokud by měl být následující den popraven, nezemře.',
    reminders: ['Přežije popravu'],
    firstNightReminder: 'Ďáblův advokát vybere 1 živého hráče.',
    otherNightReminder: 'Ďáblův advokát vybere 1 živého hráče.',
  },
  assassin: {
    name: 'Nájemný vrah',
    ability:
      'Jednou za hru, v noci*, vybereš 1 hráče: ten zemře, i pokud by z jakéhokoli důvodu nemohl.',
    reminders: ['Mrtvý', 'Bez schopnosti'],
    otherNightReminder: 'Nájemný vrah může vybrat 1 hráče.',
  },
  mastermind: {
    name: 'Strůjce',
    ability:
      'Pokud Démon zemře popravou (což obvykle znamená konec hry), hraje se ještě 1 den. Je-li pak někdo popraven, jeho tým prohrává.',
  },
  zombuul: {
    name: 'Zombuul',
    ability:
      'Každou noc*, pokud ten den nikdo nezemřel, vybereš 1 hráče: ten zemře. Když zemřeš poprvé, žiješ a jevíš se jako mrtvý.',
    reminders: ['Dnes zemřel', 'Mrtvý'],
    otherNightReminder: 'Pokud dnes nikdo nezemřel, Zombuul vybere 1 hráče.',
  },
  pukka: {
    name: 'Pukka',
    ability:
      'Každou noc vybereš 1 hráče: je otrávený. Hráč otrávený předchozí noc zemře a přestane být otrávený.',
    reminders: ['Otrávený', 'Mrtvý'],
    firstNightReminder: 'Pukka vybere 1 hráče.',
    otherNightReminder:
      'Pukka vybere 1 hráče. Hráč otrávený předchozí noc zemře a přestane být otrávený.',
  },
  shabaloth: {
    name: 'Shabaloth',
    ability:
      'Každou noc* vybereš 2 hráče: ti zemřou. Mrtvý hráč, kterého jsi vybral minulou noc, může být vyvržen zpět (oživen).',
    reminders: ['Mrtvý', 'Živý'],
    otherNightReminder:
      'Hráč vybraný Shabalothem předchozí noc může být vyvržen zpět. Shabaloth vybere 2 hráče.',
  },
  po: {
    name: 'Pó',
    ability:
      'Každou noc* můžeš vybrat 1 hráče: ten zemře. Pokud ses naposled rozhodl nikoho nevybrat, tuto noc vybereš 3 hráče.',
    reminders: ['Mrtvý', '3 útoky'],
    otherNightReminder:
      'Pó buď vybere 1 hráče, NEBO vybere 3 hráče, pokud naposledy nevybral nikoho.',
  },
  apprentice: {
    name: 'Učedník',
    ability:
      'Během své první noci získáváš schopnost Měšťana nebo Přisluhovače dle své příslušnosti.',
    reminders: ['Je učedník'],
    firstNightReminder:
      'Ukažte Učedníkovi žeton JSI a pak žeton Měšťana nebo Přisluhovače. Prohoďte žeton Učedníka za žeton Měšťana nebo Přisluhovače.',
  },
  matron: {
    name: 'Matrona',
    ability:
      'Každý den můžeš až třikrát vybrat 2 hráče, kteří si prohodí svá místa. Hráči nemohou odejít ze svého místa k soukromému hovoru.',
  },
  judge: {
    name: 'Soudce',
    ability:
      'Jednou za hru, pokud nominoval jiný hráč, můžeš rozhodnout o výsledku této nominace (odsouzení nebo omilostnění).',
    reminders: ['Bez schopnosti'],
  },
  bishop: {
    name: 'Biskup',
    ability:
      'Jen vypravěč může nominovat. Každý den musí být nominován alespoň 1 hráč z opačného týmu.',
    reminders: ['Nominuje dobro', 'Nominuje zlo'],
  },
  voudon: {
    name: 'Vudun',
    ability:
      'Pouze ty a mrtví můžete hlasovat. Nepotřebují k tomu hlasovací žeton. Minimální počet hlasů není potřeba.',
  },
  clockmaker: {
    name: 'Hodinář',
    ability:
      'Začínáš s informací, kolik kroků je Démon od svého nejbližšího Přisluhovače.',
    firstNightReminder: 'Ukažte počet prstů.',
  },
  dreamer: {
    name: 'Snílek',
    ability:
      'Každou noc vybereš 1 hráče (ne sebe ani Pocestného): dozvíš se 1 dobrou a 1 zlou postavu. Jednou z nich je vybraný hráč.',
    firstNightReminder:
      'Snílek ukáže na 1 hráče. Ukažte mu 1 žeton dobré postavy a 1 žeton zlé postavy. 1 z toho musí být správný žeton postavy vybraného hráče.',
    otherNightReminder:
      'Snílek ukáže na 1 hráče. Ukažte mu 1 žeton dobré postavy a 1 žeton zlé postavy. 1 z toho musí být správný žeton postavy vybraného hráče.',
  },
  snakecharmer: {
    name: 'Zaklínač hadů',
    ability:
      'Každou noc vybereš 1 živého hráče: pokud je to Démon, prohodíte si postavu i příslušnost a on je otrávený.',
    reminders: ['Otrávený'],
    firstNightReminder:
      'Zaklínač hadů vybere 1 hráče. Pokud vybral Démona: Ukažte mu žeton JSI a žeton Démona. Ukažte palec dolů. Prohoďte žetony Zaklínače hadů a Démona. Uspěte starého Zaklínače hadů. Probuďte starého Démona. Ukažte mu žeton JSI a žeton Zaklínače hadů. Ukažte palec nahoru.',
    otherNightReminder:
      'Zaklínač hadů vybere 1 hráče. Pokud vybral Démona: Ukažte mu žeton JSI a žeton Démona. Ukažte palec dolů. Prohoďte žetony Zaklínače hadů a Démona. Uspěte starého Zaklínače hadů. Probuďte starého Démona. Ukažte mu žeton JSI a žeton Zaklínače hadů. Ukažte palec nahoru.',
  },
  mathematician: {
    name: 'Matematik',
    ability:
      'Každou noc se dozvíš, kolik schopností hráčů fungovalo abnormálně (od úsvitu) v důsledku schopnosti jiné postavy.',
    reminders: ['Abnormální'],
    firstNightReminder: 'Ukažte počet prstů.',
    otherNightReminder: 'Ukažte počet prstů.',
  },
  flowergirl: {
    name: 'Květinářka',
    ability: 'Každou noc* se dozvíš, zda Démon ten den hlasoval.',
    reminders: ['Démon hlasoval', 'Démon nehlasoval'],
    otherNightReminder: 'Přikývněte, nebo zavrťte hlavou.',
  },
  towncrier: {
    name: 'Městský vyvolávač',
    ability: 'Každou noc* se dozvíš, zda Přisluhovač ten den nominoval.',
    reminders: ['Přisluhovač nenominoval', 'Přisluhovač nominoval'],
    otherNightReminder: 'Přikývněte, nebo zavrťte hlavou.',
  },
  oracle: {
    name: 'Věštec',
    ability: 'Každou noc* se dozvíš, kolik zlých hráčů je mrtvých.',
    otherNightReminder: 'Ukažte počet prstů.',
  },
  savant: {
    name: 'Učenec',
    ability:
      'Každý den můžeš přijít soukromě za vypravěčem a dozvědět se od něj 2 informace. Jedna z nich je pravdivá, jedna falešná.',
  },
  seamstress: {
    name: 'Švadlena',
    ability:
      'Jednou za hru, v noci, vybereš 2 hráče (ne sebe): dozvíš se, zda je jejich příslušnost stejná.',
    reminders: ['Bez schopnosti'],
    firstNightReminder:
      'Švadlena může vybrat 2 hráče. Přikývněte, nebo zavrťte hlavou.',
    otherNightReminder:
      'Švadlena může vybrat 2 hráče. Přikývněte, nebo zavrťte hlavou.',
  },
  philosopher: {
    name: 'Filozof',
    ability:
      'Jednou za hru, v noci, vybereš 1 dobrou postavu: získáš její schopnost. Pokud je tato postava ve hře, stává se opilou.',
    reminders: ['Opilý', 'Je Filozof'],
    firstNightReminder:
      'Filosof může vybrat 1 postavu. V případě potřeby mu prohoďte žeton postavy.',
    otherNightReminder:
      'Filosof může vybrat 1 postavu. V případě potřeby mu prohoďte žeton postavy.',
  },
  artist: {
    name: 'Umělec',
    ability:
      'Jednou za hru, během dne, soukromě položíš vypravěči jakoukoli otázku, na kterou může odpovědět „ano/ne“.',
    reminders: ['Bez schopnosti'],
  },
  juggler: {
    name: 'Kejklíř',
    ability:
      'Během svého prvního dne můžeš veřejně tipovat postavy až 5 hráčů. Tu noc se dozvíš, kolik jsi jich uhodl správně.',
    reminders: ['Správně'],
    otherNightReminder: 'Ukažte počet prstů.',
  },
  sage: {
    name: 'Mudrc',
    ability: 'Pokud tě zabije Démon, dozvíš se, že je to 1 ze 2 hráčů.',
    otherNightReminder:
      'Pokud Mudrce zabil Démon, probuďte Mudrce a ukažte na 2 hráče. 1 z nich musí být Démon.',
  },
  mutant: {
    name: 'Mutant',
    ability:
      'Pokud jsi „posedlý“ představou, že jsi Podivín, můžeš být popraven.',
  },
  sweetheart: {
    name: 'Zlatíčko',
    ability: 'Když zemřeš, 1 hráč je odteď trvale opilý.',
    reminders: ['Opilý'],
    otherNightReminder:
      'Pokud Zlatíčko zemřelo, 1 hráč se ihned stal opilým. Pokud jste tak ještě neučinili, udělejte to teď.',
  },
  barber: {
    name: 'Holič',
    ability:
      'Pokud jsi tento den nebo tuto noc zemřel, Démon může vybrat 2 hráče (ne dalšího Démona), kteří si prohodí postavy.',
    reminders: ['Stříhání dnes v noci'],
    otherNightReminder:
      'Pokud tento den nebo tuto noc Holič zemřel, ukažte Démonovi žeton TATO POSTAVA TĚ VYBRALA a žeton Holiče. Pokud Démon vybere 2 hráče, jednoho po druhém je probuďte. Ukažte jim žeton JSI a žeton jejich nové postavy.',
  },
  klutz: {
    name: 'Nešika',
    ability:
      'Když se dozvíš o své smrti, veřejně vybereš 1 živého hráče: pokud je zlý, tvůj tým prohrává.',
  },
  eviltwin: {
    name: 'Zlé dvojče',
    ability:
      'Ty a hráč druhé strany o sobě víte. Pokud je ten dobrý z vás popraven, zlo vyhrává. Dobro nemůže vyhrát, jste-li oba naživu.',
    reminders: ['Dvojče'],
    firstNightReminder:
      'Probuďte obě dvojčata. Nechte je navázat oční kontakt. Ukažte žeton postavy Dobrého dvojčete Zlému dvojčeti a naopak.',
  },
  witch: {
    name: 'Čarodějnice',
    ability:
      'Každou noc vybereš 1 hráče: pokud bude následující den nominovat, zemře. O tuto schopnost přicházíš, pokud jsou naživu pouze 3 hráči.',
    reminders: ['Prokletý'],
    firstNightReminder: 'Čarodějnice vybere 1 hráče.',
    otherNightReminder: 'Čarodějnice vybere 1 hráče.',
  },
  cerenovus: {
    name: 'Cerenovus',
    ability:
      'Každou noc vybereš 1 hráče a 1 dobrou postavu: následující den musí být vybraný hráč „posedlý“ představou, že je tou postavou, jinak může být popraven.',
    reminders: ['Posedlý'],
    firstNightReminder:
      'Cerenovus vybere 1 hráče a 1 postavu. Uspěte Cerenovuse. Probuďte vybraného hráče. Ukažte mu žeton TATO POSTAVA TĚ VYBRALA, žeton Cerenovuse a pak žeton postavy, kterou má být posedlý.',
    otherNightReminder:
      'Cerenovus vybere 1 hráče a 1 postavu. Uspěte Cerenovuse. Probuďte vybraného hráče. Ukažte mu žeton TATO POSTAVA TĚ VYBRALA, žeton Cerenovuse a pak žeton postavy, kterou má být posedlý.',
  },
  pithag: {
    name: 'Ježibaba',
    ability:
      'Každou noc* vybereš 1 hráče a 1 postavu, kterou se vybraný hráč stane (pokud není ve hře). Pokud je takto stvořen Démon, tu noc může zemřít kdokoli.',
    otherNightReminder:
      'Ježibaba vybere 1 hráče a 1 postavu. Pokud vybere postavu, která není ve hře: Uspěte Ježibabu. Probuďte vybraného hráče. Ukažte mu žeton JSI a jeho nový žeton postavy.',
  },
  fanggu: {
    name: 'Fang Gu',
    ability:
      'Každou noc* vybereš 1 hráče: ten zemře. Když takto poprvé zabiješ Podivína, stane se zlým Fang Guem a ty zemřeš namísto něj. [+1 Podivín]',
    reminders: ['Mrtvý', 'Jednou'],
    otherNightReminder:
      'Fang Gu vybere 1 hráče. Pokud vybral Podivína (jen jednou za hru): Nahraďte žeton tohoto Podivína náhradním žetonem Fang Gu. Uspěte Fang Gu. Probuďte vybraného hráče. Ukažte mu žeton JSI a žeton Fang Gu. Ukažte mu palec dolů.',
  },
  vigormortis: {
    name: 'Vigormortis',
    ability:
      'Každou noc* vybereš 1 hráče: ten zemře. Přisluhovači, které zabiješ, si ponechají svou schopnost a otráví 1 svého sousedícího Měšťana. [-1 Podivín]',
    reminders: ['Mrtvý', 'Má schopnost', 'Otrávený'],
    otherNightReminder:
      'Vigormortis vybere 1 hráče. Pokud vybral Přisluhovače, otravte 1 sousedícího Měšťana.',
  },
  nodashii: {
    name: 'No Dashii',
    ability:
      'Každou noc* vybereš 1 hráče: ten zemře. Dva tví sousedící Měšťané (1 z každé strany) jsou otráveni.',
    reminders: ['Mrtvý', 'Otrávený'],
    otherNightReminder: 'No Dashii vybere 1 hráče.',
  },
  vortox: {
    name: 'Vortox',
    ability:
      'Každou noc* vybereš 1 hráče: ten zemře. Schopnosti Měšťanů dávají falešné informace. Pokud v některý den nikdo není popraven, zlo vyhrává.',
    reminders: ['Mrtvý'],
    otherNightReminder: 'Vortox vybere 1 hráče.',
  },
  barista: {
    name: 'Kavárník',
    ability:
      'Každou noc až do soumraku: buď 1) se jeden hráč stane střízlivým a zdravým a dostane pravdivé informace, nebo 2) jeho schopnost bude fungovat dvakrát. Hráč se dozví, co z toho platí.',
    reminders: ['Střízlivý a zdravý', 'Schopnost dvakrát', '?'],
    firstNightReminder:
      'Vyberte 1 hráče. Probuďte ho, ukažte mu žeton TATO POSTAVA TĚ VYBRALA a žeton Kavárníka, pak ukažte počet prstů.',
    otherNightReminder:
      'Vyberte 1 hráče. Probuďte ho, ukažte mu žeton TATO POSTAVA TĚ VYBRALA a žeton Kavárníka, pak ukažte počet prstů.',
  },
  harlot: {
    name: 'Nevěstka',
    ability:
      'Každou noc* vybereš 1 živého hráče: pokud bude souhlasit, dozvíš se jeho postavu, ale oba můžete zemřít.',
    reminders: ['Mrtvý'],
    otherNightReminder:
      'Nevěstka vybere 1 živého hráče. Uspěte Nevěstku. Probuďte vybraného hráče, ukažte mu žeton TATO POSTAVA TĚ VYBRALA, pak žeton Nevěstky. Pokud hráč přikývne, probuďte Nevěstku a ukažte jí žeton postavy vybraného hráče. Oba hráči mohou zemřít.',
  },
  butcher: {
    name: 'Řezník',
    ability: 'Každý den, po první popravě můžeš nominovat znovu.',
  },
  bonecollector: {
    name: 'Sběratel kostí',
    ability:
      'Jednou za hru, v noci*, vybereš 1 mrtvého hráče: až do soumraku má zpět svou schopnost.',
    reminders: ['Bez schopnosti', 'Má schopnost'],
    otherNightReminder:
      'Sběratel kostí může vybrat 1 mrtvého hráče. V případě potřeby vybraného hráče probuďte, aby použil svou schopnost.',
  },
  deviant: {
    name: 'Deviant',
    ability: 'Pokud během dne sršíš vtipem, nemůžeš ten den zemřít vyhoštěním.',
  },
  noble: {
    name: 'Šlechtic',
    ability: 'Začínáš s informací o 3 hráčích, z nichž přesně 1 je zlý.',
    reminders: ['Viděný'],
    firstNightReminder: 'Ukažte na 3 hráče označené žetony VIDĚNÝ.',
  },
  bountyhunter: {
    name: 'Lovec odměn',
    ability:
      'Začínáš s informací o 1 zlém hráči. Pokud tento hráč zemře, dozvíš se dalšího zlého hráče. [1 Měšťan je zlý]',
    reminders: ['Viděný'],
    firstNightReminder: 'Ukažte na hráče označeného žetonem VIDĚNÝ.',
    otherNightReminder:
      'Pokud hráč označený žetonem VIDĚNÝ tento den nebo tuto noc zemřel, ukažte na nového hráče označeného žetonem VIDĚNÝ.',
  },
  pixie: {
    name: 'Skřítek',
    ability:
      'Začínáš s informací o 1 Měšťanovi, který je ve hře. Pokud jsi posedlý, že jsi tato postava, získáš jeho schopnost, když zemře.',
    reminders: ['Posedlý', 'Má schopnost'],
    firstNightReminder: 'Ukažte mu žeton Měšťana označeného žetonem POSEDLÝ.',
  },
  general: {
    name: 'Generál',
    ability:
      'Každou noc se dozvíš, která strana má podle vypravěče navrch. Dobro, zlo, nebo nikdo.',
    firstNightReminder: 'Ukažte palec nahoru, dolů, nebo do strany.',
    otherNightReminder: 'Ukažte palec nahoru, dolů, nebo do strany.',
  },
  preacher: {
    name: 'Kazatel',
    ability:
      'Každou noc vybereš 1 hráče. Pokud to je Přisluhovač, dozví se to. Všichni takto vybraní Přisluhovači ztrácejí svou schopnost.',
    reminders: ['Bez schopnosti'],
    firstNightReminder:
      'Kazatel vybere 1 hráče. Pokud vybral Přisluhovače: Uspěte Kazatele. Probuďte vybraného hráče. Ukažte mu žeton TATO POSTAVA TĚ VYBRALA a žeton Kazatele.',
    otherNightReminder:
      'Kazatel vybere 1 hráče. Pokud vybral Přisluhovače: Uspěte Kazatele. Probuďte vybraného hráče. Ukažte mu žeton TATO POSTAVA TĚ VYBRALA a žeton Kazatele.',
  },
  villageidiot: {
    name: 'Vesnický pobuda',
    ability:
      'Každou noc vybereš 1 hráče: dozvíš se jeho příslušnost. [+0 až +2 Vesnických pobudů, přičemž jeden z těch dalších je opilý.]',
    reminders: ['Opilý'],
    firstNightReminder:
      'Pokud je ve hře více Vesnických pobudů, označte jednoho z nich žetonem OPILÝ. Probouzejte Vesnické pobudy jednoho po druhém, každý vybere 1 hráče. Ukažte palec nahoru, nebo dolů.',
    otherNightReminder:
      'Probouzejte Vesnické pobudy jednoho po druhém, každý vybere 1 hráče. Ukažte palec nahoru, nebo dolů.',
  },
  king: {
    name: 'Král',
    ability:
      'Každou noc, pokud je mrtvých stejně nebo více než živých, se dozvíš jednu živou postavu. Démon ví, že jsi Král.',
    firstNightReminder:
      'Probuďte Démona. Ukažte mu žeton TENTO HRÁČ JE a žeton Krále, pak ukažte na Krále.',
    otherNightReminder:
      'Pokud je mrtvých stejně nebo více než živých, ukažte Králi žeton postavy 1 živého hráče.',
  },
  balloonist: {
    name: 'Balonář',
    ability:
      'Každou noc se dozvíš o 1 hráči jiného typu postavy než noc minulou. [+0 nebo +1 Podivín]',
    reminders: ['Viděný'],
    firstNightReminder: 'Ukažte na libovolného hráče.',
    otherNightReminder:
      'Ukažte na hráče s jiným typem postavy, než měl naposledy ukázaný hráč.',
  },
  cultleader: {
    name: 'Vůdce sekty',
    ability:
      'Každou noc získáváš příslušnost svého živého souseda. Pokud se do tvé sekty přidají všichni dobří hráči, tvůj tým vyhrává.',
    firstNightReminder:
      'Vůdce sekty může změnit stranu. Pokud se tak stane, ukažte mu žeton JSI a palec nahoru, nebo dolů.',
    otherNightReminder:
      'Vůdce sekty může změnit stranu. Pokud se tak stane, ukažte mu žeton JSI a palec nahoru, nebo dolů.',
  },
  lycanthrope: {
    name: 'Vlkodlak',
    ability:
      'Každou noc* vybereš 1 živého hráče: pokud je na straně dobra, zemře, ale Démon tuto noc nezabíjí. Jeden dobrý hráč se jeví jako zlý.',
    reminders: ['Faux paw', 'Mrtvý'],
    otherNightReminder: 'Vlkodlak vybere 1 hráče.',
  },
  amnesiac: {
    name: 'Amnesiak',
    ability:
      'Nevíš, jakou máš schopnost. Každý den ji zkusíš u vypravěče v soukromí uhodnout. Dozvíš se, jak přesný je tvůj odhad.',
    reminders: ['?'],
    firstNightReminder:
      'Udělejte vše potřebné, aby se naplnila schopnost Amnesiaka.',
    otherNightReminder:
      'Udělejte vše potřebné, aby se naplnila schopnost Amnesiaka.',
  },
  nightwatchman: {
    name: 'Noční hlídka',
    ability:
      'Jednou za hru, v noci, vybereš 1 hráče: dozví se, že jsi Noční hlídka.',
    reminders: ['Bez schopnosti'],
    firstNightReminder:
      'Noční hlídka může vybrat 1 hráče. Uspěte Noční hlídku. Probuďte vybraného hráče. Ukažte mu žeton TENTO HRÁČ JE a žeton Noční hlídky, pak ukažte na Noční hlídku.',
    otherNightReminder:
      'Noční hlídka může vybrat 1 hráče. Uspěte Noční hlídku. Probuďte vybraného hráče. Ukažte mu žeton TENTO HRÁČ JE a žeton Noční hlídky, pak ukažte na Noční hlídku.',
  },
  engineer: {
    name: 'Mechanik',
    ability:
      'Jednou za hru, v noci, vybereš, kteří Přisluhovači nebo který Démon je ve hře.',
    reminders: ['Bez schopnosti'],
    firstNightReminder:
      'Mechanik může vybrat Přisluhovače, nebo Démony. Uspěte Mechanika. Probuďte vybrané hráče jednoho po druhém. Ukažte jim žeton JSI a žeton jejich nové postavy.',
    otherNightReminder:
      'Mechanik může vybrat Přisluhovače, nebo Démony. Uspěte Mechanika. Probuďte vybrané hráče jednoho po druhém. Ukažte jim žeton JSI a žeton jejich nové postavy.',
  },
  fisherman: {
    name: 'Rybář',
    ability:
      'Jednou za hru, během dne, můžeš soukromě zajít za vypravěčem a získat radu, která tvému týmu pomůže vyhrát.',
    reminders: ['Bez schopnosti'],
  },
  huntsman: {
    name: 'Lovec',
    ability:
      'Jednou za hru, v noci, vybereš 1 živého hráče: pokud je to Kráska, stane se Měšťanem, který není ve hře. [+ Kráska]',
    reminders: ['Bez schopnosti'],
    firstNightReminder:
      'Lovec může vybrat 1 hráče. Pokud vybral Krásku: Uspěte Lovce. Probuďte vybraného hráče. Ukažte mu žeton JSI a žeton jeho nové postavy.',
    otherNightReminder:
      'Lovec může vybrat 1 hráče. Pokud vybral Krásku: Uspěte Lovce. Probuďte vybraného hráče. Ukažte mu žeton JSI a žeton jeho nové postavy.',
  },
  alchemist: {
    name: 'Alchymista',
    ability:
      'Máš schopnost Přisluhovače. Když ji používáš, vypravěč tě může požádat, abys změnil svůj výběr.',
    remindersGlobal: ['Je Alchymista'],
    firstNightReminder: 'Ukažte mu žeton JSI a žeton Přisluhovače.',
  },
  farmer: {
    name: 'Farmář',
    ability: 'Pokud zemřeš v noci, 1 živý dobrý hráč se stane Farmářem.',
    otherNightReminder:
      'Pokud dnes v noci Farmář zemřel, probuďte 1 živého dobrého hráče. Ukažte mu žeton JSI a žeton Farmáře.',
  },
  magician: {
    name: 'Kouzelník',
    ability:
      'Démon si myslí, že jsi Přisluhovač. Přisluhovači si myslí, že jsi Démon.',
    firstNightReminder:
      'Během Informací pro Přisluhovače ukažte na Kouzelníka a na Démona. Během Informací pro Démona ukažte na Kouzelníka a na Přisluhovače.',
  },
  choirboy: {
    name: 'Zpěváček',
    ability:
      'Pokud Démon zabije Krále, dozvíš se, který hráč je Démon. [+ Král]',
    otherNightReminder: 'Pokud Krále zabil Démon, ukažte na Démona.',
  },
  poppygrower: {
    name: 'Maková panenka',
    ability:
      'Přisluhovači a Démoni se navzájem neznají. Pokud zemřeš, tu noc se o sobě dozvědí.',
    reminders: ['Zlo se probudí'],
    firstNightReminder:
      'Přeskočte Informace pro Přisluhovače i Informace pro Démona. Probuďte Démona. Ukažte mu žeton TYTO POSTAVY NEJSOU VE HŘE. Ukažte mu 3 žetony dobrých postav, které nejsou ve hře.',
    otherNightReminder:
      'Pokud Maková panenka tento den nebo tuto noc zemřela, probuďte všechny Přisluhovače. Ukažte jim žeton TOTO JE DÉMON. Ukažte na Démona. Uspěte Přisluhovače. Probuďte Démona. Ukažte mu žeton TOTO JSOU TVÍ PŘISLUHOVAČI. Ukažte na Přisluhovače.',
  },
  atheist: {
    name: 'Ateista',
    ability:
      'Vypravěč může porušovat pravidla hry. Je-li vypravěč popraven, dobro vyhrává (i když jsi mrtvý). [Žádné zlé postavy]',
  },
  ogre: {
    name: 'Zlobr',
    ability:
      'Během své první noci vybereš 1 hráče (ne sebe): získáváš jeho příslušnost (nevíš jakou), i když jsi opilý nebo otrávený.',
    reminders: ['Přítel'],
    firstNightReminder: 'Zlobr vybere 1 hráče.',
  },
  cannibal: {
    name: 'Kanibal',
    ability:
      'Máš schopnost postavy, která jako poslední zemřela popravou. Pokud byla na straně zla, jsi otrávený, dokud nezemře popravou dobrý hráč.',
    reminders: ['Otrávený', 'Dnes zemřel'],
  },
  snitch: {
    name: 'Práskač',
    ability: 'Každý Přisluhovač dostane 3 blafy.',
    firstNightReminder:
      'Probuďte každého Přisluhovače. Ukažte mu žeton TYTO POSTAVY NEJSOU VE HŘE. Ukažte mu 3 žetony postav, které nejsou ve hře.',
  },
  acrobat: {
    name: 'Akrobat',
    ability:
      'Každou noc* vybereš 1 hráče: zemřeš, pokud tento hráč je nebo se stane opilým nebo otráveným tuto noc.',
    reminders: ['Mrtvý', 'Vybraný'],
    otherNightReminder: 'Akrobat vybere 1 hráče.',
  },
  puzzlemaster: {
    name: 'Hádankář',
    ability:
      '1 hráč je opilý, i když jsi mrtvý. Jednou za hru můžeš hádat, který. Pokud to uhodneš, dozvíš se, kdo je Démon. V opačném případě dostaneš nesprávnou informaci.',
    reminders: ['Opilý', 'Hádaní provedeno'],
  },
  heretic: {
    name: 'Heretik',
    ability:
      'Kdokoli vyhraje, prohrává, a kdokoli prohraje, vyhrává (i když jsi mrtvý).',
  },
  damsel: {
    name: 'Kráska',
    ability:
      'Všichni Přisluhovači vědí, že Kráska je ve hře. Pokud tě Přisluhovač uhodne veřejně napoprvé, tvůj tým prohrává.',
    reminders: ['Hádaní provedeno'],
    firstNightReminder:
      'Během Informací pro Přisluhovače ukažte Přisluhovačům žeton Krásky. Pokud jste tak ještě neučinili, udělejte to teď. Pokud Krásku vybral Lovec, ukažte jí žeton JSI a žeton její nové postavy.',
    otherNightReminder:
      'Pokud Krásku vybral Lovec, ukažte jí žeton JSI a žeton její nové postavy.',
  },
  golem: {
    name: 'Golem',
    ability:
      'Nominovat můžeš jen jednou za hru. Když tak učiníš a nominovaný není Démon, zemře.',
    reminders: ['Nemůže nominovat'],
  },
  politician: {
    name: 'Politik',
    ability:
      'Pokud jsi hráč, který byl nejvíce zodpovědný za prohru svého týmu, změníš příslušnost a vyhráváš (i když jsi mrtvý).',
  },
  widow: {
    name: 'Vdova',
    ability:
      'Během první noci nahlédneš do grimoáru a vybereš 1 hráče: je otrávený. Jeden dobrý hráč ví, že Vdova je ve hře.',
    reminders: ['Otrávený', 'Viděný'],
    remindersGlobal: ['Ví'],
    firstNightReminder:
      'Ukažte jí grimoár na tak dlouho, jak potřebuje. Vdova vybere 1 hráče. Uspěte Vdovu. Probuďte hráče označeného žetonem VIDĚNÝ a ukažte mu žeton Vdovy.',
  },
  fearmonger: {
    name: 'Vládce strachu',
    ability:
      'Každou noc vybereš 1 hráče: pokud ho nominuješ a je popraven, jeho tým prohrává. Všichni hráči vědí, zda sis vybral nového hráče.',
    reminders: ['Strach'],
    firstNightReminder:
      'Vládce strachu vybere 1 hráče. Oznamte, že Vládce strachu vybral hráče.',
    otherNightReminder:
      'Vládce strachu vybere 1 hráče. Pokud je to jiný hráč než minulou noc, oznamte, že Vládce strachu vybral hráče.',
  },
  psychopath: {
    name: 'Psychopat',
    ability:
      'Každý den, před nominacemi, můžeš veřejně vybrat 1 hráče: ten zemře. Pokud jsi popraven, zemřeš, jenom když prohraješ kámen-nůžky-papír.',
  },
  goblin: {
    name: 'Skřet',
    ability:
      'Pokud jsi nominován a veřejně přitom prohlásíš, že jsi Skřet, a ten den jsi popraven, tvůj tým vyhrává.',
    reminders: ['Řekl'],
  },
  mezepheles: {
    name: 'Mezefeles',
    ability:
      'Začínáš s informací o tajném slově. První dobrý hráč, který toto slovo vysloví, se v noci stane zlým.',
    reminders: ['Stává se zlým', 'Bez schopnosti'],
    firstNightReminder: 'Ukažte mu tajné slovo.',
    otherNightReminder:
      'Pokud dobrý hráč vyslovil tajné slovo, probuďte ho. Ukažte mu žeton JSI a palec dolů.',
  },
  marionette: {
    name: 'Marioneta',
    ability:
      'Myslíš si, že jsi na straně dobra, ale nejsi. Démon ví, kdo jsi. [Sousedíš s Démonem]',
    remindersGlobal: ['Je Marioneta'],
    firstNightReminder:
      'Probuďte Démona. Ukažte mu žeton TENTO HRÁČ JE a žeton Marionety. Ukažte na Marionetu.',
  },
  summoner: {
    name: 'Vyvolávač',
    ability:
      'Dostaneš 3 blafy. Během třetí noci vybereš 1 hráče: stane se zlým Démonem dle tvé volby. [Žádný Démon]',
    reminders: ['1. noc', '2. noc', '3. noc'],
    firstNightReminder:
      'Ukažte mu žeton TYTO POSTAVY NEJSOU VE HŘE. Ukažte mu 3 žetony dobrých postav, které nejsou ve hře.',
    otherNightReminder:
      'Změňte žeton Vyvolávače na aktuální noc. Pokud je 3. noc, Vyvolávač vybere 1 hráče a 1 Démona. Uspěte Vyvolávače. Probuďte vybraného hráče. Ukažte mu žeton JSI a žeton Démona. Ukažte mu palec dolů.',
  },
  boomdandy: {
    name: 'Bumprásk',
    ability:
      'Pokud jsi popravený, zemřou všichni hráči až na 3. Na odpočet od 10 do 1 zemře hráč, na kterého ukazuje nejvíce prstů.',
  },
  vizier: {
    name: 'Vezír',
    ability:
      'Všichni hráči vědí, že jsi Vezír. Nemůžeš zemřít ve dne. Pokud hlasoval některý dobrý hráč, můžeš nominovaného ihned popravit.',
    firstNightReminder: 'Oznamte, který hráč je Vezír.',
  },
  organgrinder: {
    name: 'Flašinetář',
    ability:
      'Všichni hráči mají během hlasování zavřené oči a počet hlasů je tajný. Každou noc si vybereš, jestli chceš být až do soumraku opilý.',
    reminders: ['Před popravou', 'Opilý'],
    firstNightReminder:
      'Flašinetář buď přikývne, že chce být opilý, nebo zavrtí hlavou, že chce být střízlivý.',
    otherNightReminder:
      'Flašinetář buď přikývne, že chce být opilý, nebo zavrtí hlavou, že chce být střízlivý.',
  },
  boffin: {
    name: 'Vědátor',
    ability:
      'Démon (i když je opilý nebo otrávený) má schopnost dobré postavy, která není ve hře. Oba víte, která to je.',
    firstNightReminder:
      'Probuďte Vědátora a Démona. Ukažte jim žeton TATO POSTAVA TĚ VYBRALA a žeton Vědátora, pak žeton dobré postavy, která není ve hře.',
  },
  yaggababble: {
    name: 'Blabla Jaga',
    ability:
      'Začínáš s informací o tajné větě. Za každé její veřejné vyslovení, které ve dne učiníš, může zemřít 1 hráč.',
    reminders: ['Mrtvý', 'Mrtvý', 'Mrtvý'],
    firstNightReminder: 'Ukažte jí její tajnou frázi.',
    otherNightReminder:
      'Za každé dnešní vyslovení tajné fráze Blabla Jagou může zemřít 1 hráč.',
  },
  lilmonsta: {
    name: 'Démoňátko',
    ability:
      'Každou noc si Přisluhovači zvolí, kdo bude hlídat Démoňátko a bude Démonem. Každou noc* může zemřít 1 hráč. [+1 Přisluhovač]',
    remindersGlobal: ['Je Démon', 'Mrtvý'],
    firstNightReminder:
      'Probuďte Přisluhovače. Vyberou 1 hráče. Uspěte Přisluhovače. Probuďte vybraného hráče. Ukažte mu žeton JSI a žeton Démoňátka.',
    otherNightReminder:
      'Probuďte Přisluhovače. Vyberou 1 hráče. Uspěte Přisluhovače. Probuďte vybraného hráče. Ukažte mu žeton JSI a žeton Démoňátka. Může zemřít 1 hráč.',
  },
  kazali: {
    name: 'Kazali',
    ability:
      'Každou noc* vybereš 1 hráče: ten zemře. [Vybereš si, kteří hráči jsou jací Přisluhovači. -? až +? Podivínů]',
    reminders: ['Mrtvý'],
    firstNightReminder:
      'Kazali určí, kteří hráči budou kterými Přisluhovači. Probuďte postupně každého z nich. Ukažte mu žeton JSI a žeton Přisluhovače. Ukažte mu palec dolů.',
    otherNightReminder: 'Kazali vybere 1 hráče.',
  },
  lleech: {
    name: 'Pijavice',
    ability:
      'Každou noc* vybereš 1 hráče: ten zemře. Začínáš výběrem 1 živého hráče: je otrávený. Zemřeš tehdy a jen tehdy, když je tento hráč mrtvý.',
    reminders: ['Mrtvý', 'Otrávený'],
    firstNightReminder: 'Pijavice vybere 1 hráče.',
    otherNightReminder: 'Pijavice vybere 1 hráče.',
  },
  ojo: {
    name: 'Oko',
    ability:
      'Každou noc* vybereš postavu: ta zemře. Pokud není ve hře, vypravěč rozhodne o tom, kdo zemře.',
    reminders: ['Mrtvý'],
    otherNightReminder: 'Oko vybere 1 postavu.',
  },
  alhadikhia: {
    name: 'Al-Hadichia',
    ability:
      'Každou noc* můžeš vybrat 3 hráče (všichni se dozví koho): každý se v tichosti rozhodne, jestli chce žít nebo zemřít. Pokud všichni žijí, všichni zemřou.',
    reminders: ['1', '2', '3'],
    otherNightReminder:
      'Al-Hadichia vybere 3 hráče. Postupně probuďte každého vybraného hráče. Přikývne, nebo zavrtí hlavou. Než probudíte dalšího hráče, uspěte ho.',
  },
  legion: {
    name: 'Legie',
    ability:
      'Každou noc* může zemřít 1 hráč. Pokud pro popravu hlasují jen zlí hráči, nebude úspěšná. Jevíš se také jako Přisluhovač. [Většina hráčů jsou Legie.]',
    reminders: ['Mrtvý', 'Před popravou'],
    otherNightReminder: 'Může zemřít 1 hráč.',
  },
  lordoftyphon: {
    name: 'Pán bouře',
    ability:
      'Každou noc* vybereš 1 hráče: ten zemře. [Zlí hráči sedí vedle sebe a ty jsi uprostřed. +1 Přisluhovač, -? až +? Podivínů]',
    reminders: ['Mrtvý'],
    firstNightReminder:
      'Probuďte sousedy Pána bouře. Ukažte jim žeton JSI a žeton Přisluhovače. Ukažte jim palec dolů.',
    otherNightReminder: 'Pán bouře vybere 1 hráče.',
  },
  leviathan: {
    name: 'Leviatan',
    ability:
      'Pokud je popravených víc dobrých hráčů než 1, zlo vyhrává. Všichni hráči vědí, že jsi ve hře. Zlo vyhrává na konci 5. dne.',
    reminders: [
      '1. den',
      '2. den',
      '3. den',
      '4. den',
      '5. den',
      'Dobrý hráč popraven',
    ],
    firstNightReminder: 'Oznamte, že je ve hře Leviatan.',
    otherNightReminder:
      'Změňte žeton Leviatana na aktuální den. Můžete oznámit, že je ve hře Leviatan.',
  },
  riot: {
    name: 'Buřič',
    ability:
      'Třetí den se z Přisluhovačů stávají Buřiči, nominovaní hráči umírají a musí ihned nominovat dalšího hráče. Toto musí nastat.',
    otherNightReminder:
      'Změňte žeton Buřiče na aktuální den. Pokud je 3. noc, můžete probudit Přisluhovače. Ukažte jim žeton JSI a žeton Buřiče.',
    reminders: ['1. den', '2. den', '3. den'],
  },
  gangster: {
    name: 'Gangster',
    ability:
      'Jednou za den můžeš zabít 1 svého živého souseda, pokud s tím bude tvůj druhý živý soused souhlasit.',
  },
  gnome: {
    name: 'Trpaslík',
    ability:
      'Každý hráč začíná s informací o 1 hráči tvé příslušnosti. Můžeš zabít kohokoli, kdo ho nominuje.',
    reminders: ['Amigo'],
  },
  steward: {
    name: 'Správce',
    ability: 'Začínáš s informací o 1 dobrém hráči.',
    reminders: ['Viděný'],
    firstNightReminder: 'Ukažte na hráče označeného žetonem VIDĚNÝ.',
  },
  knight: {
    name: 'Rytíř',
    ability: 'Začínáš s informací o 2 hráčích, kteří nejsou Démon.',
    reminders: ['Viděný', 'Viděný'],
    firstNightReminder: 'Ukažte na oba hráče označené žetony VIDĚNÝ.',
  },
  shugenja: {
    name: 'Šugendža',
    ability:
      'Začínáš s informací, jestli nejbližší zlý hráč sedí po tvé levici nebo pravici. V případě stejné vzdálenosti dostaneš libovolný směr.',
    firstNightReminder: 'Ukažte po směru, nebo proti směru hodinových ručiček.',
  },
  highpriestess: {
    name: 'Velekněžka',
    ability:
      'Každou noc se dozvíš, se kterým hráčem by sis měla podle vypravěče promluvit.',
    firstNightReminder: 'Ukažte na 1 hráče.',
    otherNightReminder: 'Ukažte na 1 hráče.',
  },
  alsaahir: {
    name: 'Alsahir',
    ability:
      'Každý den, pokud veřejně správně uhodneš, kteří hráči jsou Přisluhovači a kdo je Démon, dobro vyhrává.',
  },
  princess: {
    name: 'Princezna',
    ability:
      'Během svého prvního dne: pokud nominuješ hráče, který je popraven, Démon tu noc nezabíjí.',
    reminders: ['Nezabíjí'],
    otherNightReminder:
      'Pokud Princezna dnes nominovala hráče, který byl popraven, probuďte Démona jako obvykle, ale nikdo kvůli jeho schopnosti nezemře.',
  },
  banshee: {
    name: 'Smrtonoška',
    ability:
      'Pokud tě zabije Démon, všichni se to dozvědí. Od té chvíle můžeš nominovat dvakrát za den a v každé nominaci dvakrát hlasovat.',
    reminders: ['Má schopnost'],
    otherNightReminder:
      'Pokud dnes v noci Smrtonošku zabil Démon, oznamte, že Smrtonoška zemřela.',
  },
  hermit: {
    name: 'Poustevník',
    ability: 'Máš schopnost všech Podivínů. [-0 nebo -1 Podivín]',
    reminders: ['1', '2', '3'],
  },
  plaguedoctor: {
    name: 'Morový doktor',
    ability: 'Když zemřeš, vypravěč získává schopnost Přisluhovače.',
    reminders: ['Schopnost vypravěče'],
    otherNightReminder:
      'Pokud Morový doktor zemřel, vypravěč získal schopnost Přisluhovače. Pokud jste tak ještě neučinili, udělejte to teď.',
  },
  hatter: {
    name: 'Kloboučník',
    ability:
      'Pokud jsi tento den nebo tuto noc zemřel, Přisluhovači a Démon si můžou zvolit nové postavy Přisluhovačů a Démona, kterými se stanou.',
    reminders: ['Čajový dýchánek'],
    otherNightReminder:
      'Pokud Kloboučník zemřel, probuďte Přisluhovače a Démony. Každý z nich může vybrat novou postavu. Pokud tak učiní, ukažte mu žeton JSI a žeton jeho nové postavy.',
  },
  zealot: {
    name: 'Fanatik',
    ability:
      'Pokud je naživu alespoň 5 hráčů, musíš hlasovat pro každou nominaci.',
  },
  harpy: {
    name: 'Harpyje',
    ability:
      'Každou noc vybereš 2 hráče: následující den je první z nich posedlý, že ten druhý je zlý, jinak může jeden z nich nebo oba zemřít.',
    reminders: ['Posedlý', 'Druhý'],
    firstNightReminder:
      'Harpyje vybere 2 hráče. Uspěte Harpyji. Probuďte prvního vybraného hráče. Ukažte mu žeton TATO POSTAVA TĚ VYBRALA a žeton Harpyje, pak ukažte na druhého vybraného hráče.',
    otherNightReminder:
      'Harpyje vybere 2 hráče. Uspěte Harpyji. Probuďte prvního vybraného hráče. Ukažte mu žeton TATO POSTAVA TĚ VYBRALA a žeton Harpyje, pak ukažte na druhého vybraného hráče.',
  },
  wizard: {
    name: 'Čaroděj',
    ability:
      'Jednou za hru si můžeš něco přát. Pokud se přání splní, může mít svou cenu a může zanechat stopu.',
    reminders: ['?', '?'],
    firstNightReminder:
      'Udělejte vše potřebné, aby se naplnila schopnost Čaroděje.',
    otherNightReminder:
      'Udělejte vše potřebné, aby se naplnila schopnost Čaroděje.',
  },
  xaan: {
    name: 'Xaan',
    ability:
      'Během noci X jsou všichni Měšťané až do soumraku otráveni. [X Podivínů]',
    reminders: ['1. noc', '2. noc', '3. noc', 'X'],
    firstNightReminder: 'Pokud je X rovno 1, označte Xaana žetonem X.',
    otherNightReminder:
      'Změňte žeton noci u Xaana na aktuální noc. Pokud je X-tá noc, označte Xaana žetonem X.',
  },
  wraith: {
    name: 'Přízrak',
    ability: 'V noci můžeš otevírat oči. Budíš se s ostatními zlými hráči.',
    firstNightReminder:
      'Probouzejte Přízrak pokaždé, když se probouzejí ostatní zlí hráči.',
    otherNightReminder:
      'Probouzejte Přízrak pokaždé, když se probouzejí ostatní zlí hráči.',
  },
  cacklejack: {
    name: 'Škleboun',
    ability: 'Každý den vybereš 1 hráče: jiný hráč dnes v noci změní postavu.',
    reminders: ['Já ne'],
    otherNightReminder:
      'Před svítáním vyberte hráče, který není označen žetonem JÁ NE. Probuďte ho. Ukažte mu žeton JSI a žeton jeho nové postavy.',
  },
  tor: {
    name: 'Tor',
    ability:
      'Hráči neznají svou postavu ani příslušnost. Dozvídají se je, když zemřou.',
    firstNightReminder:
      'Přeskočte Informace pro Přisluhovače i Informace pro Démona.',
    otherNightReminder:
      'Pokud dnes v noci zemřel nějaký hráč, ukažte mu žeton JSI, žeton jeho postavy a palec nahoru, nebo dolů.',
  },
  bigwig: {
    name: 'Big Wig',
    ability:
      'Každý nominovaný si zvolí hráče: až do hlasování může mluvit pouze tento hráč a je „posedlý“ představou, že nominovaný je dobrý, jinak může zemřít.',
  },
  // === FABLED ROLES ===
  angel: {
    name: 'Anděl',
    ability:
      'Něco zlého se může přihodit komukoli, kdo ponese největší zodpovědnost za smrt nováčka.',
    reminders: ['Chráněný', 'Něco zlého'],
    firstNightReminder: 'Oznamte, kteří hráči jsou chráněni Andělem.',
  },
  buddhist: {
    name: 'Buddhista',
    ability: 'Zkušení hráči nesmí první 2 minuty každého dne mluvit.',
    firstNightReminder: 'Oznamte, kterých hráčů se týká Buddhista.',
  },
  deusexfiasco: {
    name: 'Deus Ex Fiasco',
    ability:
      'Alespoň jednou za hru musí vypravěč udělat chybu, napravit ji a veřejně se k tomu přiznat.',
    reminders: ['Ups'],
  },
  djinn: {
    name: 'Džin',
    ability: 'Platí zvláštní pravidlo Džina. Všichni hráči vědí, jaké to je.',
  },
  doomsayer: {
    name: 'Zvěstovatel konce',
    ability:
      'Jsou-li naživu alespoň 4 hráči, každý živý hráč může jednou za hru veřejně zvolit, že hráč stejné příslušnosti zemře.',
  },
  duchess: {
    name: 'Vévodkyně',
    ability:
      'Každý den tě můžou navštívit až 3 hráči. V noci* se všichni návštěvníci dozvědí, kolik z nich je zlých; 1 z nich však obdrží falešnou informaci.',
    reminders: ['Návštěvník', 'Falešná informace'],
    otherNightReminder:
      'Jednoho po druhém: probuďte každého hráče označeného žetonem NÁVŠTĚVNÍK nebo FALEŠNÁ INFORMACE. Ukažte mu žeton TATO POSTAVA TĚ VYBRALA a žeton Vévodkyně, pak ukažte počet prstů.',
  },
  ferryman: {
    name: 'Převozník',
    ability:
      'V poslední den všichni mrtví hráči znovu získávají svůj poslední hlas.',
  },
  fibbin: {
    name: 'Fibbin',
    ability: 'Jednou za hru může 1 dobrý hráč dostat nesprávnou informaci.',
    reminders: ['Bez schopnosti'],
  },
  fiddler: {
    name: 'Houslista',
    ability:
      'Jednou za hru Démon tajně vybere 1 hráče opačné příslušnosti: všichni hráči poté zvolí, který z těch dvou vyhrává.',
  },
  hellslibrarian: {
    name: 'Pekelný knihovník',
    ability:
      'Něco zlého se může stát komukoli, kdo promluví, když vypravěč požádá o ticho.',
    reminders: ['Něco zlého'],
  },
  revolutionary: {
    name: 'Revolucionář',
    ability:
      'O 2 sousedících hráčích se ví, že mají stejnou příslušnost. Jednou za hru se 1 z nich jeví falešně.',
    reminders: ['Jeví se falešně?', 'Spojenec'],
  },
  sentinel: {
    name: 'Strážný',
    ability: 'Ve hře může být o jednoho Podivína více nebo méně.',
  },
  spiritofivory: {
    name: 'Duch nevinnosti',
    ability: 'Ve hře nemůže být více než 1 zlý hráč navíc.',
    reminders: ['Žádné další zlo'],
  },
  toymaker: {
    name: 'Hračkář',
    ability:
      'Démon se může rozhodnout, že nezaútočí; musí tak učinit alespoň jednou za hru. Zlí hráči obdrží na začátku hry standardní informace.',
    reminders: ['Poslední noc: bez útoku'],
    firstNightReminder:
      'Proveďte Informace pro Přisluhovače a Informace pro Démona, přestože je ve hře méně než 7 hráčů.',
    otherNightReminder:
      'Pokud by útok Démona mohl ukončit hru a Démon je označen žetonem POSLEDNÍ NOC: BEZ ÚTOKU, Démona neprobouzejte.',
  },
  // === LORIC ROLES ===
  bootlegger: {
    name: 'Pašerák',
    ability: 'Tento skript obsahuje vlastní (homebrew) postavy nebo pravidla.',
    reminders: ['?'],
  },
  gardener: {
    name: 'Zahradník',
    ability: 'Vypravěč přiřadí 1 nebo více hráčům postavy.',
  },
  stormcatcher: {
    name: 'Krotitel živlů',
    ability:
      'Řekni dobrou postavu. Pokud je ve hře, může zemřít pouze popravou, ale zlí hráči se dozvědí, který hráč to je.',
    firstNightReminder:
      'Oznamte, která postava je spoutaná bouří. Pokud je tato postava ve hře, označte jejího hráče žetonem SPOUTANÝ BOUŘÍ. Probuďte každého zlého hráče a ukažte mu žeton této postavy, pak označeného hráče. Pokud tato postava ve hře není, probuďte každého zlého hráče a ukažte mu žeton TYTO POSTAVY NEJSOU VE HŘE a žeton dané postavy.',
    reminders: ['Spoutaný bouří'],
  },
  zenomancer: {
    name: 'Zenomancer',
    ability:
      'Jeden nebo více hráčů má svůj cíl. Když ho hráč splní, dozví se 1 pravdivou informaci.',
    reminders: ['Cíl'],
  },
  hindu: {
    name: 'Hindu',
    ability:
      'První 4 hráči, kteří zemřou, jsou okamžitě reinkarnováni jako Pocestní stejné příslušnosti.',
  },
  pope: {
    name: 'Papež',
    ability: 'Ve hře jsou duplicitní dobré postavy. Mohou to být také blafy.',
  },
  godofug: {
    name: 'Bůh Ug',
    ability:
      'Vem Ug fez. Když máš Ug fez, smíš říct jen raz zvuk, však smíš dát dva hlas. Kdo zle to dá, Ug fez dál jde.',
    reminders: ['Ug Fez'],
  },
  knaves: {
    name: 'Spodci',
    ability:
      'Jsou dva vypravěči: jeden lže a druhý říká pravdu. Jednou za hru, za soumraku, si můžou role prohodit.',
  },
  ventriloquist: {
    name: 'Břichomluvec',
    ability:
      'Pokud je nominovaný hráč posedlý novou postavou během nominace, nemusí po popravě zemřít.',
    reminders: ['Posedlý'],
  },
}

export default roleTranslationsCs
