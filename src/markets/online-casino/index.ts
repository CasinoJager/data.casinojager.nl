/**
 * The online casino market: licensed online casinos in the Netherlands.
 * Four tables, each with its schema, its copy and the components that show it.
 */
import { country } from '@/core/format';
import type { MarketDefinition, TableDefinition } from '@/core/market';
import * as data from './data';
import { messages } from './i18n';
import { link } from './links';
import Overview from './Overview.astro';
import * as schema from './schema';
import type { Licence, Operator, PaymentMethod, Site } from './schema';
import LicenceList from './tables/licences/List.astro';
import LicenceRecord from './tables/licences/Record.astro';
import OperatorList from './tables/operators/List.astro';
import OperatorRecord from './tables/operators/Record.astro';
import PaymentMethodList from './tables/payment-methods/List.astro';
import PaymentMethodRecord from './tables/payment-methods/Record.astro';
import SiteList from './tables/sites/List.astro';
import SiteRecord from './tables/sites/Record.astro';

const REGULATOR = {
  '@type': 'GovernmentOrganization',
  name: 'Kansspelautoriteit',
  url: 'https://kansspelautoriteit.nl/',
};

const licences: TableDefinition<Licence> = {
  id: 'licences',
  icon: 'licences',
  schema: schema.licence,
  file: data.licences,
  describe: (lang) => messages(lang).tables.licences,
  describeRecord(record, lang) {
    const t = messages(lang);
    const holder = data.operator(record.operator);
    return {
      title: t.tables.licences.record.title(record.id),
      lead: t.tables.licences.record.lead(
        link(lang, 'operators', holder.id, holder.legal_name),
        t.scopePhrase(record.scope),
      ),
      tag: data.isValid(record) ? t.status.valid(data.release) : undefined,
    };
  },
  searchEntry: (record) => ({
    title: record.id,
    keywords: [data.operator(record.operator).legal_name, ...record.sites],
  }),
  entity(record, lang) {
    const t = messages(lang).tables.licences.record;
    return {
      '@type': 'GovernmentPermit',
      name: t.title(record.id),
      description: t.agreement[data.termAgreement(record)],
      identifier: record.id,
      issuedBy: REGULATOR,
      validFrom: record.valid_from,
      validUntil: record.valid_until,
      validIn: { '@type': 'Country', name: country('NL', lang), identifier: 'NL' },
      url: record.register_url,
      ...(record.decision ? { subjectOf: { '@type': 'WebPage', url: record.decision.url } } : {}),
    };
  },
  List: LicenceList,
  Record: LicenceRecord,
};

const operators: TableDefinition<Operator> = {
  id: 'operators',
  icon: 'operators',
  schema: schema.operator,
  file: data.operators,
  describe(lang) {
    const t = messages(lang).tables.operators;
    const withoutSite = data.licences.records.filter((entry) => entry.sites.length === 0).length;
    return { name: t.name, contents: t.contents, lead: t.lead(withoutSite) };
  },
  describeRecord(record, lang) {
    const t = messages(lang).tables.operators.record;
    return {
      title: record.legal_name,
      lead: t.lead(
        link(lang, 'licences', record.licence, record.licence),
        country(record.country, lang),
        record.company_register_number,
      ),
    };
  },
  searchEntry: (record) => ({
    title: record.legal_name,
    keywords: [record.company_register_number, record.licence, ...record.brands],
  }),
  entity: (record) => ({
    '@type': 'Organization',
    name: record.legal_name,
    legalName: record.legal_name,
    identifier: record.company_register_number,
    address: { '@type': 'PostalAddress', addressCountry: record.country },
    ...(record.brands.length ? { brand: record.brands.map((name) => ({ '@type': 'Brand', name })) } : {}),
    sameAs: record.register_url,
  }),
  List: OperatorList,
  Record: OperatorRecord,
};

const sites: TableDefinition<Site> = {
  id: 'sites',
  icon: 'sites',
  schema: schema.site,
  file: data.sites,
  describe(lang) {
    const t = messages(lang).tables.sites;
    return { name: t.name, contents: t.contents, lead: t.lead(data.release) };
  },
  describeRecord(record, lang) {
    const t = messages(lang);
    const holder = data.operator(record.operator);
    return {
      title: record.id,
      lead: t.tables.sites.record.lead(
        data.siteName(record),
        link(lang, 'operators', holder.id, holder.legal_name),
        link(lang, 'licences', record.licence, record.licence),
      ),
      tag: data.isValid(data.licence(record.licence)) ? t.status.licensed(data.release) : undefined,
    };
  },
  searchEntry: (record) => ({
    title: record.id,
    keywords: [...record.names, data.operator(record.operator).legal_name, record.licence],
  }),
  List: SiteList,
  Record: SiteRecord,
};

const paymentMethods: TableDefinition<PaymentMethod> = {
  id: 'payment-methods',
  icon: 'payments',
  schema: schema.paymentMethod,
  file: data.paymentMethods,
  describe: (lang) => messages(lang).tables['payment-methods'],
  describeRecord: (record, lang) => ({
    title: record.name,
    lead: [
      messages(lang).tables['payment-methods'].record.lead(record.deposit_sites.length, record.withdrawal_sites.length),
    ],
  }),
  searchEntry: (record) => ({
    title: record.name,
    keywords: record.labels.filter((label) => label !== record.name),
  }),
  List: PaymentMethodList,
  Record: PaymentMethodRecord,
};

const market: MarketDefinition = {
  id: data.MARKET,
  release: data.release,
  tables: [licences, operators, sites, paymentMethods],
  describe: (lang) => messages(lang),
  Overview,
};

export default market;
