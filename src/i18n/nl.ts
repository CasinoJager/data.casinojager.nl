/** Dutch copy for the frame of the site and the project pages. Same shape as the English file. */
import type en from './en';

const nl: typeof en = {
  site: {
    tagline: 'Gedateerde gegevens over Nederlandse kansspelvergunningen, vergunninghouders en websites die in de Kansspelwijzer staan, aangevuld met waarnemingen op openbare pagina’s van aanbieders.',
    home: 'CasinoJager Data, startpagina',
    skip: 'Naar de inhoud',
  },

  nav: {
    site: 'Site',
    markets: 'Markten',
    project: 'Project',
    overview: 'Overzicht',
    release: 'Release',
    soon: 'later',
    menu: 'Menu',
    close: 'Menu sluiten',
    language: 'Taal',
    breadcrumb: 'Kruimelpad',
  },

  project: {
    about: 'Over de gegevens',
    releases: 'Releases',
    api: 'API',
    cite: 'Citeren en hergebruik',
    legal: 'Juridisch',
  },

  planned: {
    'land-based-casino': 'Landgebonden casino',
  },

  footer: {
    note: 'Geen reclame op deze site.',
    data: 'Data CC BY 4.0',
    help: '18+ · Gokken kan verslavend zijn',
  },

  feed: {
    title: 'CasinoJager Data: releases',
    description: 'Nieuwe releases van CasinoJager Data: gedateerde gegevens over Nederlandse kansspelvergunningen, vergunninghouders en geregistreerde websites.',
  },

  status: { published: 'Gepubliceerd', planned: 'Gepland' },

  common: {
    table: 'Tabel',
    tables: 'Tabellen',
    contents: 'Inhoud',
    records: 'Records',
    json: 'JSON',
    schema: 'Schema',
    schemas: 'Schema’s',
    release: 'Release',
    copy: 'Kopiëren',
    copied: 'Gekopieerd',
    copyPath: 'Pad kopiëren',
    sameRows: 'Dezelfde rijen:',
    daysFrom: (date) => `Dagen vanaf ${date}`,
    daysLeft: (days, date) => `nog ${days} dagen per ${date}`,
    ended: (date) => `Afgelopen vóór ${date}`,
    count: (shown, total) => `${shown} van ${total}`,
    more: (count) => `+${count}`,
  },

  filter: {
    label: 'Filter',
    clear: 'Filters wissen',
    empty: 'Geen rijen voldoen aan deze filters.',
    pages: 'Pagina’s',
    previous: 'Vorige pagina',
    next: 'Volgende pagina',
  },

  record: {
    fields: 'Velden',
    view: 'Weergave',
    copyJson: 'Kopiëren',
    openJson: 'Open de ruwe JSON',
    schema: 'Schema',
    release: 'release',
  },

  cite: {
    button: 'Citeren',
    source: 'Bron',
    title: 'Deze pagina citeren',
    short: 'Korte bronvermelding',
    text: 'Tekst',
    bibtex: 'BibTeX',
    close: 'Sluiten',
  },

  search: {
    title: 'Zoeken',
    label: 'Zoeken',
    placeholder: 'Zoek sites, houders, vergunningen',
    lead: 'Zoeken dekt elke gepubliceerde markt: sites, vergunninghouders, vergunningen en betaalmethoden.',
    hint: 'Typ minstens twee tekens.',
    loading: 'De zoekindex wordt geladen',
    found: 'records voor',
    none: 'Geen records gevonden voor',
    all: 'Toon alle',
    failedTitle: 'De zoekindex is niet geladen',
    failedText: 'Zoeken heeft het bestand hieronder nodig. De tabellen zelf niet: elke rij staat op de pagina.',
    retry: 'Opnieuw proberen',
    open: 'Open search.json',
    noScript: 'Zoeken draait in de browser en heeft JavaScript nodig. Elke tabel toont ook zonder JavaScript al zijn rijen.',
  },

  home: {
    title: 'Kansspelen met vergunning in Nederland',
    lead: 'Gedateerde gegevens over Nederlandse kansspelvergunningen, vergunninghouders en websites die in de Kansspelwijzer staan, aangevuld met waarnemingen op openbare pagina’s van aanbieders. Gepubliceerd als pagina’s en JSON, in gedateerde releases.',
    description:
      'Gedateerde gegevens over Nederlandse kansspelvergunningen, vergunninghouders en websites die in de Kansspelwijzer staan, aangevuld met waarnemingen op openbare pagina’s van aanbieders. Open data als pagina’s en JSON.',
    markets: 'Markten',
    marketsMeta: 'Elke markt heeft eigen tabellen',
    market: 'Markt',
    status: 'Status',
    latest: 'Nieuwste release',
    contents: (market, tables, records) => `${market}: ${tables} tabellen, ${records} records`,
    allReleases: 'Alle releases',
    changes: 'Wijzigingen',
    use: 'De data gebruiken',
    useJson: 'somt markten en tabellen op. Geen sleutel.',
    licence: 'Licentie',
    licenceText: 'CC BY 4.0, met naamsvermelding',
    citeAs: 'Citeer als',
    about: 'Over de gegevens',
    aboutText:
      'CasinoJager Data houdt gedateerde gegevens bij over de vergunde kansspelmarkt in Nederland. Waarden worden met de hand overgenomen van openbare pagina’s en vóór elke release gecontroleerd.',
    readMore: 'Lees meer',
  },

  releases: {
    title: 'Releases',
    lead: 'Elke release is een gedateerde momentopname van de gegevens in elke markt. Citeer de release die je hebt gebruikt.',
    all: 'Alle releases',
    files: 'Bestanden',
    first: 'Eerste release',
    changed: (added, removed, changed) =>
      [changed && `${changed} gewijzigd`, added && `${added} toegevoegd`, removed && `${removed} verwijderd`]
        .filter(Boolean)
        .join(', ') || 'Geen records gewijzigd',
    summary: (market, tables) => `${market}, ${tables} tabellen`,
    how: 'Hoe releases werken',
    rows: [
      ['Actuele bestanden', 'Paden zonder datum bevatten altijd de nieuwste release.'],
      ['Momentopnames', 'Elke release blijft staan onder /releases/{date}/ en verandert na die datum niet meer.'],
      ['Records', 'Een record dat uit een tabel verdwijnt, blijft staan in de releases waarin het zat.'],
      ['Correcties', 'Een correctie is een nieuwe release. Op dezelfde dag vervangt die de release van die datum; een eerdere release blijft zoals die was.'],
      ['Index', '/releases.json somt elke release op, met tabellen en aantallen.'],
    ],
  },

  about: {
    title: 'Over de gegevens',
    lead: 'CasinoJager Data houdt gedateerde gegevens bij over de vergunde kansspelmarkt in Nederland, op basis van eigen onderzoek van openbare bronnen. We bekijken de markt zoals een speler die ziet.',
    sections: [
      {
        title: 'Waar we naar kijken',
        rows: [
          ['Register', 'Vergunningen, hun houders, websites, merken en apps, uit het openbare register van de Ksa.'],
          ['Besluiten', 'De looptijd van elke vergunning zoals het besluit dat de Ksa publiceert die vermeldt, naast het register.'],
          ['Pagina’s van de aanbieder', 'Betaalmethoden en waar uitbetalingen naartoe gaan, zoals elke site ze beschrijft.'],
        ],
      },
      {
        title: 'Hoe',
        rows: [
          ['Met de hand', 'Waarden worden met de hand overgenomen van openbare pagina’s en vóór elke release gecontroleerd.'],
          ['Datums', 'Elke waarde hoort bij een gedateerde release. Een release verandert niet meer na de datum waarop die is gepubliceerd.'],
          ['Hiaten', 'Een streepje betekent: niet gezien of niet beschreven. Het betekent niet dat een site het niet heeft.'],
        ],
      },
      {
        title: 'Wat we weglaten',
        rows: [
          ['Reclame', 'Geen links om te spelen, geen logo’s van aanbieders, geen ranglijsten of aanbevelingen.'],
          ['Aanbiedingen', 'Geen bonussen, acties of quoteringen.'],
          ['Andere sites', 'Alleen sites met een Ksa-vergunning.'],
        ],
      },
    ],
    corrections: 'Correcties en citeren',
    correctionsRows: [
      ['Correcties', 'Meld een fout in de GitHub-repository. Verbeteringen staan in de volgende release.'],
      ['Contact', 'Via de GitHub-repository.'],
    ],
    repository: 'GitHub',
    cite: 'Citeren',
    citeLink: 'Zo citeer je de gegevens',
  },

  api: {
    title: 'API',
    lead: 'Elke pagina van een markt heeft een JSON-tegenhanger ernaast, één bestand voor beide talen. Statische bestanden, geen sleutel.',
    paths: 'Paden',
    pathsMeta: 'Eén adres voor beide talen',
    path: 'Pad',
    returns: 'Geeft',
    endpoints: [
      ['/index.json', 'Markten en hun tabellen'],
      ['/{market}/index.json', 'Eén markt: tabellen, aantallen, release'],
      ['/{market}/{table}.json', 'Alle records van een tabel'],
      ['/{market}/{table}/{id}.json', 'Eén record'],
      ['/{market}/{table}.schema.json', 'JSON Schema van een tabel'],
      ['/releases.json', 'Gedateerde momentopnames'],
      ['/releases/{date}/{market}/{table}.json', 'Een tabel zoals die op die datum was'],
      ['/search.json', 'Zoekindex die de site gebruikt'],
      ['/nl/rss.xml', 'Releases als RSS-feed'],
    ],
    conventions: 'Afspraken',
    rows: {
      base: 'Basis-URL',
      access: ['Toegang', 'Statische bestanden via HTTPS. Alleen GET, geen sleutel.'],
      ids: ['ID’s', 'Identifiers in kleine letters. Sites gebruiken het domein, vergunningen het Ksa-nummer.'],
      dates: ['Datums', 'ISO 8601, bijvoorbeeld'],
      terms: ['Looptijden', 'Het einde van een looptijd is de eerste dag waarop de vergunning niet meer geldt.'],
      gaps: ['Hiaten', 'betekent niet gezien of niet beschreven, nooit “nee”.'],
      versions: ['Versies', 'Elk bestand vermeldt', 'Een brekende wijziging verhoogt die; gedateerde releases houden oude bestanden.'],
      licence: ['Licentie', 'CC BY 4.0.', 'Zo citeer je'],
    },
    response: 'Antwoord',
    quick: 'Snel beginnen',
    quickMeta: 'curl en jq',
    agents: 'Voor AI-agents',
    agentsRows: [
      ['llms.txt', 'Een kaart van de site en de JSON in platte tekst, geschreven voor taalmodellen.'],
      ['Schema’s', 'Elke tabel heeft een JSON Schema dat elk veld beschrijft.'],
      ['Repository', 'AGENTS.md legt uit hoe de data is opgebouwd en hoe je die uitbreidt.'],
    ],
  },

  citePage: {
    title: 'Citeren en hergebruik',
    lead: 'De gegevens en teksten zijn open onder CC BY 4.0. Tabel- en recordpagina’s hebben een knop Citeren die deze vormen voor die pagina geeft.',
    licence: 'Licentie',
    rows: [
      ['Licentie', 'CC BY 4.0. Kopieer, deel en bewerk de gegevens, ook commercieel, met naamsvermelding.'],
      ['Feiten', 'Op losse feiten uit openbare bronnen, zoals een vergunningnummer of een datum, maken wij geen aanspraak. De licentie dekt onze teksten en de samenstelling.'],
      ['Naamsvermelding', 'Noem CasinoJager Data, link naar de pagina en vermeld de releasedatum.'],
      ['Namen en merken', 'Namen van aanbieders, sites en betaalmethoden zijn van hun eigenaren.'],
      ['Code', 'De code van de site staat in de GitHub-repository, met een eigen licentiebestand.'],
    ],
    short: 'Korte bronvermelding',
    shortMeta: 'Voor grafieken en tabellen',
    page: 'Een pagina citeren',
    pageMeta: 'Tekst',
    bibtex: 'BibTeX',
  },

  legal: {
    title: 'Juridisch',
    lead: 'Wat deze site wel en niet is, de bronnen, hergebruik, privacy en merken.',
    rows: [
      ['Niet het register', 'Deze site is niet het register van de Kansspelautoriteit (Ksa). Een record toont wat openbare bronnen vermeldden toen de release werd gemaakt. Een vergunning kan daarna worden gewijzigd, geschorst of ingetrokken: het register en de besluiten van de Ksa zijn leidend.'],
      ['Geen advies', 'Niets op deze site is juridisch advies, of advies om te gokken of een aanbieder te kiezen.'],
      ['Bronnen', 'Gegevens over vergunningen komen uit het openbare register en de gepubliceerde besluiten van de Ksa. Gegevens over sites komen van pagina’s die de aanbieders zelf publiceren.'],
      ['Disclaimer', 'De gegevens worden aangeboden zoals ze zijn, zonder garantie, en kunnen verouderd of onjuist zijn. Meld een fout via de GitHub-repository.'],
      ['Geen reclame', 'We linken niet naar goksites, tonen geen logo’s van aanbieders, maken geen ranglijsten en plaatsen geen aanbiedingen.'],
      ['Hergebruik', 'Onze eigen teksten en de samenstelling zijn open onder CC BY 4.0. Op losse feiten uit openbare bronnen, zoals een vergunningnummer of een datum, maken wij geen aanspraak.'],
      ['Privacy', 'Geen accounts, geen cookies, geen analytics. Een taal die je kiest wordt in je browser onthouden en nergens anders. De tabellen bevatten bedrijven en sites, geen personen. De site staat op GitHub Pages; GitHub logt IP-adressen van bezoekers voor de beveiliging.'],
      ['Merken', 'Namen van aanbieders, sites en betaalmethoden zijn van hun eigenaren en dienen hier om ze aan te duiden.'],
      ['Contact', 'Via de GitHub-repository. Meldingen daar zijn openbaar.'],
    ],
    help: 'Hulp bij gokken',
    helpText: '18+. Gokken kan verslavend zijn. Hulp en advies:',
  },

  notFound: {
    title: 'Geen pagina op dit adres',
    text: 'Op dit adres is niets gepubliceerd.',
    textPath: 'Er is niets gepubliceerd op',
    try: 'Probeer een van deze',
    overview: (market) => `Overzicht ${market}`,
    releases: 'Releases, voor records die uit een tabel zijn verdwenen',
  },
};

export default nl;
