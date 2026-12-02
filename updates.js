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
    id: '2026-11-30-se-pm-elected',
    date: '2026-11-30',
    country: 'SE',
    kind: 'government',
    status: 'applied',
    title: {
      sv: 'Kristersson vald till statsminister för en minoritetsregering',
      en: 'Kristersson elected to lead a minority government',
    },
    body: {
      sv: [
        'Riksdagen godkände Ulf Kristersson (M) som statsminister: 127 ja, 158 nej och 63 som avstod. För att fälla förslaget krävdes minst 175 nej. I Centern röstade 16 ja, 7 nej och 2 avstod.',
        'Regeringen består av M, C, KD och L, som tillsammans har 136 av 349 mandat. SD släppte fram den genom att lägga ner sina röster.',
        'Regeringsförklaringen och regeringsskiftet är den 4 december. Diagrammet visar redan den nya regeringen, utan något stödparti.',
      ],
      en: [
        'The Riksdag approved Ulf Kristersson (M) as prime minister: 127 yes, 158 no and 63 abstentions. At least 175 no votes were needed to stop him. In the Centre Party, 16 voted yes, 7 no and 2 abstained.',
        'The government is made up of M, C, KD and L, which together hold 136 of 349 seats. SD let it through by abstaining.',
        'The statement of government policy and the formal change of government are on 4 December. The chart already shows the new government, with no supporting party.',
      ],
    },
    sources: [
      { label: 'SVT Nyheter', url: 'https://www.svt.se/nyheter/inrikes/ulf-kristersson-vald-till-statsminister-det-har-hander-nu' },
      { label: 'Altinget', url: 'https://www.altinget.se/artikel/riksdagen-rostar-om-ulf-kristersson' },
      { label: 'Yle', url: 'https://yle.fi/a/7-10109581' },
    ],
  },
  {
    id: '2026-11-29-es-election',
    date: '2026-11-29',
    country: 'ES',
    kind: 'election',
    status: 'applied',
    title: {
      sv: 'PP och Vox får egen majoritet',
      en: 'PP and Vox win a majority',
    },
    body: {
      sv: [
        'I nyvalet till kongressen fick PP och Vox tillsammans 184 av 350 mandat, 186 med UPN-PP i Navarra. 176 krävs för majoritet. PP tappade fem mandat, Vox ökade från 33 till 52 och PSOE gick från 121 till 116. Podemos fick inga mandat under eget namn. Valdeltagandet var omkring 79,5 %.',
        'Pedro Sánchez har erkänt sig besegrad och avgått som PSOE:s generalsekreterare, men leder en övergångsregering tills en ny regering tillträder. Parlamentet samlas den 23 december, därefter följer omröstningen om ny regeringschef. Det är ännu inte klart om Vox går in i en regering med PP eller stödjer Alberto Núñez Feijóo utifrån.',
        'Mandaten nedan är preliminära. Diagrammet visar det nya valresultatet och PSOE–Sumar (inom Frente Amplio) som övergångsregering. UPN-PP:s två mandat finns inte på diagrammet.',
      ],
      en: [
        'In the snap election to Congress, PP and Vox won 184 of 350 seats between them, 186 with UPN-PP in Navarre. A majority needs 176. PP lost five seats, Vox rose from 33 to 52 and PSOE fell from 121 to 116. Podemos won no seats under its own name. Turnout was about 79.5%.',
        'Pedro Sánchez has conceded and resigned as PSOE secretary general, but leads a caretaker government until a new one takes office. Parliament convenes on 23 December, and the investiture vote follows. It is still open whether Vox joins a PP government or backs Alberto Núñez Feijóo from outside.',
        'The seat figures below are provisional. The chart shows the new election result, with PSOE and Sumar (within Frente Amplio) as the caretaker government. UPN-PP’s two seats are not on the chart.',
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
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/2026_Spanish_general_election' },
      { label: 'Spain in English (1 Dec)', url: 'https://www.spainenglish.com/2026/12/01/feijoo-pledges-stable-government-as-vox-signals-priorities-ahead-of-talks/' },
    ],
  },
];
