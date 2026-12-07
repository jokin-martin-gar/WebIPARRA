/**
 * TEXTOS EN CASTELLANO (idioma por defecto).
 * eu.ts y en.ts tienen exactamente la misma estructura: TypeScript no deja compilar si falta una clave.
 *
 * Marcadores que se rellenan desde lib/site.ts: {email} {phoneMaider} {phoneJoaquin}
 * REGLA DE PRECIOS: aquí no puede aparecer ninguna cifra de la tarifa de Iparra.
 */
export const es = {
  meta: {
    title: "Iparra Laboral · El norte laboral de tu empresa",
    description:
      "Iparra cruza la normativa laboral con la situación real de tu empresa y te dice qué hacer antes de que llegue el problema. Y automatizamos las tareas repetitivas de tu oficina.",
    ogAlt: "Iparra Laboral · El norte laboral de tu empresa",
  },
  nav: {
    how: "Cómo funciona",
    modules: "Módulos",
    automations: "Automatizaciones",
    pricing: "Cómo trabajamos",
    grants: "Ayudas",
    about: "Quiénes somos",
    contact: "Contacto",
    cta: "Hablemos 15 minutos",
    menu: "Abrir menú",
    close: "Cerrar menú",
    skip: "Saltar al contenido",
    language: "Idioma",
    home: "Iparra Laboral, ir al inicio",
    main: "Navegación principal",
  },
  hero: {
    title: "El norte laboral de tu empresa",
    subtitle:
      "Iparra cruza la normativa con la situación real de tu empresa y te dice qué hacer antes de que llegue el problema. Y automatizamos las tareas repetitivas de tu oficina.",
    ctaPrimary: "Solicita una reunión",
    ctaSecondary: "Ver cómo funciona",
    priceLink: "¿Cuánto cuesta?",
    guarantees: ["En castellano, euskera e inglés", "Protección de datos desde el diseño", "Precio cerrado, sin cobro por horas"],
    sources: ["Estatuto de los Trabajadores", "Convenio colectivo", "Seguridad Social", "Prevención de riesgos", "Jurisprudencia"],
    videoLabel:
      "Vídeo sin sonido: una persona recorre la demo de Iparra con una empresa ficticia. Se ven el panel con semáforo, el asistente ante un conflicto, la ficha de una persona, la normativa, el simulador y los informes.",
  },
  video: {
    badge: "Demo privada · Solicita acceso",
    play: "Ver vídeo",
    fictitious: "Datos ficticios",
  },
  problem: {
    eyebrow: "El problema",
    title: "Tres cosas que una gerencia conoce bien",
    items: [
      {
        title: "La normativa cambia y nadie te avisa.",
        text: "Un convenio nuevo, un cambio en cotizaciones, una sentencia. Te enteras tarde, cuando ya toca corregir.",
      },
      {
        title: "Un conflicto mal gestionado cuesta dinero.",
        text: "Un plazo que se pasa o una carta mal redactada convierten un problema interno en una demanda.",
      },
      {
        title: "Las decisiones de plantilla se toman a ojo.",
        text: "Ampliar un turno o pasar de 100 personas cambia tus obligaciones. Mejor saberlo antes de decidir.",
      },
    ],
  },
  how: {
    eyebrow: "Cómo funciona",
    title: "La ley, aplicada a tu empresa",
    intro: "Iparra no te da la ley. Te da la ley aplicada a tu empresa, en tres pasos.",
    steps: [
      {
        title: "Cuestionario de situación",
        text: "Unos 15 minutos. Plantilla, turnos, convenio, prevención y conflictos abiertos: lo que Iparra necesita saber de vosotros.",
      },
      {
        title: "Revisión mensual",
        text: "Cada mes revisamos contigo lo que ha cambiado: altas, bajas, contratos que vencen y normas nuevas.",
      },
      {
        title: "Respuestas para tu empresa, no genéricas",
        text: "Cada alerta cita la norma y el dato de tu empresa en que se basa. Sabes qué hacer y por qué.",
      },
    ],
  },
  modules: {
    eyebrow: "Módulos",
    title: "La app, pieza a pieza",
    intro: "Cada módulo resuelve una parte del trabajo laboral. Se combinan según el plan que elijas.",
    ask: "Pregúntanos por esta pieza",
    items: [
      {
        id: "panel",
        title: "Panel con semáforo",
        text: "El estado laboral de tu empresa de un vistazo: verde, ámbar o rojo, con el motivo y las alertas ordenadas por gravedad y plazo.",
        media: "Captura de la demo: panel de inicio con el semáforo en ámbar y el desglose por áreas.",
      },
      {
        id: "asistente",
        title: "Asistente de incidencias",
        text: "Cuentas lo que ha pasado y recibes el nivel de riesgo, la normativa aplicable y las actuaciones en orden. Con el documento listo para revisar y firmar.",
        media: "Clip sin sonido: el asistente analiza un conflicto en el turno de noche y prepara una citación.",
      },
      {
        id: "persona",
        title: "Ficha de cada persona",
        text: "Todo lo que le pasa a cada trabajador en un sitio: contrato, turno, bajas, reducción de jornada, teletrabajo o si forma parte del comité.",
        media: "Clip sin sonido: búsqueda de una persona en la plantilla y su situación.",
      },
      {
        id: "normativa",
        title: "Normativa y cumplimiento",
        text: "Tu porcentaje de cumplimiento por áreas, qué falta y qué hacer primero. Y en cada norma, cómo te afecta a ti.",
        media: "Captura de la demo: cumplimiento global y por áreas.",
      },
      {
        id: "simulador",
        title: "Simulador",
        text: "Antes de ampliar, reducir o cambiar turnos, ves qué obligaciones cambian y qué supone cada opción.",
        media: "Clip sin sonido: simulación de una ampliación de plantilla y su cuadro de mando.",
      },
      {
        id: "informes",
        title: "Informes con plantilla",
        text: "Absentismo, vacaciones y ausencias, plantilla y contratos, coste laboral e informes para terceros. Con tu marca, listos para el comité de dirección.",
        media: "Clip sin sonido: apertura de un informe de absentismo.",
      },
    ],
  },
  pieces: {
    eyebrow: "Por piezas",
    title: "Elige solo lo que necesitas",
    intro: "No hace falta contratarlo todo. Puedes quedarte solo con los informes, automatizar una tarea o juntarlo todo.",
    diagramLabel: "Las dos familias de piezas de Iparra: App Iparra y Automatizaciones",
    combosTitle: "Tres formas de combinarlas",
    combos: {
      reports: { quote: "«Solo quiero informes»", text: "Solo el módulo de informes de la app." },
      mailOrders: { quote: "«Solo quiero quitarme el correo y los partes»", text: "Dos automatizaciones, sin app." },
      all: { quote: "«Lo quiero todo»", text: "La app completa, con los informes, y las automatizaciones." },
    },
    chosen: "Piezas elegidas",
    closing: "Empiezas con una pieza y añades otras cuando quieras. Sin cambiar de programa.",
    config: {
      title: "Construye tu Iparra",
      intro: "Marca las piezas que te interesan y mira qué te encaja. Nada se guarda ni sale de esta página.",
      panelTitle: "Tu Iparra",
      empty: "Todavía no has elegido ninguna pieza.",
      plan: "Con esto te encaja el plan {plan}.",
      autoOnly: "Solo automatizaciones, sin app.",
      autoOne: "1 automatización:",
      autoMany: "{n} automatizaciones:",
      tierLabel: "nivel",
      cta: "Pídenos precio de esta combinación",
      reset: "Borrar selección",
      mailSubject: "Precio para mi combinación",
      mailIntro: "Hola. Me gustaría saber el precio de esta combinación:",
      noPrice: "Sin precios aquí: te lo damos cerrado después del diagnóstico.",
    },
  },
  automations: {
    eyebrow: "Automatizaciones",
    title: "Automatizaciones a medida",
    intro: "Las tareas repetitivas de la oficina, hechas solas.",
    items: [
      { title: "Correo resumido y priorizado", text: "Al empezar el día tienes un resumen de lo que llegó fuera de horario, ordenado por urgencia." },
      { title: "Partes de trabajo digitales", text: "El parte se rellena en el móvil, en el taller o en la obra. Nadie lo vuelve a pasar a mano." },
      { title: "Informes que se archivan solos", text: "Cada informe va a la carpeta de su cliente o de su pedido, con el nombre correcto." },
      { title: "Agendas con avisos", text: "Vencimientos, revisiones y citas, con aviso a la persona adecuada y a tiempo." },
    ],
    points: [
      "Se contratan con la app o por separado.",
      "Funcionan en castellano, euskera e inglés.",
      "Precio cerrado de catálogo. Nunca cobramos por horas.",
    ],
  },
  audience: {
    eyebrow: "Para quién",
    title: "Para cualquier empresa con personas y papeles",
    intro: "Da igual el sector: si tienes equipo, normas que cumplir y tareas que se repiten, Iparra te ayuda.",
    withApp: "Con la app",
    withAuto: "Con automatización",
    cases: [
      {
        id: "taller",
        title: "Taller o fábrica",
        app: ["Incidencias en el taller con su riesgo y los pasos a seguir", "Prevención de riesgos laborales", "Turnos"],
        auto: ["Partes de trabajo digitales", "Documentación ordenada por pedido"],
      },
      {
        id: "clinica",
        title: "Clínica dental o centro de salud",
        app: ["Reducciones de jornada", "Vacaciones que se solapan", "Registro de jornada"],
        auto: ["Recordatorios de cita", "Aviso de huecos libres cuando alguien cancela"],
      },
      {
        id: "hosteleria",
        title: "Restaurante u hotel",
        app: ["Contratos de temporada", "Fijos discontinuos", "Descansos y cuadrantes"],
        auto: ["Cuadrantes de turnos que se envían solos", "Resumen diario de reservas y correo"],
      },
      {
        id: "asociacion",
        title: "Asociación, colegio o centro de ocio",
        app: ["Contratos de monitores", "Certificados obligatorios para trabajar con menores"],
        auto: ["Inscripciones y autorizaciones de las familias ordenadas por carpeta"],
      },
    ],
    alsoLabel: "También",
    also: ["Despachos profesionales", "Comercios", "Transporte", "Construcción", "Logística", "Tercer sector"],
  },
  start: {
    eyebrow: "Cómo empezamos",
    title: "Cuatro pasos, sin sorpresas",
    steps: [
      { title: "Llamada de 15 minutos", text: "Nos cuentas tu caso y te decimos con franqueza si encajamos." },
      { title: "Diagnóstico", text: "Una reunión de 45 minutos, gratuita. Vemos tu situación y tus tareas repetitivas." },
      { title: "Puesta en marcha", text: "Cargamos la plantilla, configuramos tu convenio y formamos a tu equipo." },
      { title: "Revisión mensual", text: "Cada mes revisamos contigo la situación para que todo siga al día." },
    ],
  },
  pricing: {
    eyebrow: "Cómo trabajamos",
    title: "Cómo trabajamos y cuánto cuesta",
    intro: "Sin tarifas escondidas y sin cobro por horas. Te explicamos cómo se calcula tu precio.",
    compare: {
      title: "No es un desarrollo a medida. Tampoco un programa rígido.",
      cols: [
        {
          title: "No es un desarrollo a medida carísimo.",
          text: "El 80 % de Iparra ya está hecho y probado. Trabajamos con un catálogo de piezas: módulos de la app y automatizaciones con precio cerrado y plazo en semanas. Nunca cobramos por horas.",
        },
        {
          title: "No es un programa genérico.",
          text: "El 20 % restante es vuestro: vuestro convenio, vuestros procesos, vuestra pantalla con vuestro nombre. Y cada mes revisamos vuestra situación para que las respuestas sigan siendo las correctas.",
        },
      ],
      quote: "El 80 % ya está hecho. El 20 % que falta es vuestro.",
    },
    formula: {
      title: "Así se calcula tu precio",
      intro: "Tres piezas que se suman. Solo pagas las que usas.",
      pieces: [
        {
          title: "Implantación",
          tag: "Pago único",
          text: "Incluye el cuestionario de situación, la carga de la plantilla, la configuración del convenio, tu pantalla con tu marca y la formación.",
        },
        {
          title: "Cuota mensual",
          tag: "Cada mes",
          text: "Depende de dos cosas: el plan que elijas y el tamaño de tu plantilla.",
        },
        {
          title: "Automatizaciones",
          tag: "Opcionales",
          text: "También se contratan sin la app. Cada una con precio cerrado de catálogo y un pequeño mantenimiento mensual.",
        },
      ],
    },
    plans: {
      title: "La cuota: el plan",
      intro: "Cada plan incluye todo lo del anterior.",
      items: [
        { name: "Esencial", lead: "Ver y anticiparse", features: ["Panel con semáforo y alertas", "Ficha de cada persona", "Normativa y cumplimiento", "Informes con plantilla"] },
        { name: "Avanzado", lead: "Actuar ante cada incidencia", features: ["Todo lo de Esencial", "Asistente de incidencias", "Expedientes con plazos legales", "Documentos listos para firmar"] },
        { name: "Integral", lead: "Decidir con datos", features: ["Todo lo de Avanzado", "Simulador de decisiones", "Analítica de plantilla", "Varios centros de trabajo"] },
      ],
      included: "Incluye",
    },
    size: {
      title: "La cuota: el tamaño",
      text: "El número de personas de tu plantilla. Con más personas hay más situaciones que seguir cada mes.",
    },
    tiers: {
      title: "Automatizaciones: tres niveles",
      items: [
        { name: "Estándar", time: "1-2 semanas", text: "Funcionan sobre tus herramientas de siempre. Por ejemplo, el resumen del correo o los recordatorios." },
        { name: "Conectada", time: "3-5 semanas", text: "Conectan varias herramientas entre sí. Por ejemplo, los partes de trabajo digitales o las carpetas por cliente." },
        { name: "Integración", time: "6-10 semanas", text: "Se integran con tu ERP o con tu programa de nóminas." },
      ],
      note: "Cada automatización tiene precio cerrado de catálogo y un pequeño mantenimiento mensual.",
      timeLabel: "En marcha en",
    },
    quoteLine:
      "Te damos el precio cerrado en 48 horas después de una reunión de diagnóstico de 45 minutos, gratuita y sin compromiso.",
    payment: {
      title: "Tú eliges cómo pagar",
      items: [
        { title: "Pago inicial y cuota", text: "La opción más habitual." },
        { title: "Sin pago inicial", text: "La implantación se reparte en cuotas." },
        { title: "Por fases", text: "Cada parte se paga cuando la vas a usar." },
        { title: "Con ayudas públicas", text: "Parte de la implantación puede estar subvencionada." },
      ],
      grantsLink: "Ver las ayudas",
    },
  },
  roi: {
    title: "¿Cuánto te puede ahorrar?",
    intro: "Muchas tareas de oficina se pueden hacer solas. Responde a tres preguntas y te decimos cuánto tiempo recuperarías.",
    examplesTitle: "O mira un ejemplo",
    examples: {
      services: { title: "Empresa de servicios de 10 personas", tasks: "Correo e informes" },
      workshop: { title: "Taller industrial de 50 personas", tasks: "Correo, partes y documentos" },
    },
    exampleCta: "Ver este ejemplo",
    exampleShown: "Ejemplo cargado",
    step: "Paso",
    people: { label: "¿Cuántas personas trabajan en tu empresa?", minus: "Una persona menos", plus: "Una persona más", slider: "Número de personas" },
    sector: {
      label: "¿A qué se dedica tu empresa?",
      hint: "Así te marcamos las tareas más habituales. Luego puedes cambiarlas.",
      items: { industry: "Taller o industria", office: "Oficina o servicios", health: "Clínica o salud", hospitality: "Hostelería o comercio" },
    },
    tasksLabel: "¿Qué tareas te gustaría quitarte de encima?",
    tasks: {
      mail: "Leer y ordenar el correo cada mañana",
      staffReports: "Preparar informes de personal (vacaciones, bajas, contratos)",
      workOrders: "Pasar a mano los partes de trabajo",
      clientDocs: "Buscar y archivar documentos de clientes o pedidos",
      reminders: "Recordar citas, plazos y vencimientos",
    },
    perWeek: "h/semana",
    rate: { label: "Coste de una hora de trabajo", note: "Coste laboral medio por hora en España, según el INE: 26,18 €.", link: "Fuente: INE" },
    resultTitle: "Con esto…",
    result: {
      hours: { pre: "Recuperas unas ", strong: "{n} horas a la semana", post: "." },
      days: { pre: "Son unas ", strong: "{n} jornadas de trabajo al año", post: "." },
      money: { pre: "Equivale a unos ", strong: "{n} al año", post: "." },
    },
    noTasks: "Marca al menos una tarea para ver el resultado.",
    chartLabel: "Horas a la semana por tarea",
    howTitle: "¿Cómo lo calculamos?",
    how: [
      "Sumamos las horas de las tareas que marcas. Algunas crecen con el número de personas: por ejemplo, los informes de personal son 0,1 h por persona a la semana.",
      "Jornadas al año = horas × 46 semanas ÷ 8 horas. Euros al año = horas × coste por hora × 46 semanas.",
    ],
    estimate: "Es una estimación. En la reunión de diagnóstico lo calculamos con tus datos reales.",
    privacy: "Todo se calcula en tu navegador. Ningún dato sale de esta página ni se guarda.",
    cta: "Quiero el cálculo con mis datos",
  },
  cta: {
    text: "¿Quieres saber cuánto sería en tu empresa? Te lo calculamos sin compromiso.",
    /** Botón de la banda de precio (lleva al formulario). */
    button: "Pide tu cálculo",
  },
  team: {
    eyebrow: "Quiénes somos",
    title: "El equipo de Iparra Laboral",
    intro: "Economía, gestión laboral y tecnología en el equipo, con el apoyo de una asesoría laboral de la zona.",
    teamLabel: "Equipo",
    people: [
      {
        initials: "MA",
        name: "Maider Artano",
        role: "Iparra Laboral",
        text: "Graduada en Economía, con un máster en Auditoría y otro en Gestión Laboral y Dirección de Empresas. Experiencia previa en KPMG.",
      },
      {
        initials: "JM",
        name: "Joaquin Martin",
        role: "Iparra Laboral",
        text: "Doble titulación en ADE e Ingeniería Informática y máster en Banca y Regulación Financiera. Experiencia previa en PwC.",
      },
    ],
    collaborator: {
      label: "Colaboradora · Asesoría laboral",
      initials: "MJR",
      name: "Maria Jose Rodriguez",
      role: "Socia de la asesoría Jakin",
      text: "Más de 20 años al lado de empresas de la zona. Colabora con Iparra Laboral desde la asesoría Jakin.",
      note: "Colabora con Iparra Laboral aportando su experiencia en asesoría laboral.",
    },
  },
  trust: {
    eyebrow: "Confianza y datos",
    title: "Tus datos, bien cuidados",
    items: [
      { title: "Protección de datos desde el diseño", text: "Iparra se diseña conforme al RGPD: solo se tratan los datos necesarios para cada función." },
      { title: "Encargo de tratamiento firmado", text: "Firmamos con cada cliente el contrato de encargo de tratamiento que exige el RGPD." },
      { title: "Datos alojados en la UE", text: "Los datos de tu empresa se guardan en servidores situados en la Unión Europea." },
      { title: "Personas reales detrás", text: "Detrás de cada respuesta hay personas que conocen tu convenio. Si tienes una duda, nos llamas." },
    ],
  },
  contact: {
    eyebrow: "Contacto",
    title: "Hablemos 15 minutos",
    intro: "Cuéntanos tu caso y buscamos un hueco para una llamada. Sin compromiso.",
    form: {
      name: "Nombre",
      company: "Empresa",
      size: "Número aproximado de personas",
      sizePlaceholder: "Elige una opción",
      sizeOptions: ["Menos de 10", "10-49", "50-249", "250 o más"],
      phone: "Teléfono",
      email: "Correo electrónico",
      message: "Mensaje",
      messageHint: "Qué te gustaría resolver",
      optional: "opcional",
      contactHint: "Déjanos al menos un teléfono o un correo.",
      privacyBefore: "He leído y acepto la ",
      privacyLink: "política de privacidad",
      privacyAfter: ".",
      firstLayer:
        "Responsable: {ownerName} (Iparra Laboral). Finalidad: responder a tu solicitud. No cedemos tus datos. Puedes ejercer tus derechos de acceso, rectificación y supresión como se explica en la política de privacidad.",
      submit: "Enviar",
      sending: "Enviando…",
      errors: {
        name: "Escribe tu nombre.",
        company: "Escribe el nombre de tu empresa.",
        contact: "Déjanos un teléfono o un correo.",
        email: "Revisa el correo: no parece válido.",
        phone: "Revisa el teléfono: no parece válido.",
        privacy: "Para enviarlo, acepta la política de privacidad.",
        send: "No hemos podido enviar el mensaje. Escríbenos a {email} o llámanos.",
        summary: "Revisa los campos marcados.",
      },
      success: "Gracias. Hemos recibido tu mensaje y te responderemos en menos de 24 horas laborables.",
    },
    direct: "Si lo prefieres, llámanos o escríbenos",
    phones: "Teléfonos",
    email: "Correo",
  },
  footer: {
    tagline: "La normativa laboral, aplicada a la situación real de tu empresa.",
    legalNotice: "Aviso legal",
    privacy: "Política de privacidad",
    cookies: "Política de cookies",
    rights: "© 2026 Iparra Laboral",
    languages: "Idiomas",
    demoNote: "Los vídeos muestran una demo con datos ficticios.",
    back: "Volver al inicio",
  },
  legal: {
    updated: "Última actualización: diciembre de 2026",
    /** Aviso sobre el idioma del texto legal (vacío si no hace falta). */
    languageNote: "",
    notice: {
      title: "Aviso legal",
      sections: [
        {
          h: "1. Datos identificativos",
          p: [
            "En cumplimiento del artículo 10 de la Ley 34/2002, de 11 de julio, de servicios de la sociedad de la información y de comercio electrónico (LSSI-CE), estos son los datos del titular de este sitio web:",
          ],
          list: [
            "Titular: {ownerName}, con el nombre comercial Iparra Laboral",
            "NIF: {ownerNif}",
            "Domicilio: {ownerAddress}",
            "Correo electrónico: {email}",
            "Teléfonos: {phoneMaider} · {phoneJoaquin}",
          ],
        },
        {
          h: "2. Objeto",
          p: [
            "Este sitio web informa sobre Iparra Laboral, una plataforma de gestión laboral, y sobre los servicios de automatización que ofrecemos a empresas. Su uso atribuye la condición de usuario e implica aceptar este aviso legal.",
          ],
        },
        {
          h: "3. Condiciones de uso",
          p: [
            "El usuario se compromete a usar el sitio de forma lícita, sin dañar su funcionamiento ni los derechos de terceros. Los datos que facilite en el formulario de contacto deben ser veraces.",
          ],
        },
        {
          h: "4. Propiedad intelectual e industrial",
          p: [
            "Los textos, el diseño, el logotipo, los vídeos y el resto de contenidos de este sitio pertenecen a su titular o se usan con autorización. No se permite su reproducción, distribución o transformación sin permiso expreso.",
            "Los vídeos muestran una demo con datos ficticios. Cualquier parecido con empresas o personas reales es casual.",
          ],
        },
        {
          h: "5. Responsabilidad",
          p: [
            "Los contenidos de este sitio son informativos y no constituyen asesoramiento jurídico. Los ejemplos de ahorro y la calculadora son orientativos y no suponen una oferta ni un compromiso de resultado.",
            "El titular no se hace responsable de los daños derivados de un uso indebido del sitio ni de interrupciones técnicas ajenas a su control.",
          ],
        },
        {
          h: "6. Enlaces externos",
          p: [
            "El sitio puede contener enlaces a páginas de terceros, como el Instituto Nacional de Estadística. El titular no controla esos contenidos ni responde de ellos.",
          ],
        },
        {
          h: "7. Legislación aplicable y jurisdicción",
          p: [
            "Este aviso legal se rige por la legislación española. Para cualquier controversia, las partes se someten a los juzgados y tribunales de Donostia / San Sebastián, salvo que la ley disponga otro fuero. Si el usuario es consumidor, serán competentes los de su domicilio.",
          ],
        },
      ],
    },
    privacy: {
      title: "Política de privacidad",
      sections: [
        {
          h: "1. Responsable del tratamiento",
          p: ["El responsable del tratamiento de los datos que nos facilitas a través de este sitio web es:"],
          list: [
            "Titular: {ownerName}, con el nombre comercial Iparra Laboral",
            "NIF: {ownerNif}",
            "Domicilio: {ownerAddress}",
            "Correo electrónico: {email}",
          ],
        },
        {
          h: "2. Qué datos tratamos",
          p: [
            "Los que escribes en el formulario de contacto: nombre, empresa, número aproximado de personas, teléfono, correo electrónico y mensaje. Si nos escribes o nos llamas directamente, los datos de esa comunicación.",
            "Este sitio no usa herramientas de analítica ni de publicidad y no crea perfiles.",
          ],
        },
        {
          h: "3. Para qué los usamos",
          p: [
            "Para responder a tu solicitud, organizar la reunión que nos pides y, si lo solicitas, enviarte información sobre nuestros servicios. No tomamos decisiones automatizadas con tus datos.",
          ],
        },
        {
          h: "4. Base jurídica",
          p: [
            "Tu consentimiento, que das al marcar la casilla del formulario (artículo 6.1.a del RGPD), y la aplicación de medidas precontractuales a petición tuya (artículo 6.1.b del RGPD). Puedes retirar tu consentimiento cuando quieras, sin que afecte a lo tratado antes.",
          ],
        },
        {
          h: "5. Cuánto tiempo los conservamos",
          p: [
            "Mientras atendemos tu solicitud. Si después no llegamos a tener relación comercial, los conservamos como máximo 1 año desde nuestro último contacto y luego los suprimimos. Si pasas a ser cliente, los conservamos mientras dure la relación y, después, durante los plazos que exige la ley.",
          ],
        },
        {
          h: "6. Destinatarios",
          p: [
            "No cedemos tus datos a terceros, salvo obligación legal. Los proveedores que nos prestan servicios técnicos (alojamiento web, envío del formulario y correo electrónico) actúan como encargados del tratamiento, con contrato y garantías.",
            // [REVISAR LEGAL] Envío del formulario con Resend
            "Los datos que envías con el formulario de contacto nos llegan por correo electrónico a través de Resend, un proveedor de envío de correo que actúa como encargado del tratamiento. Resend tiene su sede en Estados Unidos, por lo que el envío puede implicar una transferencia internacional de datos, amparada en las garantías que prevé el RGPD.",
            "Algunos de estos proveedores pueden estar fuera del Espacio Económico Europeo; por ejemplo, el correo electrónico lo presta Google. En esos casos, la transferencia se ampara en el Marco de Privacidad de Datos UE-EE. UU. o en las cláusulas contractuales tipo aprobadas por la Comisión Europea.",
          ],
        },
        {
          h: "7. Tus derechos",
          p: [
            "Puedes ejercer tus derechos de acceso, rectificación, supresión, oposición, limitación del tratamiento y portabilidad escribiendo a {email}, indicando qué derecho ejerces y acreditando tu identidad.",
            "Si consideras que no hemos atendido bien tus derechos, puedes reclamar ante la Agencia Española de Protección de Datos (www.aepd.es).",
          ],
        },
        {
          h: "8. Datos de los clientes en la app",
          p: [
            "Los datos laborales que una empresa cliente gestiona en Iparra no se tratan en este sitio web. Se rigen por el contrato de encargo de tratamiento que firmamos con cada cliente.",
          ],
        },
      ],
    },
    cookies: {
      title: "Política de cookies",
      sections: [
        {
          h: "1. Qué son las cookies",
          p: ["Son pequeños archivos que un sitio web guarda en tu navegador para recordar información sobre tu visita."],
        },
        {
          h: "2. Cookies que usa este sitio",
          p: [
            "Este sitio no usa cookies de análisis, de publicidad ni de terceros. Las tipografías y los vídeos se sirven desde el propio sitio, sin servicios externos.",
            "Por eso no te mostramos un aviso de cookies: no instalamos ninguna que requiera tu consentimiento. Si en el futuro hiciera falta alguna cookie técnica, imprescindible para el funcionamiento del sitio, la indicaríamos aquí.",
            "El proveedor de alojamiento puede usar cookies técnicas o de seguridad imprescindibles para servir el sitio. Estas cookies no necesitan tu consentimiento (artículo 22.2 de la LSSI-CE).",
          ],
        },
        {
          h: "3. Cómo gestionarlas",
          p: [
            "Puedes ver y borrar las cookies desde la configuración de tu navegador. Si en el futuro se incorporara alguna herramienta de analítica, solo se activaría después de que la aceptaras en un aviso.",
          ],
        },
        {
          h: "4. Responsable",
          p: ["El responsable de este sitio web es {ownerName}, con el nombre comercial Iparra Laboral, NIF {ownerNif}, con domicilio en {ownerAddress}. Puedes escribirnos a {email}."],
        },
        {
          h: "5. Cambios",
          p: ["Si cambia el uso de cookies, actualizaremos esta política y la fecha de revisión."],
        },
      ],
    },
  },
};

type LegalSection = { h: string; p: string[]; list?: string[] };
export type Messages = Omit<typeof es, "legal"> & {
  legal: {
    updated: string;
    languageNote: string;
    notice: { title: string; sections: LegalSection[] };
    privacy: { title: string; sections: LegalSection[] };
    cookies: { title: string; sections: LegalSection[] };
  };
};
