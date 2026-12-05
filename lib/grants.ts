/**
 * AYUDAS PARA FINANCIAR EL PROYECTO: todos los datos de la sección «Ayudas» están aquí.
 *
 * Para actualizar una convocatoria (texto, importe o enlace) o la fecha de revisión, edita
 * solo este archivo: el componente (components/Grants.tsx) no lleva textos.
 *
 * - programs: enlaces oficiales (iguales en los tres idiomas), en el orden en que se muestran.
 * - content.<idioma>: todos los textos. Cada programa tiene sus textos en content.<idioma>.programs.<id>.
 * - Al revisar las convocatorias, cambia también `reviewed` en los tres idiomas.
 *
 * Los importes de las ayudas pueden llevar «€»: son de las convocatorias, no tarifas de Iparra.
 */
import type { Lang } from "./i18n";

export type GrantId = "industriaDigitala" | "ia" | "gipuzkoaDigitala" | "inplantalariak" | "fundae";

export const grantPrograms: { id: GrantId; url: string }[] = [
  { id: "industriaDigitala", url: "https://www.spri.eus/es/ayudas/industria-digitala/" },
  { id: "ia", url: "https://www.euskadi.eus/web01-bopv/es/bopv2/datos/2026/03/2601265a.shtml" },
  { id: "gipuzkoaDigitala", url: "https://egoitza.gipuzkoa.eus/es/subvenciones" },
  { id: "inplantalariak", url: "https://www.spri.eus/es/ayudas/inplantalariak/" },
  { id: "fundae", url: "https://fundae.es/atencionusuario/faq" },
];

type Program = { org: string; name: string; who: string; covers: string; amount: string };
type Step = { title: string; text: string };

export type GrantsContent = {
  eyebrow: string;
  title: string;
  intro: string;
  reviewed: string;
  annualTag: string;
  labels: { who: string; covers: string; amount: string; source: string; newTab: string };
  programs: Record<GrantId, Program>;
  nextCalls: { before: string; link: string; after: string; subject: string };
  steps: { title: string; items: Step[] };
  requirements: { title: string; items: string[] };
  roles: { us: { title: string; items: string[] }; you: { title: string; items: string[] } };
  disclaimer: string;
  cta: { text: string; subject: string; button: string };
};

export const grantsContent: Record<Lang, GrantsContent> = {
  es: {
    eyebrow: "Ayudas",
    title: "Parte de tu proyecto puede estar subvencionado",
    intro:
      "El Gobierno Vasco (a través de SPRI) y la Diputación Foral de Gipuzkoa convocan cada año ayudas para digitalizar empresas. Te ayudamos a ver cuál encaja y a preparar la solicitud.",
    reviewed: "Información revisada en diciembre de 2026",
    annualTag: "Convocatoria anual",
    labels: { who: "Para quién", covers: "Qué cubre", amount: "Importe orientativo", source: "Fuente oficial", newTab: "(se abre en una pestaña nueva)" },
    programs: {
      industriaDigitala: {
        org: "SPRI · Gobierno Vasco",
        name: "Industria Digitala",
        who: "Pymes industriales y de servicios conexos de Euskadi.",
        covers: "La implantación de tecnologías digitales, incluidas las aplicaciones de gestión en formato SaaS, como Iparra.",
        amount: "Subvención de hasta 23.000 €, hasta el 50 % para micro y pequeñas empresas.",
      },
      ia: {
        org: "SPRI · Gobierno Vasco",
        name: "Inteligencia Artificial",
        who: "Empresas que implantan soluciones basadas en inteligencia artificial.",
        covers: "La implantación de la solución. Si se contrata como servicio en la nube, ese coste puede subvencionarse hasta 12 meses.",
        amount: "Según la convocatoria.",
      },
      gipuzkoaDigitala: {
        org: "Diputación Foral de Gipuzkoa",
        name: "Gipuzkoa Digitala",
        who: "Empresas con actividad en Gipuzkoa.",
        covers:
          "Su línea Datekin apoya la contratación de expertos externos para convertir los datos de la empresa en información útil para decidir: justo lo que hace el panel de Iparra. Hay más líneas, por ejemplo de ciberseguridad para pymes industriales.",
        amount: "Según la línea y la convocatoria.",
      },
      inplantalariak: {
        org: "SPRI · Gobierno Vasco",
        name: "Inplantalariak",
        who: "Microempresas y personas autónomas de Euskadi.",
        covers: "Asesoramiento e implantación tecnológica.",
        amount: "Servicio gratuito.",
      },
      fundae: {
        org: "FUNDAE",
        name: "Formación bonificada",
        who: "Cualquier empresa.",
        covers: "La formación de tu equipo en Iparra puede pagarse con el crédito de formación de la empresa, que se descuenta en los seguros sociales.",
        amount: "Según el crédito de formación de tu empresa.",
      },
    },
    nextCalls: {
      before: "Las convocatorias de 2026 se publicaron entre marzo y abril. Si quieres, ",
      link: "te avisamos cuando abran las de 2027",
      after: ".",
      subject: "Avisadme cuando abran las ayudas de 2027",
    },
    steps: {
      title: "Cómo se pide, paso a paso",
      items: [
        { title: "Vemos si encajas", text: "En la reunión de diagnóstico revisamos tamaño, ubicación, sector y ayudas que ya hayas recibido." },
        { title: "Preparamos el proyecto contigo", text: "Memoria técnica, calendario y presupuesto desglosado por conceptos (nuestros presupuestos ya vienen así)." },
        {
          title: "Tu empresa presenta la solicitud",
          text: "Por la sede electrónica, con certificado digital, antes de empezar el proyecto. Te acompañamos en todo el proceso, o lo hace tu asesoría.",
        },
        { title: "Resolución y puesta en marcha", text: "Cuando se aprueba, implantamos." },
        { title: "Justificación y cobro", text: "Se presentan las facturas y los justificantes de pago. En algunos programas la ayuda se cobra en dos pagos." },
      ],
    },
    requirements: {
      title: "Requisitos habituales",
      items: [
        "Ser pyme con actividad en Euskadi o Gipuzkoa, según el programa.",
        "Estar al corriente con Hacienda y la Seguridad Social.",
        "No superar el límite de ayudas de minimis.",
        "Pedir la ayuda antes de empezar.",
        "Contratar a un proveedor externo.",
      ],
    },
    roles: {
      us: {
        title: "Lo que hacemos nosotros",
        items: ["Analizar qué ayuda encaja.", "Preparar la memoria y el presupuesto.", "Acompañarte en la solicitud y en la justificación."],
      },
      you: {
        title: "Lo que hace tu empresa",
        items: ["Firmar y presentar la solicitud con su certificado digital.", "Pagar las facturas.", "Guardar los justificantes."],
      },
    },
    disclaimer: "La concesión depende de cada convocatoria y no está garantizada. Mandan siempre las bases oficiales.",
    cta: { text: "¿Tu empresa puede pedir alguna ayuda? Escríbenos y lo miramos sin compromiso.", subject: "Ayudas para mi empresa", button: "Consulta si tu empresa puede pedir ayudas" },
  },

  // REVISAR EUSKERA (nativo): todo el bloque
  eu: {
    eyebrow: "Laguntzak",
    title: "Zure proiektuaren zati bat diruz lagundua izan daiteke",
    intro:
      "Eusko Jaurlaritzak (SPRIren bidez) eta Gipuzkoako Foru Aldundiak urtero laguntzak deitzen dituzte enpresak digitalizatzeko. Zein egokitzen den ikusten eta eskaera prestatzen laguntzen dizugu.",
    reviewed: "Informazioa 2026ko abenduan berrikusia",
    annualTag: "Urteko deialdia",
    labels: { who: "Norentzat", covers: "Zer estaltzen du", amount: "Zenbateko orientagarria", source: "Iturri ofiziala", newTab: "(fitxa berri batean irekitzen da)" },
    programs: {
      industriaDigitala: {
        org: "SPRI · Eusko Jaurlaritza",
        name: "Industria Digitala",
        who: "Euskadiko industria-ETEak eta lotutako zerbitzuetakoak.",
        covers: "Teknologia digitalak ezartzea, SaaS formatuko kudeaketa-aplikazioak barne, Iparra bezala.",
        amount: "23.000 €-rainoko dirulaguntza, % 50era arte mikroenpresa eta enpresa txikientzat.",
      },
      ia: {
        org: "SPRI · Eusko Jaurlaritza",
        name: "Adimen Artifiziala",
        who: "Adimen artifizialean oinarritutako soluzioak ezartzen dituzten enpresak.",
        covers: "Soluzioa ezartzea. Hodeiko zerbitzu gisa kontratatzen bada, kostu hori 12 hilabetera arte diruz lagundu daiteke.",
        amount: "Deialdiaren arabera.",
      },
      gipuzkoaDigitala: {
        org: "Gipuzkoako Foru Aldundia",
        name: "Gipuzkoa Digitala",
        who: "Gipuzkoan jarduera duten enpresak.",
        covers:
          "Datekin ildoak kanpoko adituak kontratatzea babesten du, enpresaren datuak erabakitzeko informazio erabilgarri bihurtzeko: hori bera egiten du Iparraren panelak. Ildo gehiago daude, adibidez industria-ETEentzako zibersegurtasuna.",
        amount: "Ildoaren eta deialdiaren arabera.",
      },
      inplantalariak: {
        org: "SPRI · Eusko Jaurlaritza",
        name: "Inplantalariak",
        who: "Euskadiko mikroenpresak eta autonomoak.",
        covers: "Aholkularitza eta ezarpen teknologikoa.",
        amount: "Doako zerbitzua.",
      },
      fundae: {
        org: "FUNDAE",
        name: "Prestakuntza hobaria",
        who: "Edozein enpresa.",
        covers: "Zure taldearen Iparrako prestakuntza enpresaren prestakuntza-kredituarekin ordain daiteke, gizarte-aseguruetan deskontatzen dena.",
        amount: "Zure enpresaren prestakuntza-kredituaren arabera.",
      },
    },
    nextCalls: {
      before: "2026ko deialdiak martxoaren eta apirilaren artean argitaratu ziren. Nahi baduzu, ",
      link: "2027koak irekitzen direnean abisatuko dizugu",
      after: ".",
      subject: "Abisatu 2027ko laguntzak irekitzen direnean",
    },
    steps: {
      title: "Nola eskatzen den, urratsez urrats",
      items: [
        { title: "Egokitzen zaren ikusten dugu", text: "Diagnostiko-bileran tamaina, kokapena, sektorea eta lehendik jasotako laguntzak berrikusten ditugu." },
        { title: "Proiektua zurekin prestatzen dugu", text: "Memoria teknikoa, egutegia eta kontzeptuka banatutako aurrekontua (gure aurrekontuak horrela datoz)." },
        {
          title: "Zure enpresak aurkezten du eskaera",
          text: "Egoitza elektronikoan, ziurtagiri digitalarekin, proiektua hasi aurretik. Prozesu osoan laguntzen dizugu, edo zure aholkularitzak egiten du.",
        },
        { title: "Ebazpena eta martxan jartzea", text: "Onartzen denean, ezartzen dugu." },
        { title: "Justifikazioa eta kobrantza", text: "Fakturak eta ordainagiriak aurkezten dira. Programa batzuetan laguntza bi ordainketatan kobratzen da." },
      ],
    },
    requirements: {
      title: "Ohiko baldintzak",
      items: [
        "Euskadin edo Gipuzkoan jarduera duen ETEa izatea, programaren arabera.",
        "Ogasunarekin eta Gizarte Segurantzarekin egunean egotea.",
        "De minimis laguntzen muga ez gainditzea.",
        "Laguntza hasi aurretik eskatzea.",
        "Kanpoko hornitzaile bat kontratatzea.",
      ],
    },
    roles: {
      us: {
        title: "Guk egiten duguna",
        items: ["Zein laguntza egokitzen den aztertu.", "Memoria eta aurrekontua prestatu.", "Eskaeran eta justifikazioan lagundu."],
      },
      you: {
        title: "Zure enpresak egiten duena",
        items: ["Eskaera sinatu eta aurkeztu bere ziurtagiri digitalarekin.", "Fakturak ordaindu.", "Ordainagiriak gorde."],
      },
    },
    disclaimer: "Emakida deialdi bakoitzaren araberakoa da eta ez dago bermatuta. Oinarri ofizialak dira beti nagusi.",
    cta: { text: "Zure enpresak laguntzaren bat eska dezake? Idatzi iezaguzu eta konpromisorik gabe aztertuko dugu.", subject: "Laguntzak nire enpresarentzat", button: "Kontsultatu zure enpresak laguntzak eska ditzakeen" /* REVISAR EUSKERA (nativo) */ },
  },

  en: {
    eyebrow: "Grants",
    title: "Part of your project may be subsidised",
    intro:
      "The Basque Government (through SPRI) and the Provincial Council of Gipuzkoa open grants every year to help companies go digital. We help you find the one that fits and prepare the application.",
    reviewed: "Information reviewed in December 2026",
    annualTag: "Annual call",
    labels: { who: "Who it's for", covers: "What it covers", amount: "Indicative amount", source: "Official source", newTab: "(opens in a new tab)" },
    programs: {
      industriaDigitala: {
        org: "SPRI · Basque Government",
        name: "Industria Digitala",
        who: "Industrial SMEs and related service companies in the Basque Country.",
        covers: "Implementing digital technologies, including SaaS management applications such as Iparra.",
        amount: "A grant of up to €23,000, covering up to 50% for micro and small companies.",
      },
      ia: {
        org: "SPRI · Basque Government",
        name: "Artificial Intelligence",
        who: "Companies implementing AI-based solutions.",
        covers: "Implementing the solution. If it is contracted as a cloud service, that cost can be subsidised for up to 12 months.",
        amount: "Depends on the call.",
      },
      gipuzkoaDigitala: {
        org: "Provincial Council of Gipuzkoa",
        name: "Gipuzkoa Digitala",
        who: "Companies operating in Gipuzkoa.",
        covers:
          "Its Datekin line supports hiring outside experts to turn company data into useful information for decisions, which is exactly what the Iparra dashboard does. There are other lines too, such as cybersecurity for industrial SMEs.",
        amount: "Depends on the line and the call.",
      },
      inplantalariak: {
        org: "SPRI · Basque Government",
        name: "Inplantalariak",
        who: "Micro-companies and self-employed people in the Basque Country.",
        covers: "Technology advice and implementation.",
        amount: "Free service.",
      },
      fundae: {
        org: "FUNDAE",
        name: "Subsidised training",
        who: "Any company.",
        covers: "Training your team on Iparra can be paid with the company's training credit, which is deducted from social security contributions.",
        amount: "Depends on your company's training credit.",
      },
    },
    nextCalls: {
      before: "The 2026 calls were published between March and April. If you like, ",
      link: "we'll let you know when the 2027 calls open",
      after: ".",
      subject: "Let me know when the 2027 grants open",
    },
    steps: {
      title: "How to apply, step by step",
      items: [
        { title: "We check whether you qualify", text: "In the diagnosis meeting we review size, location, sector and any grants you have already received." },
        { title: "We prepare the project with you", text: "Technical report, timeline and a budget broken down by item (our quotes already come that way)." },
        {
          title: "Your company submits the application",
          text: "Online, with a digital certificate, before the project starts. We support you throughout, or your adviser does it.",
        },
        { title: "Decision and set-up", text: "Once it is approved, we implement." },
        { title: "Proof of spending and payment", text: "Invoices and proof of payment are submitted. In some programmes the grant is paid in two instalments." },
      ],
    },
    requirements: {
      title: "Usual requirements",
      items: [
        "Being an SME operating in the Basque Country or Gipuzkoa, depending on the programme.",
        "Being up to date with tax and Social Security payments.",
        "Not exceeding the de minimis aid limit.",
        "Applying before you start.",
        "Hiring an external provider.",
      ],
    },
    roles: {
      us: {
        title: "What we do",
        items: ["Work out which grant fits.", "Prepare the report and the budget.", "Support you with the application and the proof of spending."],
      },
      you: {
        title: "What your company does",
        items: ["Sign and submit the application with its digital certificate.", "Pay the invoices.", "Keep the proof of payment."],
      },
    },
    disclaimer: "Awards depend on each call and are not guaranteed. The official rules always prevail.",
    cta: { text: "Could your company apply for a grant? Write to us and we'll look into it, with no obligation.", subject: "Grants for my company", button: "Check whether your company can apply for grants" },
  },
};
