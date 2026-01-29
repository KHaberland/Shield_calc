/**
 * Данные для калькулятора выбора защитного газа
 * Структура данных для материалов, процессов и газов
 */

// Материалы
const materials = {
  'fe-steel': {
    id: 'fe-steel',
    name: 'Fe steel',
    fullName: '',
    processes: ['MAG', 'TIG']
  },
  'cr-ni-steel': {
    id: 'cr-ni-steel',
    name: 'Cr-Ni steel',
    fullName: '',
    processes: ['MAG', 'TIG']
  },
  'al-alloys': {
    id: 'al-alloys',
    name: 'Al alloy',
    fullName: '',
    processes: ['TIG', 'MIG']
  }
};

// Варианты толщин по комбинациям материал + процесс
const thicknessOptions = {
  'fe-steel': {
    'MAG': [
      { id: 'thin', label: '<10 mm' },
      { id: 'thick', label: '>10 mm' }
    ],
    'TIG': [
      { id: 'thin', label: '<5 mm' },
      { id: 'thick', label: '>5 mm' }
    ]
  },
  'cr-ni-steel': {
    'MAG': [
      { id: 'thin', label: '<5 mm' },
      { id: 'thick', label: '>5 mm' }
    ],
    'TIG': [
      { id: 'thin', label: '<5 mm' },
      { id: 'thick', label: '>5 mm' }
    ]
  },
  'al-alloys': {
    'MIG': [
      { id: 'thin', label: '<5 mm' },
      { id: 'thick', label: '>5 mm' }
    ],
    'TIG': [
      { id: 'thin', label: '<5 mm' },
      { id: 'thick', label: '>5 mm' }
    ]
  }
};

// Защитные газы по комбинациям материал + процесс + толщина
const gases = {
  'fe-steel': {
    'MAG': {
      thin: [
        { id: 'ferroline-c6x1', name: 'Ferroline C6X1' },
        { id: 'ferroline-c8', name: 'Ferroline C8' }
      ],
      thick: [
        { id: 'ferroline-c25', name: 'Ferroline C25' },
        { id: 'ferroline-c18', name: 'Ferroline C18' },
        { id: 'ferroline-c12x2', name: 'Ferroline C12X2' }
      ]
    },
    'TIG': {
      thin: [
        { id: 'ar', name: { ru: 'сварочный Ar', en: 'welding Ar', lv: 'metināšanas Ar', lt: 'suvirinimo Ar', et: 'keevitus Ar' } }
      ],
      thick: [
        { id: 'aluline-he30', name: 'Aluline He30' }
      ]
    }
  },
  'cr-ni-steel': {
    'MAG': {
      thin: [
        { id: 'inoxline-c3h1', name: 'Inoxline C3H1' },
        { id: 'inoxline-c2', name: 'Inoxline C2' },
        { id: 'inoxline-x2', name: 'Inoxline X2' }
      ],
      thick: [
        { id: 'inoxline-he15c2', name: 'Inoxline He15C2' }
      ]
    },
    'TIG': {
      thin: [
        { id: 'ar', name: { ru: 'сварочный Ar', en: 'welding Ar', lv: 'metināšanas Ar', lt: 'suvirinimo Ar', et: 'keevitus Ar' } },
        { id: 'inoxline-he3h1', name: 'Inoxline He3H1' }
      ],
      thick: [
        { id: 'inoxline-he3h1', name: 'Inoxline He3H1' },
        { id: 'inoxline-h5', name: 'Inoxline H5' }
      ]
    }
  },
  'al-alloys': {
    'MIG': {
      thin: [
        { id: 'ar', name: { ru: 'сварочный Ar', en: 'welding Ar', lv: 'metināšanas Ar', lt: 'suvirinimo Ar', et: 'keevitus Ar' } },
        { id: 'aluline-he30', name: 'Aluline He30' }
      ],
      thick: [
        { id: 'aluline-he30', name: 'Aluline He30' },
        { id: 'aluline-he50', name: 'Aluline He50' },
        { id: 'aluline-he70', name: 'Aluline He70' }
      ]
    },
    'TIG': {
      thin: [
        { id: 'ar', name: { ru: 'сварочный Ar', en: 'welding Ar', lv: 'metināšanas Ar', lt: 'suvirinimo Ar', et: 'keevitus Ar' } },
        { id: 'aluline-he30', name: 'Aluline He30' }
      ],
      thick: [
        { id: 'aluline-he30', name: 'Aluline He30' },
        { id: 'aluline-he50', name: 'Aluline He50' },
        { id: 'aluline-he70', name: 'Aluline He70' }
      ]
    }
  }
};

// Газы для защиты корня шва (только для Cr-Ni steel + TIG)
const rootProtectionGases = [
  { id: 'ar', name: { ru: 'сварочный Ar', en: 'welding Ar', lv: 'metināšanas Ar', lt: 'suvirinimo Ar', et: 'keevitus Ar' } },
  { id: 'forming-gas', name: 'Forming gas (10% H₂ + N₂)' }
];

// Характеристики защитных газов
const gasProperties = {
  // Fe-steel + MAG
  'ferroline-c18': {
    isoStandard: 'ISO EN 14175: M21',
    isoStandardFull: '',
    penetration: 'high',
    smokeEmission: 'high',
    spatter: 'high',
    porosityRisk: 'low',
    silicateIslands: 'high',
    application: {
      ru: 'Универсальная сварочная смесь для сварки углеродистых сталей в широком диапазоне толщин. Характеризуется стабильным, глубоким и равномерным проплавлением. Рекомендуется для применения при изготовлении ответственных конструкций в промышленном производстве.',
      en: 'Universal welding mixture for carbon steels across a wide thickness range. Characterized by stable, deep, and uniform penetration. Recommended for use in the manufacture of critical structures in industrial production.',
      lv: 'Universāls metināšanas maisījums oglekļa tēraudam plašā biezumu diapazonā. To raksturo stabils, dziļš un vienmērīgs izkausējums. Ieteicams atbildīgu konstrukciju izgatavošanai rūpnieciskajā ražošanā.',
      lt: 'Universalus suvirinimo mišinys anglinio plieno suvirinimui plačiame storių diapazone. Užtikrina stabilų, gilų ir tolygų įlydį. Rekomenduojamas atsakingoms konstrukcijoms pramoninėje gamyboje.',
      et: 'Universaalne keevitussegu süsinikterase keevitamiseks laias paksuste vahemikus. Tagab stabiilse, sügava ja ühtlase läbikeevituse. Soovitatav vastutusrikaste konstruktsioonide tootmisel tööstuses.'
    },
    recommendedThickness: ['thick']
  },
  'ferroline-c25': {
    isoStandard: 'ISO EN 14175: M21',
    isoStandardFull: '',
    penetration: 'high',
    smokeEmission: 'high',
    spatter: 'high',
    porosityRisk: 'low',
    silicateIslands: 'high',
    application: {
      ru: 'Применяется при сварке корневых и заполняющих проходов металла большой толщины. Обеспечивает стабильное проплавление и снижает вероятность образования пор при сварке ответственных изделий.',
      en: 'Used for root and fill passes of thick metal. Provides stable penetration and reduces the likelihood of porosity when welding critical products.',
      lv: 'Lietojams saknes un aizpildes kārtu metināšanai liela biezuma metālam. Nodrošina stabilu izkausējumu un samazina porainības veidošanās risku, metinot atbildīgus izstrādājumus.',
      lt: 'Naudojamas šaknies ir užpildymo siūlių suvirinimui storų ruošinių metalui. Užtikrina stabilų įlydį ir mažina poringumo riziką suvirinant atsakingus gaminius.',
      et: 'Kasutatakse paksu metalli juure- ja täitekäikude keevitamisel. Tagab stabiilse läbikeevituse ja vähendab poorsuse riski vastutusrikaste toodete keevitamisel.'
    },
    recommendedThickness: ['thick']
  },
  'ferroline-c8': {
    isoStandard: 'ISO EN 14175: M21',
    isoStandardFull: '',
    penetration: 'medium',
    smokeEmission: 'low',
    spatter: 'low',
    application: {
      ru: 'Сварочная смесь широко применяется при выполнении ответственных сварных соединений в промышленности и строительстве. При формировании однопроходных и многопроходных швов практически не требуется очистка поверхности от силикатных включений.',
      en: 'The welding mixture is widely used for critical welded joints in industry and construction. When forming single-pass and multi-pass welds, surface cleaning from silicate inclusions is practically not required.',
      lv: 'Šo metināšanas maisījumu plaši izmanto atbildīgu metinātu savienojumu izpildei rūpniecībā un būvniecībā. Veidojot viengājiena un daudzgājienu šuves, virsmas tīrīšana no silikātu ieslēgumiem praktiski nav nepieciešama.',
      lt: 'Šis suvirinimo mišinys plačiai naudojamas atsakingoms suvirintoms jungtims pramonėje ir statyboje. Formuojant vienaeigius ir daugiaeigius siūles, paviršiaus valymas nuo silikatinių intarpų praktiškai nereikalingas.',
      et: 'Seda keevitussegu kasutatakse laialdaselt vastutusrikaste keevisliidete tegemisel tööstuses ja ehituses. Ühe- ja mitmekäiguliste õmbluste moodustamisel ei ole silikaatsete lisandite eemaldamine pinnalt praktiliselt vajalik.'
    },
    recommendedThickness: ['thin']
  },
  'ferroline-c12x2': {
    isoStandard: 'ISO EN 14175: M24',
    isoStandardFull: '',
    penetration: 'high',
    smokeEmission: 'high',
    spatter: 'high',
    porosityRisk: 'medium',
    silicateIslands: 'medium',
    cleaningDifficulty: 'easy',
    application: {
      ru: 'Предназначена для сварки углеродистых сталей в широком диапазоне толщин, может использоваться как альтернатива Ferroline C18. Преимущества: мягкая сварочная дуга, комфортное ведение шва, хорошее смачивание кромок металла, стабильное, глубокое и равномерное проплавление, лёгкая очистка металла от брызг. Может использоваться для сварки любых изделий в промышленном и мелком производстве',
      en: 'Designed for welding carbon steels across a wide thickness range and can be used as an alternative to Ferroline C18. Advantages: a soft welding arc, comfortable seam control, good edge wetting, stable, deep and uniform penetration, and easy removal of spatter. Suitable for welding various products in industrial and small-scale production.',
      lv: 'Paredzēta oglekļa tēraudu metināšanai plašā biezumu diapazonā, var izmantot kā alternatīvu Ferroline C18. Priekšrocības: mīksta metināšanas loka, ērta šuves vadība, laba metāla malu samitrināšana, stabils, dziļš un vienmērīgs izkausējums, viegla šļakatu noņemšana. Piemērota dažādu izstrādājumu metināšanai rūpnieciskā un nelielā ražošanā.',
      lt: 'Skirta anglinio plieno suvirinimui plačiame storių diapazone, gali būti naudojama kaip Ferroline C18 alternatyva. Privalumai: minkšta suvirinimo lankas, patogus siūlės vedimas, geras briaunų sudrėkinimas, stabilus, gilus ir tolygus įlydis, lengvas purslų pašalinimas. Tinka įvairių gaminių suvirinimui pramoninėje ir mažos apimties gamyboje.',
      et: 'Mõeldud süsinikterase keevitamiseks laias paksuste vahemikus, võib kasutada Ferroline C18 alternatiivina. Eelised: pehme keevituskaar, mugav õmbluse juhtimine, hea servade märgumine, stabiilne, sügav ja ühtlane läbikeevitus, pritsmete lihtne eemaldamine. Sobib erinevate toodete keevitamiseks tööstuslikus ja väikesemahulises tootmises.'
    },
    recommendedThickness: ['thick']
  },
  'ferroline-c6x1': {
    isoStandard: 'ISO EN 14175: M24',
    isoStandardFull: '',
    penetration: 'high',
    smokeEmission: 'high',
    spatter: 'high',
    porosityRisk: 'medium',
    silicateIslands: 'medium',
    cleaningDifficulty: 'easy',
    recommendedThickness: ['thin'],
    application: {
      ru: 'Используется как для однопроходной, так и для многопроходной сварки. Практически не образуются силикатные островки на поверхности шва, а благодаря специальному составу смеси формируются очень мелкие, легко удаляемые брызги, что значительно ускоряет очистку и снижает производственные затраты. Преимущества: очень стабильная сварочная дуга, хорошее смачивание кромок металла, стабильное, равномерное проплавление, лёгкая очистка металла от брызг, подходит для роботизированной и механизированной сварки.',
      en: 'The mixture is used for both single-pass and multi-pass welding. Silicate inclusions on the weld surface are practically absent, and due to the specially selected composition, fine, easily removable spatter is formed. This significantly speeds up cleaning and reduces production costs. Advantages: high welding arc stability; good edge wetting; stable and uniform penetration; easy removal of spatter; suitable for robotic and mechanized welding.',
      lv: 'Izmantojama gan viengājiena, gan daudzgājienu metināšanai. Silikātu salas uz šuves virsmas praktiski neveidojas, un īpašā maisījuma sastāva dēļ veidojas ļoti smalkas, viegli noņemamas šļakatas, kas būtiski paātrina tīrīšanu un samazina ražošanas izmaksas. Priekšrocības: ļoti stabila metināšanas loka, laba malu samitrināšana, stabils un vienmērīgs izkausējums, viegla šļakatu noņemšana, piemērota robotizētai un mehānizētai metināšanai.',
      lt: 'Naudojama tiek vienaeigei, tiek daugiaeigei suvirinimui. Silikatinių salelių siūlės paviršiuje beveik nesusidaro, o dėl specialios mišinio sudėties susidaro labai smulkūs, lengvai pašalinami purslai, kas gerokai pagreitina valymą ir mažina gamybos sąnaudas. Privalumai: labai stabilus suvirinimo lankas, geras briaunų sudrėkinimas, stabilus ir tolygus įlydis, lengvas purslų pašalinimas, tinka robotizuotam ir mechanizuotam suvirinimui.',
      et: 'Kasutatakse nii ühe- kui ka mitmekäigulisel keevitamisel. Silikaatseid saari õmbluse pinnal peaaegu ei teki ning segu erikoostise tõttu tekivad väga peened, kergesti eemaldatavad pritsmed, mis kiirendavad puhastamist ja vähendavad tootmiskulusid. Eelised: väga stabiilne keevituskaar, hea servade märgumine, stabiilne ja ühtlane läbikeevitus, pritsmete lihtne eemaldamine, sobib robot- ja mehhaniseeritud keevituseks.'
    }
  },
  // Fe-steel + TIG
  'ar': {
    isoStandard: 'ISO EN 14175: I1',
    isoStandardFull: '',
    penetration: 'medium',
    smokeEmission: 'low',
    spatter: 'low',
    application: {
      ru: 'Универсальный защитный газ для TIG-сварки различных материалов. Обеспечивает стабильную дугу, чистую поверхность шва и хорошую управляемость процесса.',
      en: 'Universal shielding gas for TIG welding of various materials. Provides a stable arc, a clean weld surface, and good process control.',
      lv: 'Universāla aizsarggāze TIG metināšanai dažādiem materiāliem. Nodrošina stabilu loku, tīru šuves virsmu un labu procesa kontroli.',
      lt: 'Universali apsauginė duja TIG suvirinimui įvairioms medžiagoms. Užtikrina stabilų lanką, švarų siūlės paviršių ir gerą proceso kontrolę.',
      et: 'Universaalne kaitsegaas TIG-keevituseks erinevate materjalidega. Tagab stabiilse kaare, puhta õmbluse pinna ja hea protsessi juhtimise.'
    },
    recommendedThickness: ['thin']
  },
  'aluline-he30': {
    isoStandard: 'ISO EN 14175: I2',
    isoStandardFull: '',
    penetration: 'high',
    smokeEmission: 'low',
    spatter: 'low',
    application: {
      ru: 'Подходит для MIG/TIG сварки алюминия и его сплавов в широком диапазоне толщин. Обеспечивает стабильную дугу и хорошую скорость сварки.',
      en: 'This welding mixture is used for MIG and TIG welding of non‑ferrous metals and their alloys, primarily aluminum. In some cases, it may be used for TIG welding of carbon steels to increase penetration. Due to its specially selected composition, it provides deeper penetration and allows an increase in welding speed. As a rule, it is used for welding thin and medium thickness materials.',
      lv: 'Šis metināšanas maisījums tiek izmantots krāsaino metālu un to sakausējumu, galvenokārt alumīnija, MIG un TIG metināšanai. Dažos gadījumos to var izmantot arī oglekļa tēraudu TIG metināšanai, lai palielinātu izkausējumu. Pateicoties īpaši izvēlētajam sastāvam, tas nodrošina dziļāku izkausējumu un ļauj palielināt metināšanas ātrumu. Parasti to izmanto plānu un vidēja biezuma materiālu metināšanai.',
      lt: 'Šis suvirinimo mišinys naudojamas spalvotųjų metalų ir jų lydinių, pirmiausia aliuminio, MIG ir TIG suvirinimui. Kai kuriais atvejais jį galima naudoti ir anglinio plieno TIG suvirinimui, siekiant padidinti įlydį. Dėl specialiai parinktos sudėties jis užtikrina gilesnį įlydį ir leidžia padidinti suvirinimo greitį. Paprastai jis naudojamas plonų ir vidutinio storio medžiagų suvirinimui.',
      et: 'Seda keevitussegu kasutatakse värviliste metallide ja nende sulamite, eeskätt alumiiniumi, MIG- ja TIG-keevituseks. Mõnel juhul võib seda kasutada ka süsinikteraste TIG-keevituseks läbikeevituse suurendamiseks. Spetsiaalselt valitud koostise tõttu tagab see sügavama läbikeevituse ja võimaldab suurendada keevituskiirust. Reeglina kasutatakse seda õhukeste ja keskmise paksusega materjalide keevitamisel.'
    },
    recommendedThickness: ['thin', 'thick']
  },
  // Cr-Ni steel + MAG
  'inoxline-c2': {
    isoStandard: 'ISO EN 14175: M21',
    isoStandardFull: '',
    penetration: 'medium',
    smokeEmission: 'low',
    spatter: 'low',
    application: {
      ru: 'Защитный газ для MAG-сварки нержавеющих сталей тонких толщин. Обеспечивает стабильную дугу и чистую поверхность шва.',
      en: 'This welding mixture is used for welding high-alloy steels, mainly stainless steels of grades AISI 304 (C ≤ 0.08%, Cr 17.5–20%, Fe 65–74%, Ni 8–11%, Mn, P, S, Cu) and AISI 316 (with added Mo). These materials are welded using mixtures with a low content of active gases. The mixture is most effective for welding thin and medium thickness metal. It provides minimal soot and oxidation of the weld. To improve process stability at low currents, the use of pulsed power sources is recommended.',
      lv: 'Šis metināšanas maisījums tiek izmantots augstleģēto tēraudu, galvenokārt nerūsējošo tēraudu AISI 304 (C ≤ 0,08 %, Cr 17,5–20 %, Fe 65–74 %, Ni 8–11 %, Mn, P, S, Cu) un AISI 316 (ar Mo piedevu) metināšanai. Šo materiālu metināšanai izmanto maisījumus ar zemu aktīvo gāzu saturu. Maisījums visefektīvāk piemērots metāla mazai un vidējai biezumam. Tas nodrošina minimālu šuves apdegumu un oksidēšanos. Procesa stabilitātes uzlabošanai darbā ar mazām strāvām ieteicams izmantot impulsu barošanas avotus.',
      lt: 'Apsauginė duja plonų nerūdijančio plieno MAG suvirinimui. Užtikrina stabilų lanką ir švarų siūlės paviršių.',
      et: 'Kaitsegaas õhukeste roostevabade teraste MAG-keevituseks. Tagab stabiilse kaare ja puhta õmbluse pinna.'
    },
    recommendedThickness: ['thin']
  },
  'inoxline-x2': {
    isoStandard: 'ISO EN 14175: M21',
    isoStandardFull: '',
    penetration: 'medium',
    smokeEmission: 'low',
    spatter: 'low',
    application: {
      ru: 'Рекомендуется для MAG-сварки нержавеющих сталей тонких толщин с акцентом на чистоту шва и стабильность дуги.',
      en: 'This welding mixture is used for welding high-alloy steels, mainly stainless steels of grades AISI 304 (C ≤ 0.08%, Cr 17.5–20%, Fe 65–74%, Ni 8–11%, Mn, P, S, Cu) and AISI 316 (with added Mo). These materials are welded using mixtures with a low content of active gases—oxygen and carbon dioxide. The mixture is most effective for welding thin and medium thickness metal. It provides minimal soot and somewhat higher oxidation of the weld compared to Inoxline C2. To improve process stability at low currents, the use of pulsed power sources is recommended.',
      lv: 'Šis metināšanas maisījums tiek izmantots augstleģēto tēraudu, galvenokārt nerūsējošo tēraudu AISI 304 (C ≤ 0,08 %, Cr 17,5–20 %, Fe 65–74 %, Ni 8–11 %, Mn, P, S, Cu) un AISI 316 (ar Mo piedevu) metināšanai. Šo materiālu metināšanai izmanto maisījumus ar zemu aktīvo gāzu saturu — skābekli un oglekļa dioksīdu. Maisījums visefektīvāk piemērots metāla mazam un vidējam biezumam. Tas nodrošina minimālu šuves apdegumu un nedaudz lielāku oksidēšanos salīdzinājumā ar maisījumu Inoxline C2. Procesa stabilitātes uzlabošanai darbā ar mazām strāvām ieteicams izmantot impulsu barošanas avotus.',
      lt: 'Šis suvirinimo mišinys naudojamas aukštai legiruotų plienų, daugiausia nerūdijančių plienų AISI 304 (C ≤ 0,08 %, Cr 17,5–20 %, Fe 65–74 %, Ni 8–11 %, Mn, P, S, Cu) ir AISI 316 (su Mo priedu) suvirinimui. Šios medžiagos suvirinamos mišiniais, kuriuose mažas aktyviųjų dujų kiekis — deguonies ir anglies dioksido. Mišinys efektyviausias plono ir vidutinio storio metalui. Jis užtikrina minimalų suodžių kiekį ir šiek tiek didesnę siūlės oksidaciją, palyginti su mišiniu Inoxline C2. Norint pagerinti proceso stabilumą esant mažoms srovėms, rekomenduojama naudoti impulsinius maitinimo šaltinius.',
      et: 'Soovitatav õhukeste roostevabade teraste MAG-keevituseks, rõhuasetusega õmbluse puhtusele ja kaare stabiilsusele.'
    },
    recommendedThickness: ['thin']
  },
  'inoxline-c3h1': {
    isoStandard: 'ISO EN 14175: M21',
    isoStandardFull: '',
    penetration: 'high',
    smokeEmission: 'medium',
    spatter: 'medium',
    application: {
      ru: 'Газ для MAG-сварки нержавеющих сталей, подходит для получения более глубокого проплавления и стабильной дуги.',
      en: 'This welding mixture is used for welding high-alloy steels, mainly stainless steels of grades AISI 304 (C ≤ 0.08%, Cr 17.5–20%, Fe 65–74%, Ni 8–11%, Mn, P, S, Cu) and AISI 316 (with added Mo). These materials are welded using mixtures with a low content of active gases—oxygen and carbon dioxide. The mixture is specifically developed to improve the appearance of the weld and is most effective for welding thin and medium thickness metal. It provides minimal oxidation of the weld and heat-affected zone. To improve process stability at low currents, the use of pulsed power sources is recommended.',
      lv: 'Šis metināšanas maisījums tiek izmantots augstleģēto tēraudu, galvenokārt nerūsējošo tēraudu AISI 304 (C ≤ 0,08 %, Cr 17,5–20 %, Fe 65–74 %, Ni 8–11 %, Mn, P, S, Cu) un AISI 316 (ar Mo piedevu) metināšanai. Šo materiālu metināšanai izmanto maisījumus ar zemu aktīvo gāzu saturu — skābekli un oglekļa dioksīdu. Maisījums ir īpaši izstrādāts šuves ārējā izskata uzlabošanai un visefektīvāk piemērots metāla mazam un vidējam biezumam. Tas nodrošina minimālu šuves un termiski ietekmētās zonas oksidēšanos. Procesa stabilitātes uzlabošanai darbā ar mazām strāvām ieteicams izmantot impulsu barošanas avotus.',
      lt: 'Šis suvirinimo mišinys naudojamas aukštai legiruotų plienų, daugiausia nerūdijančių plienų AISI 304 (C ≤ 0,08 %, Cr 17,5–20 %, Fe 65–74 %, Ni 8–11 %, Mn, P, S, Cu) ir AISI 316 (su Mo priedu) suvirinimui. Šios medžiagos suvirinamos mišiniais, kuriuose mažas aktyviųjų dujų kiekis — deguonies ir anglies dioksido. Mišinys specialiai sukurtas siūlės išvaizdai pagerinti ir efektyviausias plono bei vidutinio storio metalui. Jis užtikrina minimalų siūlės ir termiškai paveiktos zonos oksidaciją. Norint pagerinti proceso stabilumą esant mažoms srovėms, rekomenduojama naudoti impulsinius maitinimo šaltinius.',
      et: 'Gaas roostevabade teraste MAG-keevituseks, sobib sügavamaks läbikeevituseks ja stabiilseks kaareks.'
    },
    recommendedThickness: ['thin']
  },
  'inoxline-he15c2': {
    isoStandard: 'ISO EN 14175: M21',
    isoStandardFull: '',
    penetration: 'high',
    smokeEmission: 'low',
    spatter: 'low',
    application: {
      ru: 'Рекомендуется для MAG-сварки нержавеющих сталей больших толщин. Обеспечивает глубокое проплавление и стабильный процесс.',
      en: 'This welding mixture is used for welding high-alloy steels, mainly stainless steels of grades AISI 304 (C ≤ 0.08%, Cr 17.5–20%, Fe 65–74%, Ni 8–11%, Mn, P, S, Cu) and AISI 316 (with added Mo). These materials are welded using mixtures with a low content of active gases—oxygen and carbon dioxide. The mixture was developed to increase penetration depth and is most effective for welding medium and thick metal. It provides minimal oxidation of the weld and heat-affected zone. To improve process stability at low currents, the use of pulsed power sources is recommended.',
      lv: 'Šis metināšanas maisījums tiek izmantots augstleģēto tēraudu, galvenokārt nerūsējošo tēraudu AISI 304 (C ≤ 0,08 %, Cr 17,5–20 %, Fe 65–74 %, Ni 8–11 %, Mn, P, S, Cu) un AISI 316 (ar Mo piedevu) metināšanai. Šo materiālu metināšanai izmanto maisījumus ar zemu aktīvo gāzu saturu — skābekli un oglekļa dioksīdu. Maisījums izstrādāts, lai palielinātu izkausējuma dziļumu un visefektīvāk piemērots metāla vidējam un lielam biezumam. Tas nodrošina minimālu šuves un termiski ietekmētās zonas oksidēšanos. Procesa stabilitātes uzlabošanai darbā ar mazām strāvām ieteicams izmantot impulsu barošanas avotus.',
      lt: 'Šis suvirinimo mišinys naudojamas aukštai legiruotų plienų, daugiausia nerūdijančių plienų AISI 304 (C ≤ 0,08 %, Cr 17,5–20 %, Fe 65–74 %, Ni 8–11 %, Mn, P, S, Cu) ir AISI 316 (su Mo priedu) suvirinimui. Šios medžiagos suvirinamos mišiniais, kuriuose mažas aktyviųjų dujų kiekis — deguonies ir anglies dioksido. Mišinys sukurtas įlydžio gylį padidinti ir efektyviausias vidutinio ir didelio storio metalui. Jis užtikrina minimalų siūlės ir termiškai paveiktos zonos oksidaciją. Norint pagerinti proceso stabilumą esant mažoms srovėms, rekomenduojama naudoti impulsinius maitinimo šaltinius.',
      et: 'Soovitatav paksemate roostevabade teraste MAG-keevituseks. Tagab sügava läbikeevituse ja stabiilse protsessi.'
    },
    recommendedThickness: ['thick']
  },
  // Cr-Ni steel + TIG
  'inoxline-he3h1': {
    isoStandard: 'ISO EN 14175: I2',
    isoStandardFull: '',
    penetration: 'high',
    smokeEmission: 'low',
    spatter: 'low',
    application: {
      ru: 'Рекомендуется для TIG-сварки нержавеющих сталей, обеспечивает стабильную дугу и качественную поверхность шва.',
      en: 'This welding mixture is used for TIG welding of high-alloy steels, mainly stainless steels of grades AISI 304 (C ≤ 0.08%, Cr 17.5–20%, Fe 65–74%, Ni 8–11%, Mn, P, S, Cu) and AISI 316 (with added Mo). The mixture is specifically developed to increase penetration depth and welding speed, reduce metal distortions after welding, and improve the appearance of the weld. It is most effective for welding medium and thick metals. It provides minimal oxidation of the weld and heat-affected zone.',
      lv: 'Šis metināšanas maisījums tiek izmantots augstleģēto tēraudu, galvenokārt nerūsējošo tēraudu AISI 304 (C ≤ 0,08 %, Cr 17,5–20 %, Fe 65–74 %, Ni 8–11 %, Mn, P, S, Cu) un AISI 316 (ar Mo piedevu) TIG metināšanai. Maisījums ir īpaši izstrādāts, lai palielinātu izkausējuma dziļumu un metināšanas ātrumu, samazinātu metāla deformācijas pēc metināšanas un uzlabotu šuves ārējo izskatu. Tas ir visefektīvākais vidēja un liela biezuma metāla metināšanai. Nodrošina minimālu šuves un termiski ietekmētās zonas oksidēšanos.',
      lt: 'Šis suvirinimo mišinys naudojamas aukštai legiruotų plienų, daugiausia nerūdijančių plienų AISI 304 (C ≤ 0,08 %, Cr 17,5–20 %, Fe 65–74 %, Ni 8–11 %, Mn, P, S, Cu) ir AISI 316 (su Mo priedu) TIG suvirinimui. Mišinys specialiai sukurtas įlydžio gylį ir suvirinimo greitį padidinti, sumažinti metalo deformacijas po suvirinimo ir pagerinti siūlės išvaizdą. Jis efektyviausias vidutinio ir didelio storio metalui. Užtikrina minimalų siūlės ir termiškai paveiktos zonos oksidaciją.',
      et: 'Seda keevitussegu kasutatakse kõrglegeritud teraste, peamiselt roostevabade teraste AISI 304 (C ≤ 0,08 %, Cr 17,5–20 %, Fe 65–74 %, Ni 8–11 %, Mn, P, S, Cu) ja AISI 316 (Mo lisandiga) TIG-keevituseks. Segu on spetsiaalselt välja töötatud, et suurendada läbikeevituse sügavust ja keevituskiirust, vähendada keevitusejärgseid deformatsioone ning parandada õmbluse välisilmet. Kõige tõhusam keskmise ja suure paksusega metalli keevitamisel. Tagab minimaalse õmbluse ja termiliselt mõjutatud tsooni oksüdeerumise.'
    },
    recommendedThickness: ['thin', 'thick']
  },
  'inoxline-h5': {
    isoStandard: 'ISO EN 14175: I2',
    isoStandardFull: '',
    penetration: 'high',
    smokeEmission: 'low',
    spatter: 'low',
    application: {
      ru: 'Используется для TIG-сварки нержавеющих сталей, в том числе в полностью механизированных (orbital) процессах. Обеспечивает стабильную дугу и надежное проплавление.',
      en: 'This welding mixture is specifically developed for use in automated and mechanized systems, including orbital welding, and is intended for welding high-alloy (stainless) steels. The mixture provides very deep penetration and high welding speed.',
      lv: 'Šis metināšanas maisījums ir īpaši izstrādāts izmantošanai automatizētās un mehānizētās sistēmās, tostarp orbitālajā metināšanā, un paredzēts augstleģēto (nerūsējošo) tēraudu metināšanai. Maisījums nodrošina ļoti dziļu izkausējumu un augstu metināšanas ātrumu.',
      lt: 'Šis suvirinimo mišinys specialiai sukurtas naudoti automatizuotose ir mechanizuotose sistemose, įskaitant orbitinį suvirinimą, ir skirtas aukštai legiruotų (nerūdijančių) plienų suvirinimui. Mišinys užtikrina labai gilų įlydį ir didelį suvirinimo greitį.',
      et: 'See keevitussegu on spetsiaalselt välja töötatud kasutamiseks automatiseeritud ja mehhaniseeritud süsteemides, sealhulgas orbitaalsel keevitamisel, ning on mõeldud kõrglegeritud (roostevabade) teraste keevitamiseks. Segu tagab väga sügava läbikeevituse ja suure keevituskiiruse.'
    },
    recommendedThickness: ['thick']
  },
  // Al-alloys + TIG/MIG
  'aluline-he50': {
    isoStandard: 'ISO EN 14175: I2',
    isoStandardFull: '',
    penetration: 'high',
    smokeEmission: 'low',
    spatter: 'low',
    application: {
      ru: 'Рекомендуется для MIG/TIG сварки алюминия и его сплавов при повышенных требованиях к проплавлению и скорости.',
      en: 'This welding mixture is used for welding non‑ferrous metals and their alloys, primarily aluminum. Due to the specially selected composition, it provides very deep penetration and allows a significant increase in welding speed. As a rule, it is used for welding medium and thick materials.',
      lv: 'Šis metināšanas maisījums tiek izmantots krāsaino metālu un to sakausējumu, galvenokārt alumīnija, metināšanai. Pateicoties īpaši izvēlētajam sastāvam, tas nodrošina ļoti dziļu izkausējumu un ļauj ievērojami palielināt metināšanas ātrumu. Parasti to izmanto vidēja un liela biezuma materiālu metināšanai.',
      lt: 'Šis suvirinimo mišinys naudojamas spalvotųjų metalų ir jų lydinių, pirmiausia aliuminio, suvirinimui. Dėl specialiai parinktos sudėties jis užtikrina labai gilų įlydį ir leidžia žymiai padidinti suvirinimo greitį. Paprastai jis naudojamas vidutinio ir didelio storio medžiagų suvirinimui.',
      et: 'Seda keevitussegu kasutatakse värviliste metallide ja nende sulamite, eeskätt alumiiniumi, keevitamiseks. Spetsiaalselt valitud koostise tõttu tagab see väga sügava läbikeevituse ja võimaldab keevituskiirust oluliselt suurendada. Reeglina kasutatakse seda keskmise ja suure paksusega materjalide keevitamisel.'
    },
    recommendedThickness: ['thick']
  },
  'aluline-he70': {
    isoStandard: 'ISO EN 14175: I2',
    isoStandardFull: '',
    penetration: 'high',
    smokeEmission: 'low',
    spatter: 'low',
    application: {
      ru: 'Подходит для MIG/TIG сварки алюминия и его сплавов при необходимости высокой производительности и глубокого проплавления.',
      en: 'This welding mixture is used for welding non‑ferrous metals and their alloys, primarily aluminum. Due to the specially selected composition, it provides maximum penetration and allows a significant increase in welding speed. As a rule, it is used for welding medium and thick materials.',
      lv: 'Šis metināšanas maisījums tiek izmantots krāsaino metālu un to sakausējumu, galvenokārt alumīnija, metināšanai. Pateicoties īpaši izvēlētajam sastāvam, tas nodrošina maksimālu izkausējumu un ļauj ievērojami palielināt metināšanas ātrumu. Parasti to izmanto vidēja un liela biezuma materiālu metināšanai.',
      lt: 'Šis suvirinimo mišinys naudojamas spalvotųjų metalų ir jų lydinių, pirmiausia aliuminio, suvirinimui. Dėl specialiai parinktos sudėties jis užtikrina maksimalų įlydį ir leidžia žymiai padidinti suvirinimo greitį. Paprastai jis naudojamas vidutinio ir didelio storio medžiagų suvirinimui.',
      et: 'Seda keevitussegu kasutatakse värviliste metallide ja nende sulamite, eeskätt alumiiniumi, keevitamiseks. Spetsiaalselt valitud koostise tõttu tagab see maksimaalse läbikeevituse ja võimaldab keevituskiirust oluliselt suurendada. Reeglina kasutatakse seda keskmise ja suure paksusega materjalide keevitamisel.'
    },
    recommendedThickness: ['thick']
  }
};

// Группы критериев оценки (1–5)
const criteriaGroups = {
  ferroline: {
    gasIds: [
      'ferroline-c25',
      'ferroline-c18',
      'ferroline-c12x2',
      'ferroline-c6x1',
      'ferroline-c8'
    ],
    criteria: [
      { id: 'penetrationLevel', label: { ru: 'Уровень проплавления шва', en: 'Weld penetration level', lv: 'Šuves iespiešanās līmenis', lt: 'Siūlės įlydžio lygis', et: 'Keevitusõmbluse läbikeevituse tase' } },
      { id: 'porosityResistance', label: { ru: 'Устойчивость к образованию пористости', en: 'Porosity resistance', lv: 'Izturība pret porainību', lt: 'Atsparumas poringumui', et: 'Poorsuse tekke vastupidavus' } },
      { id: 'cleaningEase', label: { ru: 'Легкость очистки сварного шва', en: 'Ease of weld cleaning', lv: 'Šuves tīrīšanas vieglums', lt: 'Siūlės valymo lengvumas', et: 'Keevitusõmbluse puhastamise lihtsus' } },
      { id: 'airCleanliness', label: { ru: 'Чистота воздуха вокруг зоны сварки', en: 'Air cleanliness around the weld zone', lv: 'Gaisa tīrība ap metināšanas zonu', lt: 'Oro švara aplink suvirinimo zoną', et: 'Õhu puhtus keevitustsooni ümber' } },
      { id: 'lowSpatter', label: { ru: 'Низкое разбрызгивание', en: 'Low spatter', lv: 'Zema šļakatu veidošanās', lt: 'Mažas taškymasis', et: 'Väike pritsmete hulk' } }
    ]
  },
  inoxlineMag: {
    gasIds: [
      'inoxline-c2',
      'inoxline-x2',
      'inoxline-he15c2',
      'inoxline-c3h1'
    ],
    criteria: [
      { id: 'penetrationUniformity', label: { ru: 'Глубина и равномерность проплавления шва', en: 'Penetration depth and uniformity', lv: 'Šuves iespiešanās dziļums un vienmērība', lt: 'Įlydžio gylis ir tolygumas', et: 'Läbikeevituse sügavus ja ühtlus' } },
      { id: 'arcStability', label: { ru: 'Стабильность горения сварочной дуги', en: 'Welding arc stability', lv: 'Metināšanas loka stabilitāte', lt: 'Suvirinimo lanko stabilumas', et: 'Keevituskaare stabiilsus' } },
      { id: 'surfaceCleanliness', label: { ru: 'Чистота поверхности шва и окружающей зоны', en: 'Cleanliness of the seam surface and surrounding area', lv: 'Šuves virsmas un apkārtējās zonas tīrība', lt: 'Siūlės paviršiaus ir aplinkinės zonos švara', et: 'Õmbluse pinna ja ümbruse puhtus' } }
    ]
  },
  tigGroup: {
    gasIds: [
      'inoxline-he3h1',
      'inoxline-h5'
    ],
    criteria: [
      { id: 'penetrationUniformity', label: { ru: 'Глубина и равномерность проплавления шва', en: 'Penetration depth and uniformity', lv: 'Šuves iespiešanās dziļums un vienmērība', lt: 'Įlydžio gylis ir tolygumas', et: 'Läbikeevituse sügavus ja ühtlus' } },
      { id: 'arcStability', label: { ru: 'Стабильность горения сварочной дуги', en: 'Welding arc stability', lv: 'Metināšanas loka stabilitāte', lt: 'Suvirinimo lanko stabilumas', et: 'Keevituskaare stabiilsus' } },
      { id: 'weldingSpeed', label: { ru: 'Скорость сварки', en: 'Welding speed', lv: 'Metināšanas ātrums', lt: 'Suvirinimo greitis', et: 'Keevituskiirus' } },
      { id: 'surfaceCleanliness', label: { ru: 'Чистота поверхности шва', en: 'Seam surface cleanliness', lv: 'Šuves virsmas tīrība', lt: 'Siūlės paviršiaus švara', et: 'Õmbluse pinna puhtus' } }
    ]
  },
  aluline: {
    gasIds: [
      'ar',
      'aluline-he30',
      'aluline-he50',
      'aluline-he70'
    ],
    criteria: [
      { id: 'penetrationUniformity', label: { ru: 'Глубина и равномерность проплавления шва', en: 'Penetration depth and uniformity', lv: 'Šuves iespiešanās dziļums un vienmērība', lt: 'Įlydžio gylis ir tolygumas', et: 'Läbikeevituse sügavus ja ühtlus' } },
      { id: 'arcStability', label: { ru: 'Стабильность горения сварочной дуги', en: 'Welding arc stability', lv: 'Metināšanas loka stabilitāte', lt: 'Suvirinimo lanko stabilumas', et: 'Keevituskaare stabiilsus' } },
      { id: 'weldingSpeed', label: { ru: 'Скорость сварки', en: 'Welding speed', lv: 'Metināšanas ātrums', lt: 'Suvirinimo greitis', et: 'Keevituskiirus' } }
    ]
  }
};

// Оценки по критериям для газов (1–5)
const scoreMaps = {
  positive: { low: 1, medium: 3, high: 5 },
  negative: { low: 5, medium: 3, high: 1 },
  cleaning: { easy: 5, medium: 3, hard: 1 }
};

const defaultScore = 3;

const getScore = (map, value) => {
  if (!value) return defaultScore;
  return map[value] ?? defaultScore;
};

const getPositiveScore = (value) => getScore(scoreMaps.positive, value);
const getNegativeScore = (value) => getScore(scoreMaps.negative, value);
const getCleaningScore = (value) => getScore(scoreMaps.cleaning, value);

const gasCriteriaScores = {
  // Группа Ferroline
  'ferroline-c25': {
    penetrationLevel: getPositiveScore(gasProperties['ferroline-c25']?.penetration),
    porosityResistance: getNegativeScore(gasProperties['ferroline-c25']?.porosityRisk),
    cleaningEase: getCleaningScore(gasProperties['ferroline-c25']?.cleaningDifficulty),
    airCleanliness: getNegativeScore(gasProperties['ferroline-c25']?.smokeEmission),
    lowSpatter: getNegativeScore(gasProperties['ferroline-c25']?.spatter)
  },
  'ferroline-c18': {
    penetrationLevel: getPositiveScore(gasProperties['ferroline-c18']?.penetration),
    porosityResistance: getNegativeScore(gasProperties['ferroline-c18']?.porosityRisk),
    cleaningEase: getCleaningScore(gasProperties['ferroline-c18']?.cleaningDifficulty),
    airCleanliness: getNegativeScore(gasProperties['ferroline-c18']?.smokeEmission),
    lowSpatter: getNegativeScore(gasProperties['ferroline-c18']?.spatter)
  },
  'ferroline-c12x2': {
    penetrationLevel: getPositiveScore(gasProperties['ferroline-c12x2']?.penetration),
    porosityResistance: getNegativeScore(gasProperties['ferroline-c12x2']?.porosityRisk),
    cleaningEase: getCleaningScore(gasProperties['ferroline-c12x2']?.cleaningDifficulty),
    airCleanliness: getNegativeScore(gasProperties['ferroline-c12x2']?.smokeEmission),
    lowSpatter: getNegativeScore(gasProperties['ferroline-c12x2']?.spatter)
  },
  'ferroline-c6x1': {
    penetrationLevel: getPositiveScore(gasProperties['ferroline-c6x1']?.penetration),
    porosityResistance: getNegativeScore(gasProperties['ferroline-c6x1']?.porosityRisk),
    cleaningEase: getCleaningScore(gasProperties['ferroline-c6x1']?.cleaningDifficulty),
    airCleanliness: getNegativeScore(gasProperties['ferroline-c6x1']?.smokeEmission),
    lowSpatter: getNegativeScore(gasProperties['ferroline-c6x1']?.spatter)
  },
  'ferroline-c8': {
    penetrationLevel: getPositiveScore(gasProperties['ferroline-c8']?.penetration),
    porosityResistance: getNegativeScore(gasProperties['ferroline-c8']?.porosityRisk),
    cleaningEase: getCleaningScore(gasProperties['ferroline-c8']?.cleaningDifficulty),
    airCleanliness: getNegativeScore(gasProperties['ferroline-c8']?.smokeEmission),
    lowSpatter: getNegativeScore(gasProperties['ferroline-c8']?.spatter)
  },
  // Группа Inoxline (MAG)
  'inoxline-c2': {
    penetrationUniformity: getPositiveScore(gasProperties['inoxline-c2']?.penetration),
    arcStability: defaultScore,
    surfaceCleanliness: getNegativeScore(gasProperties['inoxline-c2']?.silicateIslands)
  },
  'inoxline-x2': {
    penetrationUniformity: getPositiveScore(gasProperties['inoxline-x2']?.penetration),
    arcStability: defaultScore,
    surfaceCleanliness: getNegativeScore(gasProperties['inoxline-x2']?.silicateIslands)
  },
  'inoxline-he15c2': {
    penetrationUniformity: getPositiveScore(gasProperties['inoxline-he15c2']?.penetration),
    arcStability: defaultScore,
    surfaceCleanliness: getNegativeScore(gasProperties['inoxline-he15c2']?.silicateIslands)
  },
  'inoxline-c3h1': {
    penetrationUniformity: getPositiveScore(gasProperties['inoxline-c3h1']?.penetration),
    arcStability: defaultScore,
    surfaceCleanliness: getNegativeScore(gasProperties['inoxline-c3h1']?.silicateIslands)
  },
  'inoxline-he3h1': {
    penetrationUniformity: getPositiveScore(gasProperties['inoxline-he3h1']?.penetration),
    arcStability: defaultScore,
    weldingSpeed: defaultScore,
    surfaceCleanliness: getNegativeScore(gasProperties['inoxline-he3h1']?.silicateIslands)
  },
  'inoxline-h5': {
    penetrationUniformity: getPositiveScore(gasProperties['inoxline-h5']?.penetration),
    arcStability: defaultScore,
    weldingSpeed: defaultScore,
    surfaceCleanliness: getNegativeScore(gasProperties['inoxline-h5']?.silicateIslands)
  },
  // Группа Aluline
  'ar': {
    penetrationUniformity: getPositiveScore(gasProperties['ar']?.penetration),
    arcStability: defaultScore,
    weldingSpeed: defaultScore
  },
  'aluline-he30': {
    penetrationUniformity: getPositiveScore(gasProperties['aluline-he30']?.penetration),
    arcStability: defaultScore,
    weldingSpeed: defaultScore
  },
  'aluline-he50': {
    penetrationUniformity: getPositiveScore(gasProperties['aluline-he50']?.penetration),
    arcStability: defaultScore,
    weldingSpeed: defaultScore
  },
  'aluline-he70': {
    penetrationUniformity: getPositiveScore(gasProperties['aluline-he70']?.penetration),
    arcStability: defaultScore,
    weldingSpeed: defaultScore
  }
};

// Текстовые описания для характеристик
const propertyLabels = {
  penetration: {
    low: 'малая глубина / ширина',
    medium: 'средняя',
    high: 'большая'
  },
  smokeEmission: {
    low: 'мало',
    medium: 'средне',
    high: 'много'
  },
  porosityRisk: {
    low: 'малая',
    medium: 'средняя',
    high: 'высокая'
  },
  cleaningDifficulty: {
    easy: 'легкая',
    medium: 'средняя',
    hard: 'трудоемкая'
  },
  silicateIslands: {
    low: 'мало',
    medium: 'средне',
    high: 'много'
  },
  spatter: {
    low: 'мало',
    medium: 'средне',
    high: 'много'
  },
  thickness: {
    thin: 'тонкие толщины',
    thick: 'большие толщины'
  }
};

// Предупреждение о защите корня шва
const rootProtectionWarning = 'При TIG-сварке нержавеющих сталей без защиты корня шва с обратной стороны образуются твёрдые оксиды хрома, ухудшающие коррозионную стойкость.';

