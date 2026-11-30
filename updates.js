// Political Updates: a dated log of political events, newest first (the first entry's id drives the "new" marker).
//
// For each entry:
//   id       unique, 'YYYY-MM-DD-cc-what'
//   date     'YYYY-MM-DD' of the event
//   country  code as in countries.js
//   kind     'election' | 'government' | 'party' (splits, mergers, renames)
//   status   'pending' while countries.js / governments.js do not show the change yet, 'applied' once they do
//   title    { sv, en }
//   body     { sv: [paragraph, ...], en: [...] }
//   seats    optional [[party, seats], ...] as reported; may include parties that are not on the chart
//   sources  [{ label, url }]

export const UPDATE_KINDS = ['election', 'government', 'party'];
export const UPDATE_STATUSES = ['pending', 'applied'];

export const UPDATES = [
  {
    id: '2026-11-30-se-pm-vote',
    date: '2026-11-30',
    country: 'SE',
    kind: 'government',
    status: 'pending',
    title: {
      sv: 'Riksdagen röstar om Kristersson som statsminister',
      en: 'Riksdag votes on Kristersson as prime minister',
    },
    body: {
      sv: [
        'Den 30 november kl. 13.00 prövar riksdagen Ulf Kristersson (M) som statsminister för en regering med M, C, KD och L, som tillsammans har 136 av 349 mandat.',
        'SD har sagt att partiet är berett att lägga ner sina röster. Centerns förtroenderåd ställde sig bakom förslaget med 36 mot 23, men flera C-ledamöter har aviserat att de röstar nej. Kristersson godkänns om inte minst 175 ledamöter röstar nej.',
        'Det är den tredje statsministeromröstningen sedan valet i september. Både Magdalena Andersson (15 oktober) och Elisabeth Thand Ringqvist (3 november) röstades ned.',
        'Diagrammet visar den sittande övergångsregeringen (M, KD och L med stöd av SD) tills en ny regering har tillträtt.',
      ],
      en: [
        'At 13:00 on 30 November the Riksdag votes on Ulf Kristersson (M) as prime minister of an M, C, KD and L government. The four parties hold 136 of 349 seats.',
        'SD has said it is prepared to abstain. The Centre Party’s council backed the plan by 36 to 23, but several Centre MPs have said they will vote no. Kristersson is approved unless at least 175 members vote no.',
        'It is the third prime-minister vote since the September election. Magdalena Andersson (15 October) and Elisabeth Thand Ringqvist (3 November) were both voted down.',
        'The chart keeps the current caretaker government (M, KD and L, supported by SD) until a new government has taken office.',
      ],
    },
    sources: [
      { label: 'Riksdagen', url: 'https://www.riksdagen.se/sv/aktuellt/aktuelltnotiser/2026/nov/24/talmannen-lagger-fram-ulf-kristersson-m-som_cmsb026a253-0745-4baf-835b-ad90ad447402sv/' },
      { label: 'SVT Nyheter', url: 'https://www.svt.se/nyheter/inrikes/riksdagen-rostar-om-ulf-kristersson-sa-sander-svt' },
      { label: 'HurBra', url: 'https://hurbra.se/kristersson-statsministeromrostning-30-november-2026/' },
    ],
  },
  {
    id: '2026-11-29-es-election',
    date: '2026-11-29',
    country: 'ES',
    kind: 'election',
    status: 'pending',
    title: {
      sv: 'PP och Vox får egen majoritet',
      en: 'PP and Vox win a majority',
    },
    body: {
      sv: [
        'I nyvalet till kongressen fick PP och Vox tillsammans 184 av 350 mandat, 186 med UPN-PP i Navarra. 176 krävs för majoritet. PP tappade fem mandat, Vox ökade från 33 till 52 och PSOE gick från 121 till 116. Podemos fick inga mandat under eget namn. Valdeltagandet var omkring 79,5 %.',
        'Premiärminister Pedro Sánchez har erkänt sig besegrad. Parlamentet samlas den 23 december, därefter följer omröstningen om ny regeringschef. Det är ännu inte klart om Vox går in i en regering med PP eller stödjer Alberto Núñez Feijóo utifrån.',
        'Mandaten nedan är preliminära (99,99 % räknat; utlandsrösterna saknas). Diagrammet visar fortfarande valresultatet 2023 och regeringen PSOE–Sumar.',
      ],
      en: [
        'In the snap election to Congress, PP and Vox won 184 of 350 seats between them, 186 with UPN-PP in Navarre. A majority needs 176. PP lost five seats, Vox rose from 33 to 52 and PSOE fell from 121 to 116. Podemos won no seats under its own name. Turnout was about 79.5%.',
        'Prime Minister Pedro Sánchez has conceded. Parliament convenes on 23 December, and the investiture vote follows. It is still open whether Vox joins a PP government or backs Alberto Núñez Feijóo from outside.',
        'The seat figures below are provisional (99.99% counted; votes from abroad not yet included). The chart still shows the 2023 result and the PSOE–Sumar government.',
      ],
    },
    seats: [
      ['PP', 132], ['PSOE', 116], ['Vox', 52], ['ERC', 11], ['Frente Amplio', 10], ['EH Bildu', 7], ['Junts', 5],
      ['Adelante Andalucía', 4], ['PNV', 3], ['Compromís', 3], ['BNG', 3], ['CC', 2], ['UPN-PP', 2],
    ],
    sources: [
      { label: 'Catalan News', url: 'https://www.catalannews.com/politics/item/spanish-election-results-november-29-2026' },
      { label: 'Spain in English', url: 'https://www.spainenglish.com/2026/11/30/pp-wins-spains-general-election-as-vox-surge-gives-right-an-absolute-majority/' },
      { label: 'Euronews', url: 'https://www.euronews.com/2026/11/29/spains-popular-party-wins-election-secures-majority-with-far-right-vox' },
    ],
  },
];
