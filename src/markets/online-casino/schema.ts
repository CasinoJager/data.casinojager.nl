/**
 * Record shapes of the online casino market. These are the contract of the JSON files:
 * the build stops when a file under `data/` does not match, and the same shapes are
 * published as JSON Schema with the descriptions below.
 */
import { z } from 'astro/zod';
import { date, id } from '@/core/schema';

const scope = z.enum(['house-banked', 'peer-to-peer']);
const store = z.enum(['apple-app-store', 'google-play']);
const labels = z.array(z.string().min(1));

export const licence = z.strictObject({
  id: id.describe('Licence number in the public register of the Kansspelautoriteit (Ksa).'),
  operator: id.describe('Id of the company that holds the licence, in the operators table.'),
  valid_from: date.describe('First day of the licence term, as the register shows it.'),
  valid_until: date.describe(
    'End of the licence term, as the register shows it. The term runs up to this date: the day before is the last day in force.',
  ),
  scope: z
    .array(scope)
    .min(1)
    .describe('Kinds of casino games the licence covers: played against the operator (house-banked) or between players (peer-to-peer).'),
  sites: z.array(id).describe('Ids of the sites that run under the licence, in the sites table.'),
  register_url: z.url().describe('Page of the licence holder in the Ksa register.'),
  decision: z
    .strictObject({
      url: z.url().describe('Page where the Ksa publishes the decision.'),
      valid_from: date
        .nullable()
        .describe('First day of the term the decision states. Null when the decision does not state it in full.'),
      valid_until: date
        .nullable()
        .describe(
          'End of the term the decision states: the day after its last day in force, so it reads like valid_until of the licence. Null when the decision does not state the last day in full.',
        ),
    })
    .nullable()
    .describe(
      'Term stated in the decision on the licence that the Ksa publishes. It can differ from the register. Null when no published decision was found.',
    ),
});

export const operator = z.strictObject({
  id: id.describe('Identifier of the licence holder, taken from its page in the Ksa register.'),
  legal_name: z.string().min(1).describe('Legal name as the register lists it.'),
  country: z.string().regex(/^[A-Z]{2}$/).describe('Country of the registered address, ISO 3166-1 alpha-2.'),
  company_register_number: z.string().min(1).describe('Company register number as the register lists it.'),
  licence: id.describe('Id of the licence the company holds, in the licences table.'),
  brands: labels.describe('Brand names the register lists for the holder.'),
  websites: z
    .array(
      z.strictObject({
        domain: id.describe('Domain as the register lists it.'),
        site: id.nullable().describe('Id in the sites table when the domain is an online casino site in this market, otherwise null.'),
        destination: z.url().nullable().describe('Address the register gives as the destination of the domain, when it gives one.'),
      }),
    )
    .describe('Websites the register lists for the holder.'),
  apps: z
    .array(
      z.strictObject({
        name: z.string().min(1).describe('App name as the register lists it.'),
        store: store.describe('App store the listing belongs to.'),
        store_id: z.string().min(1).describe('Identifier of the app in that store.'),
      }),
    )
    .describe('Apps the register lists for the holder.'),
  register_url: z.url().describe('Page of the licence holder in the Ksa register.'),
});

export const site = z.strictObject({
  id: id.describe('Domain of the site, as the Ksa register lists it.'),
  names: labels.describe('Names the site uses for itself.'),
  operator: id.describe('Id of the company that runs the site, in the operators table.'),
  licence: id.describe('Id of the licence the site runs under, in the licences table.'),
  deposit_methods: z
    .array(id)
    .nullable()
    .describe('Ids in the payment-methods table for the deposit methods the site documents. Null when not documented.'),
  withdrawal_methods: z
    .array(id)
    .nullable()
    .describe('Ids in the payment-methods table for the withdrawal methods the site documents. Null when not documented.'),
  payout_destination: z
    .string()
    .min(1)
    .nullable()
    .describe('Where the site says winnings are paid, in its own words (Dutch). Null when not documented.'),
});

export const paymentMethod = z.strictObject({
  id: id.describe('Identifier of the payment method.'),
  name: z.string().min(1).describe('Name of the payment method.'),
  labels: labels.min(1).describe('Names sites use for the method.'),
  deposit_sites: z.array(id).describe('Ids of the sites that document the method for deposits.'),
  withdrawal_sites: z.array(id).describe('Ids of the sites that document the method for withdrawals.'),
});

export type Licence = z.infer<typeof licence>;
export type Operator = z.infer<typeof operator>;
export type Site = z.infer<typeof site>;
export type PaymentMethod = z.infer<typeof paymentMethod>;
export type Scope = z.infer<typeof scope>;
export type Store = z.infer<typeof store>;
