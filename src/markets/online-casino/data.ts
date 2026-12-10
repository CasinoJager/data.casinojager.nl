/** The tables of the online casino market, with the lookups and figures its pages share. */
import { index, loadTable } from '@/core/data';
import { addMonths, daysBetween } from '@/core/format';
import * as schema from './schema';
import type { Licence, Site } from './schema';

export const MARKET = 'online-casino';

export const licences = loadTable(MARKET, 'licences', schema.licence);
export const operators = loadTable(MARKET, 'operators', schema.operator);
export const sites = loadTable(MARKET, 'sites', schema.site);
export const paymentMethods = loadTable(MARKET, 'payment-methods', schema.paymentMethod);

export const release = sites.release;

export const licence = index('licences', licences.records);
export const operator = index('operators', operators.records);
export const site = index('sites', sites.records);
export const paymentMethod = index('payment-methods', paymentMethods.records);

/** Every reference between tables has to resolve, or the build stops here. */
for (const entry of licences.records) {
  operator(entry.operator);
  entry.sites.forEach(site);
}
for (const entry of operators.records) {
  licence(entry.licence);
  for (const website of entry.websites) if (website.site) site(website.site);
}
for (const entry of sites.records) {
  operator(entry.operator);
  licence(entry.licence);
  entry.deposit_methods?.forEach(paymentMethod);
  entry.withdrawal_methods?.forEach(paymentMethod);
}
for (const entry of paymentMethods.records) [...entry.deposit_sites, ...entry.withdrawal_sites].forEach(site);

/** The name a site uses for itself, or its domain when it shows none. */
export const siteName = (entry: Site) => entry.names[0] ?? entry.id;

/** Days a licence still runs, the release date included. The end date is not one of them. */
export const daysLeft = (entry: Licence) => daysBetween(release, entry.valid_until);

/** A licence that ends within six months of the release date is flagged. */
const soon = addMonths(release, 6);
export const endsSoon = (entry: Licence) => entry.valid_until < soon;

/** In force on the release date. A term runs up to its end date, which is no longer part of it. */
export const isValid = (entry: Licence) => entry.valid_from <= release && release < entry.valid_until;

/**
 * How the published decision relates to the register for one date of a term: the same
 * date, another date, a date the decision does not state in full, or no decision found.
 */
export type Agreement = 'same' | 'differs' | 'unstated' | 'none';

const against = (register: string, decision: Licence['decision'], stated?: string | null): Agreement =>
  !decision ? 'none' : !stated ? 'unstated' : stated === register ? 'same' : 'differs';

export const agreement = (entry: Licence) => ({
  from: against(entry.valid_from, entry.decision, entry.decision?.valid_from),
  until: against(entry.valid_until, entry.decision, entry.decision?.valid_until),
});

/** The term as a whole. A date that differs weighs more than one that is not stated. */
export function termAgreement(entry: Licence): Agreement {
  const dates = Object.values(agreement(entry));
  return dates.find((state) => state === 'differs') ?? dates.find((state) => state === 'unstated') ?? dates[0]!;
}

/** The published decision leaves the term of the register as it is. */
export const confirmed = (entry: Licence) => termAgreement(entry) === 'same';

/** Part of the licence term that has passed on the release date, as a CSS percentage. */
export function termPassed(entry: Licence): string {
  const term = daysBetween(entry.valid_from, entry.valid_until);
  const passed = Math.min(Math.max(daysBetween(entry.valid_from, release), 0), term);
  return `${term ? Math.round((passed / term) * 100) : 100}%`;
}

/** How many sites carry each field that can be missing. */
export const coverage = {
  deposit_methods: sites.records.filter((entry) => entry.deposit_methods).length,
  withdrawal_methods: sites.records.filter((entry) => entry.withdrawal_methods).length,
  payout_destination: sites.records.filter((entry) => entry.payout_destination).length,
};

/** Licence holders per country of registered address, largest first. */
export const countries = [...Map.groupBy(operators.records, (entry) => entry.country)]
  .map(([code, holders]) => ({ code, count: holders.length }))
  .sort((a, b) => b.count - a.count || a.code.localeCompare(b.code));
