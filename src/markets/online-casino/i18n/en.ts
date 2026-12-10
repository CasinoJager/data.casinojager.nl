/** English copy of the online casino market. */
import { number } from '@/core/format';
import type { Link, Rich } from '@/core/market';
import type { Scope } from '../schema';

const count = (value: number, one: string, many: string) => `${number(value, 'en')} ${value === 1 ? one : many}`;

const scopeShort = { 'house-banked': 'House-banked', 'peer-to-peer': 'Peer-to-peer' };

export default {
  name: 'Online casino',
  lead: 'Licensed online casinos in the Netherlands from a player’s side: who holds each Ksa licence, which sites run under it, and what each site shows a visitor without an account.',
  description:
    'Licensed online casinos in the Netherlands: Ksa licences and the companies that hold them, their sites, and the payment methods each site documents.',
  keywords: [
    'online casino',
    'Netherlands',
    'Kansspelautoriteit',
    'Ksa licence',
    'licensed gambling sites',
    'payment methods',
  ],

  scope: { 'house-banked': 'House-banked games', 'peer-to-peer': 'Peer-to-peer games' },
  scopeShort,
  /** “house-banked and peer-to-peer games”, for sentences. */
  scopePhrase: (scopes: Scope[]) => `${scopes.map((scope) => scopeShort[scope].toLowerCase()).join(' and ')} games`,
  store: { 'apple-app-store': 'App Store', 'google-play': 'Google Play' },

  source: { register: 'Ksa register', both: 'Ksa register and decision', pages: 'Operator pages' },
  missing: { documented: 'Not documented', none: 'none listed' },
  legend: {
    red: 'Red',
    soon: 'ends within 6 months',
    licenceSoon: 'licence ends within 6 months',
    decision: 'or the published decision does not confirm the term',
    end: 'End: the first day the licence no longer runs',
    dash: '– not documented',
  },
  /** A status is stated for the date of the release, not as a present fact. */
  status: {
    licensed: (date: string) => `Licensed on ${date}`,
    valid: (date: string) => `Valid on ${date}`,
  },
  registerEntry: 'Register entry',

  overview: {
    coverage: 'Field coverage',
    coverageMeta: (total: number) => `Sites with the field, of ${total}`,
    fields: {
      deposit_methods: 'Deposit methods',
      withdrawal_methods: 'Withdrawal methods',
      payout_destination: 'Payout destination',
    },
    countries: 'Licence holders by country',
    countriesMeta: (total: number) => `Registered address, of ${total}`,
    ending: 'Licences ending next',
    all: (total: number) => `All ${total} licences`,
  },

  tables: {
    licences: {
      name: 'Licences',
      contents: 'Ksa licences: number, holder, term, scope',
      lead: 'Ksa licences for online casino games: who holds each one, when its term starts and ends in the register, and whether the published decision states the same.',
      count: (value: number) => count(value, 'licence', 'licences'),
      filter: 'Filter by number or holder',
      soon: 'Ends within 6 months',
      unconfirmed: 'Not confirmed by decision',
      columns: {
        licence: 'Licence',
        holder: 'Holder',
        from: 'From',
        until: 'End',
        days: 'Days',
        decision: 'Decision',
        scope: 'Scope',
        sites: 'Sites',
      },
      daysUnit: 'days',
      /** The term in the published decision against the register. */
      decision: { same: 'Same', differs: 'Differs', unstated: 'Incomplete' },
      decisionUnit: 'in decision',
      record: {
        title: (id: string) => `Licence ${id}`,
        lead: (holder: Link, scope: string): Rich => ['Held by ', holder, ` for ${scope}.`],
        panel: 'Licence',
        number: 'Number',
        valid: 'Term',
        term: 'Term by source',
        source: 'Source',
        register: 'Register',
        decision: 'Decision',
        agreement: {
          same: 'The published decision states the same term as the register.',
          differs: 'The published decision states another term than the register. Status and days on this site follow the register.',
          unstated: 'The published decision does not state the term in full. Status and days on this site follow the register.',
          none: 'No published decision was found for this licence. Status and days on this site follow the register.',
        },
        sites: 'Sites under this licence',
        sitesMeta: (shown: number, total: number) => `${shown} of ${count(total, 'registered website', 'registered websites')}`,
        noSites: 'The register lists no site in this market under this licence.',
        other: 'Other registered websites',
        otherMeta: 'Not online casino sites here',
        website: 'Website',
        note: 'Note',
        otherNote: 'Listed in the register, not a site in this market',
        destination: (domain: string) => `${domain} is listed with destination`,
      },
    },

    operators: {
      name: 'Operators',
      contents: 'The companies behind the sites, as the register lists them',
      lead: (without: number) =>
        'Companies that hold a Ksa licence for online casino games.' +
        (without === 1
          ? ' One of them holds a licence without a site in this market.'
          : without
            ? ` ${without} of them hold a licence without a site in this market.`
            : ''),
      count: (value: number) => count(value, 'operator', 'operators'),
      filter: 'Filter by name or register number',
      hasSite: 'Has a site here',
      hasApps: 'Has apps',
      columns: {
        operator: 'Operator',
        country: 'Country',
        register: 'Register no.',
        licence: 'Licence',
        brands: 'Brands',
        sites: 'Sites',
        apps: 'Apps',
      },
      units: { brands: 'brands', apps: 'apps' },
      note: 'Country and register number as the Ksa register lists them',
      record: {
        lead: (licence: Link, country: string, register: string): Rich => [
          'Holds Ksa licence ',
          licence,
          `. ${country}, company register number ${register}.`,
        ],
        panel: 'Register entry',
        legalName: 'Legal name',
        until: (date: string) => `ends ${date}`,
        websites: 'Registered websites',
        website: 'Website',
        inMarket: 'In this market',
        siteRecord: 'Site record',
        notInMarket: 'Not in this market',
        registerNote: 'Register note',
        destination: 'Listed destination',
        apps: 'Apps',
        appsMeta: (value: number) => `${value}, as the register lists them`,
        app: 'App',
        store: 'Store',
        storeId: 'Store ID',
      },
    },

    sites: {
      name: 'Sites',
      contents: 'Licensed domains and the payment methods they document',
      lead: (release: string) =>
        `Licensed domains from the Ksa register, with what their pages show a visitor in release ${release}.`,
      count: (value: number) => count(value, 'site', 'sites'),
      filter: 'Filter by site, name, operator',
      payments: 'Payments documented',
      columns: {
        site: 'Site',
        name: 'Name',
        operator: 'Operator',
        licence: 'Licence',
        ends: 'Ends',
        deposits: 'Deposits',
      },
      units: { deposits: 'deposit methods' },
      record: {
        lead: (name: string, operator: Link, licence: Link): Rich => [
          `${name}, run by `,
          operator,
          ' under Ksa licence ',
          licence,
          '.',
        ],
        licence: 'Licence',
        operator: 'Operator',
        scope: 'Scope',
        valid: 'Term',
        termNote: (licence: Link): Rich => ['The published decision does not confirm this term: see licence ', licence, '.'],
        payments: 'Payments',
        deposits: 'Deposit methods',
        withdrawals: 'Withdrawal methods',
        payout: 'Payout destination',
      },
    },

    'payment-methods': {
      name: 'Payment methods',
      contents: 'Deposit and withdrawal methods sites document',
      lead: 'Methods that sites document on their own pages, with the names they use. A method counts once per site and direction.',
      count: (value: number) => count(value, 'method', 'methods'),
      methods: 'Methods',
      methodsMeta: 'Sites that document the method',
      columns: { method: 'Method', deposits: 'Deposits', withdrawals: 'Withdrawals', sites: 'Sites' },
      documented: (deposits: number, total: number, withdrawals: number) =>
        `Deposits documented on ${deposits} of ${count(total, 'site', 'sites')}, withdrawals on ${withdrawals}`,
      payout: 'Payout destination',
      payoutMeta: (value: number) => `${count(value, 'site says', 'sites say')} where winnings are paid`,
      payoutColumn: 'Where payouts go, as written (Dutch)',
      record: {
        lead: (deposits: number, withdrawals: number) =>
          `Documented for deposits on ${count(deposits, 'site', 'sites')} and for withdrawals on ${withdrawals}.`,
        method: 'Method',
        name: 'Name',
        asWritten: 'As sites write it:',
        directions: 'Directions',
        directionsText: (deposits: number, withdrawals: number) =>
          `Deposit on ${count(deposits, 'site', 'sites')}, withdrawal on ${withdrawals}`,
        deposits: 'Deposits',
        withdrawals: 'Withdrawals',
        operator: 'Operator',
        otherDeposits: 'Other deposit methods',
        otherWithdrawals: 'Other withdrawal methods',
        none: 'No site documents the method for this direction.',
      },
    },
  },
};
