import { es, type Messages } from "./es";

/**
 * EUSKARAZKO TESTUAK. es.ts-ren egitura bera.
 * // REVISAR EUSKERA (nativo): todos los textos de este archivo son una traducción de trabajo
 * y deben revisarlos una persona nativa antes de publicar.
 * ARAU: hemen ez da Iparraren tarifako zifrarik agertzen.
 */
export const eu: Messages = {
  // REVISAR EUSKERA (nativo)
  meta: {
    title: "Iparra Laboral · Zure enpresaren lan-iparra",
    description:
      "Iparrak lan-araudia zure enpresaren benetako egoerarekin gurutzatzen du eta arazoa iritsi aurretik zer egin esaten dizu. Eta zure bulegoko lan errepikakorrak automatizatzen ditugu.",
    ogAlt: "Iparra Laboral · Zure enpresaren lan-iparra",
  },
  // REVISAR EUSKERA (nativo)
  nav: {
    how: "Nola dabilen",
    modules: "Moduluak",
    automations: "Automatizazioak",
    pricing: "Nola lan egiten dugun",
    grants: "Laguntzak", // REVISAR EUSKERA (nativo)
    about: "Nor gara",
    contact: "Harremana",
    cta: "Hitz egin dezagun 15 minutuz",
    menu: "Ireki menua",
    close: "Itxi menua",
    skip: "Joan edukira",
    language: "Hizkuntza",
    home: "Iparra Laboral, joan hasierara",
    main: "Nabigazio nagusia",
  },
  // REVISAR EUSKERA (nativo)
  hero: {
    title: "Zure enpresaren lan-iparra",
    subtitle:
      "Iparrak araudia zure enpresaren benetako egoerarekin gurutzatzen du eta arazoa iritsi aurretik zer egin esaten dizu. Eta zure bulegoko lan errepikakorrak automatizatzen ditugu.",
    ctaPrimary: "Eskatu bilera bat",
    ctaSecondary: "Ikusi nola dabilen",
    priceLink: "Zenbat balio du?",
    // REVISAR EUSKERA (nativo)
    guarantees: ["Gaztelaniaz, euskaraz eta ingelesez", "Datuen babesa diseinutik", "Prezio itxia, orduka kobratu gabe"],
    sources: ["Langileen Estatutua", "Hitzarmen kolektiboa", "Gizarte Segurantza", "Arriskuen prebentzioa", "Jurisprudentzia"],
    videoLabel:
      "Soinurik gabeko bideoa: pertsona batek Iparraren demoa erakusten du enpresa fikziozko batekin. Semaforodun panela, gatazka baten aurreko laguntzailea, pertsona baten fitxa, araudia, simulagailua eta txostenak ikusten dira.",
  },
  // REVISAR EUSKERA (nativo)
  video: {
    badge: "Demo pribatua · Eskatu sarbidea",
    play: "Ikusi bideoa",
    fictitious: "Datu fikziozkoak",
  },
  // REVISAR EUSKERA (nativo)
  problem: {
    eyebrow: "Arazoa",
    title: "Zuzendaritza batek ondo ezagutzen dituen hiru gauza",
    items: [
      {
        title: "Araudia aldatu egiten da eta inork ez dizu abisatzen.",
        text: "Hitzarmen berri bat, kotizazioetan aldaketa bat, epai bat. Berandu konturatzen zara, zuzentzeko garaia denean.",
      },
      {
        title: "Gaizki kudeatutako gatazka batek dirua kostatzen du.",
        text: "Pasatzen den epe batek edo gaizki idatzitako gutun batek barne-arazo bat demanda bihurtzen du.",
      },
      {
        title: "Langileei buruzko erabakiak begiz hartzen dira.",
        text: "Txanda bat gehitzeak edo 100 pertsona gainditzeak zure betebeharrak aldatzen ditu. Hobe erabaki aurretik jakitea.",
      },
    ],
  },
  // REVISAR EUSKERA (nativo)
  how: {
    eyebrow: "Nola dabilen",
    title: "Legea, zure enpresari aplikatuta",
    intro: "Iparrak ez dizu legea ematen. Legea zure enpresari aplikatuta ematen dizu, hiru urratsetan.",
    steps: [
      {
        title: "Egoera-galdetegia",
        text: "15 minutu inguru. Langileak, txandak, hitzarmena, prebentzioa eta gatazka irekiak: Iparrak zuei buruz jakin behar duena.",
      },
      {
        title: "Hileko berrikuspena",
        text: "Hilero zurekin berrikusten dugu zer aldatu den: altak, bajak, amaitzen diren kontratuak eta arau berriak.",
      },
      {
        title: "Zure enpresarentzako erantzunak, ez orokorrak",
        text: "Alerta bakoitzak oinarri duen araua eta zure enpresako datua aipatzen ditu. Badakizu zer egin eta zergatik.",
      },
    ],
  },
  // REVISAR EUSKERA (nativo)
  modules: {
    eyebrow: "Moduluak",
    title: "Aplikazioa, piezaz pieza",
    intro: "Modulu bakoitzak lan-kudeaketaren zati bat ebazten du. Aukeratzen duzun planaren arabera konbinatzen dira.",
    ask: "Galdetu pieza honi buruz",
    items: [
      {
        id: "panel",
        title: "Semaforodun panela",
        text: "Zure enpresaren lan-egoera begirada batean: berdea, horia edo gorria, arrazoiarekin eta larritasunaren eta epearen arabera ordenatutako alertekin.",
        media: "Demoaren pantaila-argazkia: hasierako panela, semaforoa horian eta arloen araberako banaketa.",
      },
      {
        id: "asistente",
        title: "Gorabeheren laguntzailea",
        text: "Gertatutakoa kontatzen duzu eta arrisku-maila, aplikatu beharreko araudia eta jarduerak ordenan jasotzen dituzu. Dokumentua berrikusteko eta sinatzeko prest.",
        media: "Soinurik gabeko klipa: laguntzaileak gaueko txandako gatazka bat aztertzen du eta zitazio bat prestatzen du.",
      },
      {
        id: "persona",
        title: "Pertsona bakoitzaren fitxa",
        text: "Langile bakoitzari gertatzen zaion guztia leku bakarrean: kontratua, txanda, bajak, lanaldi-murrizketa, telelana edo batzordeko kide den.",
        media: "Soinurik gabeko klipa: pertsona baten bilaketa langileen zerrendan eta haren egoera.",
      },
      {
        id: "normativa",
        title: "Araudia eta betetzea",
        text: "Zure betetze-ehunekoa arloka, zer falta den eta zer egin lehenik. Eta arau bakoitzean, nola eragiten dizun.",
        media: "Demoaren pantaila-argazkia: betetze orokorra eta arlokakoa.",
      },
      {
        id: "simulador",
        title: "Simulagailua",
        text: "Handitu, murriztu edo txandak aldatu aurretik, ikusten duzu zer betebehar aldatzen diren eta aukera bakoitzak zer dakarren.",
        media: "Soinurik gabeko klipa: langileak handitzeko simulazioa eta haren aginte-koadroa.",
      },
      {
        id: "informes",
        title: "Txantiloidun txostenak", // REVISAR EUSKERA (nativo)
        text: "Absentismoa, oporrak eta absentziak, langileak eta kontratuak, lan-kostua eta hirugarrenentzako txostenak. Zure markarekin, zuzendaritza-batzorderako prest.", // REVISAR EUSKERA (nativo)
        media: "Soinurik gabeko klipa: absentismo-txosten bat irekitzea.",
      },
    ],
  },
  // REVISAR EUSKERA (nativo)
  pieces: {
    eyebrow: "Piezaka",
    title: "Aukeratu behar duzuna bakarrik",
    intro: "Ez duzu dena kontratatu beharrik. Txostenak bakarrik har ditzakezu, zeregin bat automatizatu edo dena batera.",
    diagramLabel: "Iparraren bi pieza-familiak: Iparra aplikazioa eta automatizazioak", // REVISAR EUSKERA (nativo)
    combosTitle: "Konbinatzeko hiru modu",
    combos: {
      reports: { quote: "«Txostenak bakarrik nahi ditut»", text: "Aplikazioaren txosten-modulua bakarrik." }, // REVISAR EUSKERA (nativo)
      mailOrders: { quote: "«Posta eta parteak kendu nahi ditut gainetik»", text: "Bi automatizazio, aplikaziorik gabe." },
      all: { quote: "«Dena nahi dut»", text: "Aplikazio osoa, txostenak barne, eta automatizazioak." }, // REVISAR EUSKERA (nativo)
    },
    chosen: "Aukeratutako piezak",
    closing: "Pieza batekin hasten zara eta nahi duzunean gehitzen dituzu besteak. Programaz aldatu gabe.",
    config: {
      title: "Eraiki zure Iparra", // REVISAR EUSKERA (nativo)
      intro: "Markatu interesatzen zaizkizun piezak eta ikusi zer egokitzen zaizun. Ez da ezer gordetzen eta ez da orri honetatik ateratzen.",
      panelTitle: "Zure Iparra",
      empty: "Oraindik ez duzu piezarik aukeratu.",
      plan: "Honekin {plan} plana egokitzen zaizu.",
      autoOnly: "Automatizazioak bakarrik, aplikaziorik gabe.",
      autoOne: "Automatizazio 1:",
      autoMany: "{n} automatizazio:",
      tierLabel: "maila",
      cta: "Eskatu konbinazio honen prezioa",
      reset: "Ezabatu hautaketa",
      mailSubject: "Nire konbinaziorako prezioa",
      mailIntro: "Kaixo. Konbinazio honen prezioa jakin nahiko nuke:",
      noPrice: "Hemen ez dago preziorik: diagnostikoaren ondoren ematen dizugu, itxita.",
    },
  },
  // REVISAR EUSKERA (nativo)
  automations: {
    eyebrow: "Automatizazioak",
    title: "Neurrira egindako automatizazioak",
    intro: "Bulegoko lan errepikakorrak, berez eginda.",
    items: [
      { title: "Posta laburtuta eta lehenetsita", text: "Eguna hastean, ordutegitik kanpo iritsitakoaren laburpena duzu, premiaren arabera ordenatuta." },
      { title: "Lan-parte digitalak", text: "Partea mugikorrean betetzen da, tailerrean edo obran. Inork ez du berriro eskuz pasatzen." },
      { title: "Berez artxibatzen diren txostenak", text: "Txosten bakoitza bere bezeroaren edo eskaeraren karpetara doa, izen egokiarekin." },
      { title: "Abisudun agendak", text: "Epemugak, berrikuspenak eta hitzorduak, pertsona egokiari garaiz abisatuta." },
    ],
    points: [
      "Aplikazioarekin edo bereizita kontratatzen dira.",
      "Gaztelaniaz, euskaraz eta ingelesez dabiltza.",
      "Katalogoko prezio itxia. Ez dugu inoiz orduka kobratzen.",
    ],
  },
  // REVISAR EUSKERA (nativo)
  audience: {
    eyebrow: "Norentzat",
    title: "Pertsonak eta paperak dituen edozein enpresarentzat",
    intro: "Sektorea berdin da: taldea, bete beharreko arauak eta errepikatzen diren zereginak badituzu, Iparrak laguntzen dizu.",
    withApp: "Aplikazioarekin",
    withAuto: "Automatizazioarekin",
    cases: [
      {
        id: "taller",
        title: "Tailerra edo lantegia",
        app: ["Tailerreko gorabeherak, haien arriskua eta jarraitu beharreko urratsak", "Laneko arriskuen prebentzioa", "Txandak"],
        auto: ["Lan-parte digitalak", "Eskaeraka ordenatutako dokumentazioa"],
      },
      {
        id: "clinica",
        title: "Hortz-klinika edo osasun-zentroa",
        app: ["Lanaldi-murrizketak", "Gainjartzen diren oporrak", "Lanaldiaren erregistroa"],
        auto: ["Hitzorduen oroigarriak", "Norbaitek ezeztatzean tarte libreen abisua"],
      },
      {
        id: "hosteleria",
        title: "Jatetxea edo hotela",
        app: ["Denboraldiko kontratuak", "Aldizkako finkoak", "Atsedenaldiak eta koadranteak"],
        auto: ["Berez bidaltzen diren txanda-koadranteak", "Erreserben eta postaren eguneko laburpena"],
      },
      {
        id: "asociacion",
        title: "Elkartea, ikastetxea edo aisialdi-zentroa",
        app: ["Begiraleen kontratuak", "Adingabeekin lan egiteko derrigorrezko ziurtagiriak"],
        auto: ["Familien izen-emateak eta baimenak karpetaka ordenatuta"],
      },
    ],
    alsoLabel: "Baita ere",
    also: ["Bulego profesionalak", "Dendak", "Garraioa", "Eraikuntza", "Logistika", "Hirugarren sektorea"],
  },
  // REVISAR EUSKERA (nativo)
  start: {
    eyebrow: "Nola hasten gara",
    title: "Lau urrats, ezustekorik gabe",
    steps: [
      { title: "15 minutuko deia", text: "Zure kasua kontatzen diguzu eta argi esaten dizugu bat egiten dugun ala ez." },
      { title: "Diagnostikoa", text: "45 minutuko bilera, doakoa. Zure egoera eta zure lan errepikakorrak aztertzen ditugu." },
      { title: "Martxan jartzea", text: "Langileak kargatzen ditugu, zure hitzarmena konfiguratzen dugu eta zure taldea prestatzen dugu." },
      { title: "Hileko berrikuspena", text: "Hilero zurekin berrikusten dugu egoera, dena egunean egon dadin." },
    ],
  },
  // REVISAR EUSKERA (nativo)
  pricing: {
    eyebrow: "Nola lan egiten dugun",
    title: "Nola lan egiten dugun eta zenbat balio duen",
    intro: "Tarifa ezkuturik gabe eta orduka kobratu gabe. Zure prezioa nola kalkulatzen den azaltzen dizugu.",
    compare: {
      title: "Ez da neurrira egindako garapen bat. Ezta programa zurrun bat ere.",
      cols: [
        {
          title: "Ez da neurrira egindako garapen garestia.",
          text: "Iparraren % 80 eginda eta probatuta dago. Pieza-katalogo batekin lan egiten dugu: aplikazioaren moduluak eta automatizazioak, prezio itxiarekin eta astetan neurtutako epearekin. Ez dugu inoiz orduka kobratzen.",
        },
        {
          title: "Ez da programa orokor bat.",
          text: "Gainerako % 20a zuena da: zuen hitzarmena, zuen prozesuak, zuen izena duen pantaila. Eta hilero zuen egoera berrikusten dugu, erantzunak zuzenak izaten jarrai dezaten.",
        },
      ],
      quote: "% 80 eginda dago. Falta den % 20a zuena da.",
    },
    formula: {
      title: "Horrela kalkulatzen da zure prezioa",
      intro: "Batu egiten diren hiru pieza. Erabiltzen dituzunak bakarrik ordaintzen dituzu.",
      pieces: [
        {
          title: "Ezarpena",
          tag: "Ordainketa bakarra",
          text: "Barne hartzen ditu egoera-galdetegia, langileen karga, hitzarmenaren konfigurazioa, zure markadun pantaila eta prestakuntza.",
        },
        {
          title: "Hileko kuota",
          tag: "Hilero",
          text: "Bi gauzaren araberakoa da: aukeratzen duzun plana eta zure langileen kopurua.",
        },
        {
          title: "Automatizazioak",
          tag: "Aukerakoak",
          text: "Aplikaziorik gabe ere kontrata daitezke. Bakoitzak katalogoko prezio itxia eta hileko mantentze txiki bat ditu.",
        },
      ],
    },
    plans: {
      title: "Kuota: plana",
      intro: "Plan bakoitzak aurrekoaren guztia barne hartzen du.",
      items: [
        { name: "Esencial", lead: "Ikusi eta aurreratu", features: ["Semaforodun panela eta alertak", "Pertsona bakoitzaren fitxa", "Araudia eta betetzea", "Txantiloidun txostenak"] }, // REVISAR EUSKERA (nativo)
        { name: "Avanzado", lead: "Gorabehera bakoitzean jardun", features: ["Esencial-en guztia", "Gorabeheren laguntzailea", "Lege-epeak dituzten espedienteak", "Sinatzeko prest dauden dokumentuak"] },
        { name: "Integral", lead: "Datuekin erabaki", features: ["Avanzado-ren guztia", "Erabakien simulagailua", "Langileen analitika", "Hainbat lantoki"] },
      ],
      included: "Barne",
    },
    size: {
      title: "Kuota: tamaina",
      text: "Zure langileen kopurua. Pertsona gehiagorekin, hilero jarraitu beharreko egoera gehiago daude.",
    },
    tiers: {
      title: "Automatizazioak: hiru maila",
      items: [
        { name: "Estándar", time: "1-2 aste", text: "Betiko tresnen gainean dabiltza. Adibidez, postaren laburpena edo oroigarriak." },
        { name: "Conectada", time: "3-5 aste", text: "Hainbat tresna elkarrekin konektatzen dituzte. Adibidez, lan-parte digitalak edo bezero bakoitzeko karpetak." },
        { name: "Integración", time: "6-10 aste", text: "Zure ERParekin edo nomina-programarekin integratzen dira." },
      ],
      note: "Automatizazio bakoitzak katalogoko prezio itxia eta hileko mantentze txiki bat ditu.",
      timeLabel: "Martxan:",
    },
    quoteLine: "Prezio itxia 48 ordutan ematen dizugu, 45 minutuko diagnostiko-bilera baten ondoren, doakoa eta konpromisorik gabea.",
    payment: {
      title: "Zuk aukeratzen duzu nola ordaindu",
      items: [
        { title: "Hasierako ordainketa eta kuota", text: "Aukera ohikoena." },
        { title: "Hasierako ordainketarik gabe", text: "Ezarpena kuotetan banatzen da." },
        { title: "Faseka", text: "Zati bakoitza erabiltzen hasten zarenean ordaintzen da." },
        // REVISAR EUSKERA (nativo)
        { title: "Laguntza publikoekin", text: "Ezarpenaren zati bat diruz lagundua izan daiteke." },
      ],
      // REVISAR EUSKERA (nativo)
      grantsLink: "Ikusi laguntzak",
    },
  },
  // REVISAR EUSKERA (nativo)
  roi: {
    title: "Zenbat aurreztu dezakezu?",
    intro: "Bulegoko zeregin asko berez egin daitezke. Erantzun hiru galderari eta zenbat denbora berreskuratuko zenukeen esango dizugu.",
    examplesTitle: "Edo begiratu adibide bat",
    examples: {
      services: { title: "10 pertsonako zerbitzu-enpresa", tasks: "Posta eta txostenak" },
      workshop: { title: "50 pertsonako industria-tailerra", tasks: "Posta, parteak eta dokumentuak" },
    },
    exampleCta: "Ikusi adibide hau",
    exampleShown: "Adibidea kargatuta",
    step: "Urratsa",
    people: { label: "Zenbat pertsonak egiten dute lan zure enpresan?", minus: "Pertsona bat gutxiago", plus: "Pertsona bat gehiago", slider: "Pertsona kopurua" },
    sector: {
      label: "Zertan dihardu zure enpresak?",
      hint: "Horrela ohiko zereginak markatzen dizkizugu. Gero alda ditzakezu.",
      items: { industry: "Tailerra edo industria", office: "Bulegoa edo zerbitzuak", health: "Klinika edo osasuna", hospitality: "Ostalaritza edo merkataritza" },
    },
    tasksLabel: "Zein zeregin kendu nahiko zenituzke gainetik?",
    tasks: {
      mail: "Goizero posta irakurri eta ordenatu",
      staffReports: "Langileen txostenak prestatu (oporrak, bajak, kontratuak)",
      workOrders: "Lan-parteak eskuz pasatu",
      clientDocs: "Bezeroen edo eskaeren dokumentuak bilatu eta artxibatu",
      reminders: "Hitzorduak, epeak eta epemugak gogoratu",
    },
    perWeek: "h/aste",
    rate: { label: "Lan-ordu baten kostua", note: "Espainiako batez besteko lan-kostua orduko, INEren arabera: 26,18 €.", link: "Iturria: INE" },
    resultTitle: "Honekin…",
    result: {
      hours: { pre: "Astean ", strong: "{n} ordu inguru", post: " berreskuratzen dituzu." },
      days: { pre: "Urtean ", strong: "{n} lanaldi inguru", post: " dira." },
      money: { pre: "Urtean ", strong: "{n} inguru", post: " balio du." },
    },
    noTasks: "Markatu zeregin bat gutxienez emaitza ikusteko.",
    chartLabel: "Asteko orduak zereginka",
    howTitle: "Nola kalkulatzen dugu?",
    how: [
      "Markatzen dituzun zereginen orduak batzen ditugu. Batzuk pertsona kopuruarekin hazten dira: adibidez, langileen txostenak 0,1 h dira pertsonako astean.",
      "Urteko lanaldiak = orduak × 46 aste ÷ 8 ordu. Urteko euroak = orduak × orduko kostua × 46 aste.",
    ],
    estimate: "Kalkulu gutxi gorabeherakoa da. Diagnostiko-bileran zure benetako datuekin kalkulatzen dugu.",
    privacy: "Dena zure nabigatzailean kalkulatzen da. Daturik ez da orri honetatik ateratzen eta ez da gordetzen.",
    cta: "Kalkulua nire datuekin nahi dut",
  },
  // REVISAR EUSKERA (nativo)
  cta: {
    text: "Zure enpresan zenbat izango litzatekeen jakin nahi duzu? Konpromisorik gabe kalkulatuko dizugu.", // REVISAR EUSKERA (nativo)
    button: "Eskatu zure kalkulua", // REVISAR EUSKERA (nativo)
  },
  // REVISAR EUSKERA (nativo)
  team: {
    eyebrow: "Nor gara",
    title: "Iparra Laboral-eko taldea", // REVISAR EUSKERA (nativo)
    intro: "Ekonomia, lan-kudeaketa eta teknologia taldean, inguruko lan-aholkularitza baten laguntzarekin.", // REVISAR EUSKERA (nativo),
    teamLabel: "Taldea", // REVISAR EUSKERA (nativo)
    people: [
      {
        initials: "MA",
        name: "Maider Artano",
        role: "Iparra Laboral",
        text: "Ekonomian graduatua, Auditoretzako masterra eta Lan Kudeaketa eta Enpresen Zuzendaritzako masterra. Aurretiko esperientzia KPMGn.",
      },
      {
        initials: "JM",
        name: "Joaquin Martin",
        role: "Iparra Laboral",
        text: "ETZ eta Informatika Ingeniaritzako titulazio bikoitza eta Banka eta Finantza Erregulazioko masterra. Aurretiko esperientzia PwCn.",
      },
    ],
    collaborator: {
      label: "Lankidea · Lan-aholkularitza", // REVISAR EUSKERA (nativo)
      initials: "MJR",
      name: "Maria Jose Rodriguez",
      role: "Jakin aholkularitzako bazkidea",
      text: "20 urte baino gehiago inguruko enpresen ondoan. Jakin aholkularitzatik Iparra Laboralekin lankidetzan aritzen da.",
      note: "Iparra Laboralekin lankidetzan aritzen da, lan-aholkularitzan duen esperientzia ekarriz.", // REVISAR EUSKERA (nativo)
    },
  },
  // REVISAR EUSKERA (nativo)
  trust: {
    eyebrow: "Konfiantza eta datuak",
    title: "Zure datuak, ondo zainduta",
    items: [
      { title: "Datuen babesa diseinutik", text: "Iparra DBEOren arabera diseinatzen da: funtzio bakoitzerako beharrezko datuak bakarrik tratatzen dira." },
      { title: "Tratamendu-mandatua sinatuta", text: "Bezero bakoitzarekin DBEOk eskatzen duen tratamendu-mandatuaren kontratua sinatzen dugu." },
      { title: "Datuak EBn ostatatuta", text: "Zure enpresaren datuak Europar Batasunean dauden zerbitzarietan gordetzen dira." },
      { title: "Benetako pertsonak atzean", text: "Erantzun bakoitzaren atzean zure hitzarmena ezagutzen duten pertsonak daude. Zalantzarik baduzu, deitu iezaguzu." },
    ],
  },
  // REVISAR EUSKERA (nativo)
  contact: {
    eyebrow: "Harremana",
    title: "Hitz egin dezagun 15 minutuz",
    intro: "Kontatu zure kasua eta dei baterako tarte bat bilatuko dugu. Konpromisorik gabe.",
    form: {
      name: "Izena",
      company: "Enpresa",
      size: "Gutxi gorabeherako langile kopurua",
      sizePlaceholder: "Aukeratu bat",
      sizeOptions: ["10 baino gutxiago", "10-49", "50-249", "250 edo gehiago"],
      phone: "Telefonoa",
      email: "Helbide elektronikoa",
      message: "Mezua",
      messageHint: "Zer konpondu nahiko zenuke",
      optional: "aukerakoa",
      contactHint: "Utzi gutxienez telefono bat edo helbide elektroniko bat.",
      privacyBefore: "Irakurri dut eta onartzen dut ",
      privacyLink: "pribatutasun-politika",
      privacyAfter: ".",
      firstLayer:
        "Arduraduna: {ownerName} (Iparra Laboral). Helburua: zure eskaerari erantzutea. Ez dizkiegu zure datuak beste batzuei lagatzen. Sartzeko, zuzentzeko eta ezabatzeko eskubideak erabil ditzakezu, pribatutasun-politikan azaltzen den bezala.",
      submit: "Bidali",
      sending: "Bidaltzen…",
      errors: {
        name: "Idatzi zure izena.",
        company: "Idatzi zure enpresaren izena.",
        contact: "Utzi telefono bat edo helbide elektroniko bat.",
        email: "Berrikusi helbide elektronikoa: ez dirudi zuzena.",
        phone: "Berrikusi telefonoa: ez dirudi zuzena.",
        privacy: "Bidaltzeko, onartu pribatutasun-politika.",
        send: "Ezin izan dugu mezua bidali. Idatzi iezaguzu {email} helbidera edo deitu iezaguzu.", // REVISAR EUSKERA (nativo)
        summary: "Berrikusi markatutako eremuak.",
      },
      success: "Eskerrik asko. Zure mezua jaso dugu eta 24 lanordu baino lehen erantzungo dizugu.", // REVISAR EUSKERA (nativo)
    },
    direct: "Nahiago baduzu, deitu edo idatzi iezaguzu",
    phones: "Telefonoak",
    email: "Helbide elektronikoa",
  },
  // REVISAR EUSKERA (nativo)
  footer: {
    tagline: "Lan-araudia, zure enpresaren benetako egoerari aplikatuta.",
    legalNotice: "Lege-oharra",
    privacy: "Pribatutasun-politika",
    cookies: "Cookie-politika",
    rights: "© 2026 Iparra Laboral",
    languages: "Hizkuntzak",
    demoNote: "Bideoek datu fikziozkoak dituen demo bat erakusten dute.",
    back: "Itzuli hasierara",
  },
  // Los textos legales se muestran en castellano hasta tener la traducción revisada.
  legal: {
    ...es.legal,
    // REVISAR EUSKERA (nativo)
    updated: "Azken eguneratzea: 2026ko abendua",
    // REVISAR EUSKERA (nativo)
    languageNote: "Lege-testu hau gaztelaniaz dago oraingoz. Euskarazko bertsioa prestatzen ari gara.",
    notice: { ...es.legal.notice, title: "Lege-oharra" },
    privacy: { ...es.legal.privacy, title: "Pribatutasun-politika" },
    cookies: { ...es.legal.cookies, title: "Cookie-politika" },
  },
};
