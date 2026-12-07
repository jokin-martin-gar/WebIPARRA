import type { Messages } from "./es";

/**
 * ENGLISH TEXTS. Same structure as es.ts.
 * PRICING RULE: no Iparra price figures here.
 */
export const en: Messages = {
  meta: {
    title: "Iparra Laboral · Your company's employment compass",
    description:
      "Iparra matches employment law with your company's real situation and tells you what to do before the problem arrives. And we automate your office's repetitive tasks.",
    ogAlt: "Iparra Laboral · Your company's employment compass",
  },
  nav: {
    how: "How it works",
    modules: "Modules",
    automations: "Automations",
    pricing: "How we work",
    grants: "Grants",
    about: "About us",
    contact: "Contact",
    cta: "Let's talk for 15 minutes",
    menu: "Open menu",
    close: "Close menu",
    skip: "Skip to content",
    language: "Language",
    home: "Iparra Laboral, go to home page",
    main: "Main navigation",
  },
  hero: {
    title: "Your company's employment compass",
    subtitle:
      "Iparra matches employment law with your company's real situation and tells you what to do before the problem arrives. And we automate your office's repetitive tasks.",
    ctaPrimary: "Book a meeting",
    ctaSecondary: "See how it works",
    priceLink: "How much does it cost?",
    guarantees: ["In Spanish, Basque and English", "Data protection by design", "Fixed price, no hourly billing"],
    sources: ["Workers' Statute", "Collective agreement", "Social Security", "Health and safety", "Case law"],
    videoLabel:
      "Silent video: a person walks through the Iparra demo with a fictitious company. It shows the dashboard with traffic lights, the assistant handling a conflict, an employee record, regulations, the simulator and reports.",
  },
  video: {
    badge: "Private demo · Request access",
    play: "Play video",
    fictitious: "Fictitious data",
  },
  problem: {
    eyebrow: "The problem",
    title: "Three things every management team knows well",
    items: [
      {
        title: "Regulations change and nobody tells you.",
        text: "A new collective agreement, a change in contributions, a court ruling. You find out late, when it's time to fix things.",
      },
      {
        title: "A badly handled conflict costs money.",
        text: "A missed deadline or a poorly drafted letter turns an internal issue into a lawsuit.",
      },
      {
        title: "Workforce decisions are made by guesswork.",
        text: "Adding a shift or passing 100 employees changes your obligations. Better to know before you decide.",
      },
    ],
  },
  how: {
    eyebrow: "How it works",
    title: "The law, applied to your company",
    intro: "Iparra doesn't give you the law. It gives you the law applied to your company, in three steps.",
    steps: [
      {
        title: "Situation questionnaire",
        text: "About 15 minutes. Workforce, shifts, collective agreement, health and safety and open conflicts: what Iparra needs to know about you.",
      },
      {
        title: "Monthly review",
        text: "Every month we review with you what has changed: hires, leavers, contracts ending and new rules.",
      },
      {
        title: "Answers for your company, not generic ones",
        text: "Every alert cites the rule and the company data it is based on. You know what to do and why.",
      },
    ],
  },
  modules: {
    eyebrow: "Modules",
    title: "The app, piece by piece",
    intro: "Each module handles one part of employment management. They are combined according to the plan you choose.",
    ask: "Ask us about this piece",
    items: [
      {
        id: "panel",
        title: "Dashboard with traffic lights",
        text: "Your company's employment status at a glance: green, amber or red, with the reason and alerts sorted by severity and deadline.",
        media: "Demo screenshot: home dashboard with the traffic light on amber and the breakdown by area.",
      },
      {
        id: "asistente",
        title: "Incident assistant",
        text: "You describe what happened and get the risk level, the applicable rules and the steps in order. With the document ready to review and sign.",
        media: "Silent clip: the assistant analyses a night-shift conflict and prepares a formal notice.",
      },
      {
        id: "persona",
        title: "Employee record",
        text: "Everything about each employee in one place: contract, shift, sick leave, reduced hours, remote work or works council membership.",
        media: "Silent clip: searching for a person in the workforce and viewing their situation.",
      },
      {
        id: "normativa",
        title: "Regulations and compliance",
        text: "Your compliance percentage by area, what is missing and what to do first. And for each rule, how it affects you.",
        media: "Demo screenshot: overall compliance and compliance by area.",
      },
      {
        id: "simulador",
        title: "Simulator",
        text: "Before expanding, downsizing or changing shifts, see which obligations change and what each option involves.",
        media: "Silent clip: simulation of a workforce expansion and its dashboard.",
      },
      {
        id: "informes",
        title: "Template reports",
        text: "Absenteeism, holidays and absences, workforce and contracts, labour cost and reports for third parties. With your branding, ready for the management committee.",
        media: "Silent clip: opening an absenteeism report.",
      },
    ],
  },
  pieces: {
    eyebrow: "Piece by piece",
    title: "Choose only what you need",
    intro: "You don't have to take everything. You can have just the reports, automate one task or put it all together.",
    diagramLabel: "The two families of Iparra pieces: Iparra app and Automations",
    combosTitle: "Three ways to combine them",
    combos: {
      reports: { quote: "“I only want reports”", text: "Just the app's reports module." },
      mailOrders: { quote: "“I just want to get rid of the email and the work orders”", text: "Two automations, no app." },
      all: { quote: "“I want it all”", text: "The full app, reports included, and the automations." },
    },
    chosen: "Chosen pieces",
    closing: "Start with one piece and add others whenever you like. Without switching software.",
    config: {
      title: "Build your Iparra",
      intro: "Tick the pieces you're interested in and see what fits. Nothing is stored or leaves this page.",
      panelTitle: "Your Iparra",
      empty: "You haven't chosen any pieces yet.",
      plan: "This fits the {plan} plan.",
      autoOnly: "Automations only, no app.",
      autoOne: "1 automation:",
      autoMany: "{n} automations:",
      tierLabel: "level",
      cta: "Ask us for a price for this combination",
      reset: "Clear selection",
      mailSubject: "Price for my combination",
      mailIntro: "Hello. I'd like to know the price of this combination:",
      noPrice: "No prices here: we give you a fixed price after the diagnosis.",
    },
  },
  automations: {
    eyebrow: "Automations",
    title: "Tailored automations",
    intro: "Your office's repetitive tasks, done on their own.",
    items: [
      { title: "Email summarised and prioritised", text: "When the day starts you get a summary of what arrived out of hours, sorted by urgency." },
      { title: "Digital work orders", text: "The work order is filled in on a phone, in the workshop or on site. Nobody types it up again." },
      { title: "Reports that file themselves", text: "Each report goes to the folder of its client or order, with the right name." },
      { title: "Calendars with reminders", text: "Deadlines, inspections and appointments, with a reminder to the right person, on time." },
    ],
    points: [
      "Available with the app or on their own.",
      "They work in Spanish, Basque and English.",
      "Fixed catalogue price. We never charge by the hour.",
    ],
  },
  audience: {
    eyebrow: "Who it's for",
    title: "For any company with people and paperwork",
    intro: "Whatever your sector: if you have a team, rules to comply with and tasks that repeat, Iparra helps.",
    withApp: "With the app",
    withAuto: "With automation",
    cases: [
      {
        id: "taller",
        title: "Workshop or factory",
        app: ["Shop-floor incidents with their risk and the steps to follow", "Occupational health and safety", "Shifts"],
        auto: ["Digital work orders", "Documentation organised by order"],
      },
      {
        id: "clinica",
        title: "Dental clinic or health centre",
        app: ["Reduced working hours", "Overlapping holidays", "Working-time records"],
        auto: ["Appointment reminders", "Alerts for free slots when someone cancels"],
      },
      {
        id: "hosteleria",
        title: "Restaurant or hotel",
        app: ["Seasonal contracts", "Intermittent permanent contracts", "Breaks and rotas"],
        auto: ["Shift rotas that send themselves", "Daily summary of bookings and email"],
      },
      {
        id: "asociacion",
        title: "Association, school or leisure centre",
        app: ["Instructor contracts", "Mandatory certificates for working with children"],
        auto: ["Family registrations and permission forms sorted into folders"],
      },
    ],
    alsoLabel: "Also",
    also: ["Professional firms", "Shops", "Transport", "Construction", "Logistics", "Non-profits"],
  },
  start: {
    eyebrow: "How we start",
    title: "Four steps, no surprises",
    steps: [
      { title: "15-minute call", text: "You tell us about your case and we tell you honestly whether we are a good fit." },
      { title: "Diagnosis", text: "A free 45-minute meeting. We look at your situation and your repetitive tasks." },
      { title: "Set-up", text: "We load your workforce, configure your collective agreement and train your team." },
      { title: "Monthly review", text: "Every month we review the situation with you so everything stays up to date." },
    ],
  },
  pricing: {
    eyebrow: "How we work",
    title: "How we work and what it costs",
    intro: "No hidden fees and no hourly billing. Here is how your price is calculated.",
    compare: {
      title: "It isn't custom development. Nor is it rigid software.",
      cols: [
        {
          title: "It isn't expensive custom development.",
          text: "80% of Iparra is already built and tested. We work from a catalogue of pieces: app modules and automations with a fixed price and a timeline in weeks. We never charge by the hour.",
        },
        {
          title: "It isn't generic software.",
          text: "The remaining 20% is yours: your collective agreement, your processes, your screen with your name. And every month we review your situation so the answers stay right.",
        },
      ],
      quote: "80% is already built. The missing 20% is yours.",
    },
    formula: {
      title: "How your price is calculated",
      intro: "Three pieces that add up. You only pay for the ones you use.",
      pieces: [
        {
          title: "Set-up",
          tag: "One-off payment",
          text: "Includes the situation questionnaire, loading your workforce, configuring your collective agreement, your branded screen and training.",
        },
        {
          title: "Monthly fee",
          tag: "Every month",
          text: "Depends on two things: the plan you choose and the size of your workforce.",
        },
        {
          title: "Automations",
          tag: "Optional",
          text: "Also available without the app. Each one has a fixed catalogue price and a small monthly maintenance fee.",
        },
      ],
    },
    plans: {
      title: "The fee: the plan",
      intro: "Each plan includes everything in the previous one.",
      items: [
        { name: "Esencial", lead: "See and anticipate", features: ["Dashboard with traffic lights and alerts", "Employee record", "Regulations and compliance", "Template reports"] },
        { name: "Avanzado", lead: "Act on every incident", features: ["Everything in Esencial", "Incident assistant", "Case files with legal deadlines", "Documents ready to sign"] },
        { name: "Integral", lead: "Decide with data", features: ["Everything in Avanzado", "Decision simulator", "Workforce analytics", "Multiple workplaces"] },
      ],
      included: "Includes",
    },
    size: {
      title: "The fee: the size",
      text: "The number of people in your workforce. More people means more situations to follow each month.",
    },
    tiers: {
      title: "Automations: three levels",
      items: [
        { name: "Estándar", time: "1-2 weeks", text: "They run on the tools you already use. For example, the email summary or reminders." },
        { name: "Conectada", time: "3-5 weeks", text: "They connect several tools. For example, digital work orders or folders per client." },
        { name: "Integración", time: "6-10 weeks", text: "They integrate with your ERP or your payroll software." },
      ],
      note: "Each automation has a fixed catalogue price and a small monthly maintenance fee.",
      timeLabel: "Up and running in",
    },
    quoteLine: "We give you a fixed price within 48 hours of a 45-minute diagnosis meeting, free and with no obligation.",
    payment: {
      title: "You choose how to pay",
      items: [
        { title: "Upfront payment and fee", text: "The most common option." },
        { title: "No upfront payment", text: "The set-up is spread over the monthly fees." },
        { title: "In phases", text: "Each part is paid when you start using it." },
        { title: "With public grants", text: "Part of the set-up may be subsidised." },
      ],
      grantsLink: "See the grants",
    },
  },
  roi: {
    title: "How much could you save?",
    intro: "Many office tasks can run on their own. Answer three questions and we'll tell you how much time you'd get back.",
    examplesTitle: "Or look at an example",
    examples: {
      services: { title: "Service company with 10 employees", tasks: "Email and reports" },
      workshop: { title: "Industrial workshop with 50 employees", tasks: "Email, work orders and documents" },
    },
    exampleCta: "See this example",
    exampleShown: "Example loaded",
    step: "Step",
    people: { label: "How many people work in your company?", minus: "One person fewer", plus: "One person more", slider: "Number of people" },
    sector: {
      label: "What does your company do?",
      hint: "This ticks the most common tasks for you. You can change them afterwards.",
      items: { industry: "Workshop or industry", office: "Office or services", health: "Clinic or healthcare", hospitality: "Hospitality or retail" },
    },
    tasksLabel: "Which tasks would you like to get off your plate?",
    tasks: {
      mail: "Reading and sorting email every morning",
      staffReports: "Preparing staff reports (holidays, sick leave, contracts)",
      workOrders: "Typing up work orders by hand",
      clientDocs: "Finding and filing client or order documents",
      reminders: "Keeping track of appointments, deadlines and renewals",
    },
    perWeek: "h/week",
    rate: { label: "Cost of one hour of work", note: "Average labour cost per hour in Spain, according to the INE: €26.18.", link: "Source: INE" },
    resultTitle: "With this…",
    result: {
      hours: { pre: "You get back about ", strong: "{n} hours a week", post: "." },
      days: { pre: "That's about ", strong: "{n} working days a year", post: "." },
      money: { pre: "It's worth about ", strong: "{n} a year", post: "." },
    },
    noTasks: "Tick at least one task to see the result.",
    chartLabel: "Hours per week by task",
    howTitle: "How do we calculate it?",
    how: [
      "We add up the hours of the tasks you tick. Some grow with the number of people: for example, staff reports take 0.1 h per person per week.",
      "Working days a year = hours × 46 weeks ÷ 8 hours. Euros a year = hours × cost per hour × 46 weeks.",
    ],
    estimate: "This is an estimate. In the diagnosis meeting we calculate it with your real data.",
    privacy: "Everything is calculated in your browser. No data leaves this page or is stored.",
    cta: "I want the calculation with my data",
  },
  cta: {
    text: "Want to know what it would cost for your company? We'll work it out for you, with no obligation.",
    button: "Get your estimate",
  },
  team: {
    eyebrow: "About us",
    title: "The Iparra Laboral team",
    intro: "Economics, employment management and technology in the team, backed by a local employment advisory firm.",
    teamLabel: "Team",
    people: [
      {
        initials: "MA",
        name: "Maider Artano",
        role: "Iparra Laboral",
        text: "Degree in Economics, with a master's in Auditing and another in Employment Management and Business Administration. Previous experience at KPMG.",
      },
      {
        initials: "JM",
        name: "Joaquin Martin",
        role: "Iparra Laboral",
        text: "Double degree in Business Administration and Computer Engineering, and a master's in Banking and Financial Regulation. Previous experience at PwC.",
      },
    ],
    collaborator: {
      label: "Collaborator · Employment advisory",
      initials: "MJR",
      name: "Maria Jose Rodriguez",
      role: "Partner at the Jakin advisory firm",
      text: "More than 20 years alongside local businesses. She works with Iparra Laboral from the Jakin advisory firm.",
      note: "She collaborates with Iparra Laboral, contributing her experience in employment advisory.",
    },
  },
  trust: {
    eyebrow: "Trust and data",
    title: "Your data, well looked after",
    items: [
      { title: "Data protection by design", text: "Iparra is designed in line with the GDPR: only the data needed for each function is processed." },
      { title: "Signed processing agreement", text: "We sign with each client the data processing agreement required by the GDPR." },
      { title: "Data hosted in the EU", text: "Your company's data is stored on servers located in the European Union." },
      { title: "Real people behind it", text: "Behind every answer there are people who know your collective agreement. If you have a question, call us." },
    ],
  },
  contact: {
    eyebrow: "Contact",
    title: "Let's talk for 15 minutes",
    intro: "Tell us about your case and we'll find a slot for a call. No obligation.",
    form: {
      name: "Name",
      company: "Company",
      size: "Approximate number of employees",
      sizePlaceholder: "Choose an option",
      sizeOptions: ["Fewer than 10", "10-49", "50-249", "250 or more"],
      phone: "Phone",
      email: "Email",
      message: "Message",
      messageHint: "What would you like to solve?",
      optional: "optional",
      contactHint: "Leave us at least a phone number or an email.",
      privacyBefore: "I have read and accept the ",
      privacyLink: "privacy policy",
      privacyAfter: ".",
      firstLayer:
        "Controller: {ownerName} (Iparra Laboral). Purpose: to answer your request. We do not share your data. You can exercise your rights of access, rectification and erasure as explained in the privacy policy.",
      submit: "Send",
      sending: "Sending…",
      errors: {
        name: "Please enter your name.",
        company: "Please enter your company name.",
        contact: "Leave us a phone number or an email.",
        email: "Check the email: it doesn't look valid.",
        phone: "Check the phone number: it doesn't look valid.",
        privacy: "To send it, please accept the privacy policy.",
        send: "We couldn't send your message. Write to us at {email} or call us.",
        summary: "Please check the highlighted fields.",
      },
      success: "Thank you. We have received your message and will reply within 24 working hours.",
    },
    direct: "If you prefer, call us or write to us",
    phones: "Phones",
    email: "Email",
  },
  footer: {
    tagline: "Employment law, applied to your company's real situation.",
    legalNotice: "Legal notice",
    privacy: "Privacy policy",
    cookies: "Cookie policy",
    rights: "© 2026 Iparra Laboral",
    languages: "Languages",
    demoNote: "The videos show a demo with fictitious data.",
    back: "Back to home",
  },
  legal: {
    updated: "Last updated: December 2026",
    languageNote: "",
    notice: {
      title: "Legal notice",
      sections: [
        {
          h: "1. Identification",
          p: [
            "In accordance with article 10 of Spanish Law 34/2002 of 11 July on information society services and electronic commerce (LSSI-CE), these are the details of the owner of this website:",
          ],
          list: [
            "Owner: {ownerName}, trading as Iparra Laboral",
            "Tax ID (NIF): {ownerNif}",
            "Address: {ownerAddress}, Spain",
            "Email: {email}",
            "Phones: {phoneMaider} · {phoneJoaquin}",
          ],
        },
        {
          h: "2. Purpose",
          p: [
            "This website provides information about Iparra Laboral, an employment management platform, and about the automation services we offer to companies. Using it makes you a user and implies acceptance of this legal notice.",
          ],
        },
        {
          h: "3. Terms of use",
          p: [
            "Users undertake to use the site lawfully, without harming its operation or the rights of third parties. The information provided in the contact form must be accurate.",
          ],
        },
        {
          h: "4. Intellectual and industrial property",
          p: [
            "The texts, design, logo, videos and other content on this site belong to its owner or are used with permission. Reproduction, distribution or transformation without express permission is not allowed.",
            "The videos show a demo with fictitious data. Any resemblance to real companies or people is coincidental.",
          ],
        },
        {
          h: "5. Liability",
          p: [
            "The content of this site is for information purposes and does not constitute legal advice. The savings examples and the calculator are illustrative and do not constitute an offer or a commitment to results.",
            "The owner is not liable for damage arising from misuse of the site or from technical interruptions beyond its control.",
          ],
        },
        {
          h: "6. External links",
          p: [
            "The site may contain links to third-party pages, such as Spain's National Statistics Institute (INE). The owner does not control that content and is not responsible for it.",
          ],
        },
        {
          h: "7. Applicable law and jurisdiction",
          p: [
            "This legal notice is governed by Spanish law. Any dispute shall be submitted to the courts of Donostia / San Sebastián, unless the law provides otherwise. If the user is a consumer, the courts of their place of residence shall have jurisdiction.",
          ],
        },
      ],
    },
    privacy: {
      title: "Privacy policy",
      sections: [
        {
          h: "1. Data controller",
          p: ["The controller of the data you provide through this website is:"],
          list: ["Owner: {ownerName}, trading as Iparra Laboral", "Tax ID (NIF): {ownerNif}", "Address: {ownerAddress}, Spain", "Email: {email}"],
        },
        {
          h: "2. What data we process",
          p: [
            "The data you enter in the contact form: name, company, approximate number of employees, phone, email and message. If you write to us or call us directly, the data of that communication.",
            "This site does not use analytics or advertising tools and does not create profiles.",
          ],
        },
        {
          h: "3. What we use it for",
          p: [
            "To answer your request, organise the meeting you ask for and, if you request it, send you information about our services. We do not make automated decisions with your data.",
          ],
        },
        {
          h: "4. Legal basis",
          p: [
            "Your consent, given by ticking the box in the form (article 6.1.a GDPR), and taking steps at your request prior to entering into a contract (article 6.1.b GDPR). You can withdraw your consent at any time, without affecting prior processing.",
          ],
        },
        {
          h: "5. How long we keep it",
          p: [
            "While we deal with your request. If no business relationship follows, we keep it for a maximum of 1 year from our last contact and then delete it. If you become a client, we keep it for the duration of the relationship and, afterwards, for the periods required by law.",
          ],
        },
        {
          h: "6. Recipients",
          p: [
            "We do not share your data with third parties, except where legally required. Providers of technical services (web hosting, form delivery and email) act as data processors, under contract and with safeguards.",
            // [REVISAR LEGAL] Envío del formulario con Resend
            "The data you send through the contact form reaches us by email via Resend, an email delivery provider acting as a data processor. Resend is based in the United States, so sending it may involve an international data transfer, covered by the safeguards provided for in the GDPR.",
            "Some of these providers may be located outside the European Economic Area; for example, email is provided by Google. In those cases, the transfer is covered by the EU-US Data Privacy Framework or by the standard contractual clauses approved by the European Commission.",
          ],
        },
        {
          h: "7. Your rights",
          p: [
            "You can exercise your rights of access, rectification, erasure, objection, restriction of processing and portability by writing to {email}, stating which right you are exercising and proving your identity.",
            "If you believe we have not handled your rights properly, you can lodge a complaint with the Spanish Data Protection Agency (www.aepd.es).",
          ],
        },
        {
          h: "8. Client data in the app",
          p: [
            "The employment data that a client company manages in Iparra is not processed on this website. It is governed by the data processing agreement we sign with each client.",
          ],
        },
      ],
    },
    cookies: {
      title: "Cookie policy",
      sections: [
        {
          h: "1. What cookies are",
          p: ["Small files that a website stores in your browser to remember information about your visit."],
        },
        {
          h: "2. Cookies used on this site",
          p: [
            "This site does not use analytics, advertising or third-party cookies. Fonts and videos are served from the site itself, without external services.",
            "That is why we do not show you a cookie banner: we do not install any cookie that requires your consent. If a technical cookie essential for the site to work were ever needed, we would list it here.",
            "The hosting provider may use technical or security cookies that are essential to serve the site. These cookies do not require your consent (article 22.2 LSSI-CE).",
          ],
        },
        {
          h: "3. How to manage them",
          p: [
            "You can view and delete cookies in your browser settings. If an analytics tool were ever added, it would only be activated after you accepted it in a notice.",
          ],
        },
        {
          h: "4. Owner",
          p: ["This website is owned by {ownerName}, trading as Iparra Laboral, Tax ID (NIF) {ownerNif}, based in {ownerAddress}, Spain. You can write to us at {email}."],
        },
        {
          h: "5. Changes",
          p: ["If the use of cookies changes, we will update this policy and the revision date."],
        },
      ],
    },
  },
};
