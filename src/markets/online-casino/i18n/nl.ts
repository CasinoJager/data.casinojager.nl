/** Dutch copy of the online casino market. Same shape as the English file. */
import { number } from '@/core/format';
import type en from './en';

const count = (value: number, one: string, many: string) => `${number(value, 'nl')} ${value === 1 ? one : many}`;

const scopeShort = { 'house-banked': 'Tegen de aanbieder', 'peer-to-peer': 'Peer-to-peer' };
const scopeInSentence = { 'house-banked': 'spellen tegen de aanbieder', 'peer-to-peer': 'peer-to-peer-spellen' };

const nl: typeof en = {
  name: 'Online casino',
  lead: 'Online casino’s met een vergunning in Nederland, bekeken vanuit de speler: wie elke Ksa-vergunning houdt, welke sites eronder vallen en wat elke site een bezoeker zonder account laat zien.',
  description:
    'Online casino’s met een vergunning in Nederland: Ksa-vergunningen en de bedrijven die ze houden, hun sites, en de betaalmethoden die elke site beschrijft.',
  keywords: [
    'online casino',
    'Nederland',
    'Kansspelautoriteit',
    'Ksa-vergunning',
    'goksites met vergunning',
    'betaalmethoden',
  ],

  scope: { 'house-banked': 'Spellen tegen de aanbieder', 'peer-to-peer': 'Peer-to-peer-spellen' },
  scopeShort,
  scopePhrase: (scopes) => scopes.map((scope) => scopeInSentence[scope]).join(' en '),
  store: { 'apple-app-store': 'App Store', 'google-play': 'Google Play' },

  source: { register: 'Ksa-register', both: 'Ksa-register en besluit', pages: 'Pagina’s van de aanbieder' },
  missing: { documented: 'Niet beschreven', none: 'geen vermeld' },
  legend: {
    red: 'Rood',
    soon: 'loopt binnen 6 maanden af',
    licenceSoon: 'vergunning loopt binnen 6 maanden af',
    decision: 'of het gepubliceerde besluit bevestigt de looptijd niet',
    end: 'Einde: de eerste dag waarop de vergunning niet meer geldt',
    dash: '– niet beschreven',
  },
  status: {
    licensed: (date) => `Met vergunning op ${date}`,
    valid: (date) => `Geldig op ${date}`,
  },
  registerEntry: 'Registervermelding',

  overview: {
    coverage: 'Dekking per veld',
    coverageMeta: (total) => `Sites met het veld, van ${total}`,
    fields: {
      deposit_methods: 'Stortingsmethoden',
      withdrawal_methods: 'Opnamemethoden',
      payout_destination: 'Uitbetaling naar',
    },
    countries: 'Vergunninghouders per land',
    countriesMeta: (total) => `Geregistreerd adres, van ${total}`,
    ending: 'Vergunningen die het eerst aflopen',
    all: (total) => `Alle ${total} vergunningen`,
  },

  tables: {
    licences: {
      name: 'Vergunningen',
      contents: 'Ksa-vergunningen: nummer, houder, looptijd, reikwijdte',
      lead: 'Ksa-vergunningen voor online casinospellen: wie elke vergunning houdt, wanneer de looptijd volgens het register begint en eindigt, en of het gepubliceerde besluit hetzelfde vermeldt.',
      count: (value) => count(value, 'vergunning', 'vergunningen'),
      filter: 'Filter op nummer of houder',
      soon: 'Loopt binnen 6 maanden af',
      unconfirmed: 'Niet bevestigd door besluit',
      columns: {
        licence: 'Vergunning',
        holder: 'Houder',
        from: 'Vanaf',
        until: 'Einde',
        days: 'Dagen',
        decision: 'Besluit',
        scope: 'Reikwijdte',
        sites: 'Sites',
      },
      daysUnit: 'dagen',
      decision: { same: 'Gelijk', differs: 'Anders', unstated: 'Onvolledig' },
      decisionUnit: 'in besluit',
      record: {
        title: (id) => `Vergunning ${id}`,
        lead: (holder, scope) => ['Gehouden door ', holder, ` voor ${scope}.`],
        panel: 'Vergunning',
        number: 'Nummer',
        valid: 'Looptijd',
        term: 'Looptijd per bron',
        source: 'Bron',
        register: 'Register',
        decision: 'Besluit',
        agreement: {
          same: 'Het gepubliceerde besluit vermeldt dezelfde looptijd als het register.',
          differs: 'Het gepubliceerde besluit vermeldt een andere looptijd dan het register. Status en dagen op deze site volgen het register.',
          unstated: 'Het gepubliceerde besluit vermeldt de looptijd niet volledig. Status en dagen op deze site volgen het register.',
          none: 'Voor deze vergunning is geen gepubliceerd besluit gevonden. Status en dagen op deze site volgen het register.',
        },
        sites: 'Sites onder deze vergunning',
        sitesMeta: (shown, total) => `${shown} van ${count(total, 'geregistreerde website', 'geregistreerde websites')}`,
        noSites: 'Het register vermeldt onder deze vergunning geen site in deze markt.',
        other: 'Andere geregistreerde websites',
        otherMeta: 'Hier geen online-casinosites',
        website: 'Website',
        note: 'Opmerking',
        otherNote: 'Staat in het register, geen site in deze markt',
        destination: (domain) => `${domain} staat vermeld met bestemming`,
      },
    },

    operators: {
      name: 'Vergunninghouders',
      contents: 'De bedrijven achter de sites, zoals het register ze vermeldt',
      lead: (without) =>
        'Bedrijven met een Ksa-vergunning voor online casinospellen.' +
        (without === 1
          ? ' Eén daarvan heeft een vergunning zonder site in deze markt.'
          : without
            ? ` ${without} daarvan hebben een vergunning zonder site in deze markt.`
            : ''),
      count: (value) => count(value, 'vergunninghouder', 'vergunninghouders'),
      filter: 'Filter op naam of registernummer',
      hasSite: 'Heeft hier een site',
      hasApps: 'Heeft apps',
      columns: {
        operator: 'Vergunninghouder',
        country: 'Land',
        register: 'Registernr.',
        licence: 'Vergunning',
        brands: 'Merken',
        sites: 'Sites',
        apps: 'Apps',
      },
      units: { brands: 'merken', apps: 'apps' },
      note: 'Land en registernummer zoals het Ksa-register ze vermeldt',
      record: {
        lead: (licence, country, register) => ['Houdt Ksa-vergunning ', licence, `. ${country}, registernummer ${register}.`],
        panel: 'Registervermelding',
        legalName: 'Statutaire naam',
        until: (date) => `tot ${date}`,
        websites: 'Geregistreerde websites',
        website: 'Website',
        inMarket: 'In deze markt',
        siteRecord: 'Siterecord',
        notInMarket: 'Niet in deze markt',
        registerNote: 'Opmerking in het register',
        destination: 'Vermelde bestemming',
        apps: 'Apps',
        appsMeta: (value) => `${value}, zoals het register ze vermeldt`,
        app: 'App',
        store: 'Winkel',
        storeId: 'Winkel-ID',
      },
    },

    sites: {
      name: 'Sites',
      contents: 'Domeinen met vergunning en de betaalmethoden die ze beschrijven',
      lead: (release) =>
        `Domeinen met vergunning uit het Ksa-register, met wat hun pagina’s een bezoeker laten zien in release ${release}.`,
      count: (value) => count(value, 'site', 'sites'),
      filter: 'Filter op site, naam, houder',
      payments: 'Betalingen beschreven',
      columns: {
        site: 'Site',
        name: 'Naam',
        operator: 'Vergunninghouder',
        licence: 'Vergunning',
        ends: 'Einde',
        deposits: 'Stortingen',
      },
      units: { deposits: 'stortingsmethoden' },
      record: {
        lead: (name, operator, licence) => [`${name}, aangeboden door `, operator, ' onder Ksa-vergunning ', licence, '.'],
        licence: 'Vergunning',
        operator: 'Vergunninghouder',
        scope: 'Reikwijdte',
        valid: 'Looptijd',
        termNote: (licence) => ['Het gepubliceerde besluit bevestigt deze looptijd niet: zie vergunning ', licence, '.'],
        payments: 'Betalingen',
        deposits: 'Stortingsmethoden',
        withdrawals: 'Opnamemethoden',
        payout: 'Uitbetaling naar',
      },
    },

    'payment-methods': {
      name: 'Betaalmethoden',
      contents: 'Methoden die sites noemen voor storten en opnemen',
      lead: 'Methoden die sites op hun eigen pagina’s beschrijven, met de namen die ze gebruiken. Een methode telt één keer per site en richting.',
      count: (value) => count(value, 'methode', 'methoden'),
      methods: 'Methoden',
      methodsMeta: 'Sites die de methode beschrijven',
      columns: { method: 'Methode', deposits: 'Stortingen', withdrawals: 'Opnames', sites: 'Sites' },
      documented: (deposits, total, withdrawals) =>
        `Stortingen beschreven op ${deposits} van ${count(total, 'site', 'sites')}, opnames op ${withdrawals}`,
      payout: 'Uitbetaling naar',
      payoutMeta: (value) => `${count(value, 'site zegt', 'sites zeggen')} waar winst wordt uitbetaald`,
      payoutColumn: 'Waar uitbetalingen naartoe gaan, zoals geschreven',
      record: {
        lead: (deposits, withdrawals) =>
          `Beschreven voor stortingen op ${count(deposits, 'site', 'sites')} en voor opnames op ${withdrawals}.`,
        method: 'Methode',
        name: 'Naam',
        asWritten: 'Zoals sites het schrijven:',
        directions: 'Richtingen',
        directionsText: (deposits, withdrawals) => `Storten op ${count(deposits, 'site', 'sites')}, opnemen op ${withdrawals}`,
        deposits: 'Stortingen',
        withdrawals: 'Opnames',
        operator: 'Vergunninghouder',
        otherDeposits: 'Andere stortingsmethoden',
        otherWithdrawals: 'Andere opnamemethoden',
        none: 'Geen site beschrijft de methode voor deze richting.',
      },
    },
  },
};

export default nl;
