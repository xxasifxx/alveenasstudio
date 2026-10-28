import type {
  GuildQualificationRoute,
  GuildRegistrationTier,
  GuildRosterCredit,
} from './schema'
import { guildQualificationRouteSchema, guildRegistrationTierSchema, guildRosterCreditSchema } from './schema'

// Join Guild commercial records (RUL-004). Qualification, individual payment,
// roster membership, credit and studio registration are separate but linked
// records. The credit reduces the registration balance; it is not a cash refund
// or recurring booking credit. The previous interpretation of PKR 2,000 as
// association verification and PKR 10,000 as studio registration is retired.

export const guildQualificationRoutes: GuildQualificationRoute[] = [
  {
    id: 'GUILD-QUAL-SINGLE',
    routeName: 'Single-category labor qualification',
    fee: 2000,
    currency: 'PKR',
    billingUnit: 'per qualification route',
    source: 'Replacement plan, "Join Guild and studio registration" qualification-routes table.',
    rulingRefs: ['RUL-004'],
  },
  {
    id: 'GUILD-QUAL-MULTI',
    routeName: 'Multicategory labor qualification',
    fee: 5000,
    currency: 'PKR',
    billingUnit: 'per qualification route',
    source: 'Replacement plan, "Join Guild and studio registration" qualification-routes table.',
    rulingRefs: ['RUL-004'],
  },
  {
    id: 'GUILD-QUAL-LEADER',
    routeName: 'Leadership qualification',
    fee: 10000,
    currency: 'PKR',
    billingUnit: 'per qualification route',
    source: 'Replacement plan, "Join Guild and studio registration" qualification-routes table.',
    rulingRefs: ['RUL-004'],
  },
]

export const guildRegistrationTiers: GuildRegistrationTier[] = [
  {
    id: 'GUILD-REG-BUDGET',
    tier: 'Budget',
    amount: 10000,
    currency: 'PKR',
    catalogRef: 'PROG-REG-01',
    source: 'Replacement plan registration-fee table; workbook benchmark PROG-REG-01.',
    rulingRefs: ['RUL-004'],
  },
  {
    id: 'GUILD-REG-STANDARD',
    tier: 'Standard',
    amount: 30000,
    currency: 'PKR',
    catalogRef: 'PROG-REG-02',
    source: 'Replacement plan registration-fee table; workbook benchmark PROG-REG-02.',
    rulingRefs: ['RUL-004'],
  },
  {
    id: 'GUILD-REG-CINEMATIC',
    tier: 'Cinematic',
    amount: 90000,
    currency: 'PKR',
    catalogRef: 'PROG-REG-03',
    source: 'Replacement plan registration-fee table; workbook benchmark PROG-REG-03.',
    rulingRefs: ['RUL-004'],
  },
]

export const guildRosterCredits: GuildRosterCredit[] = [
  {
    id: 'GUILD-CREDIT-ROSTER',
    mechanism:
      'Paid Join Guild qualification fees are credited dollar-for-dollar against the applicable studio registration fee when the qualified individual formally joins that studio\'s core roster.',
    fundedBy: 'Paid Join Guild qualification fees (GUILD-QUAL-SINGLE / MULTI / LEADER) of roster members.',
    appliesTo: 'The applicable studio registration fee (GUILD-REG-BUDGET / STANDARD / CINEMATIC; catalog PROG-REG-01..03).',
    accumulation:
      'Credits from multiple roster members accumulate up to the registration amount due. The credit reduces the registration balance.',
    isCashRefund: false,
    isRecurringBookingCredit: false,
    rulingRefs: ['RUL-004'],
  },
]

// Parsed views (validation happens in ingest.ts; these exports keep the raw
// literals honest against the schema shapes).
export const parsedGuildQualificationRoutes = guildQualificationRoutes.map((r) =>
  guildQualificationRouteSchema.parse(r),
)
export const parsedGuildRegistrationTiers = guildRegistrationTiers.map((r) =>
  guildRegistrationTierSchema.parse(r),
)
export const parsedGuildRosterCredits = guildRosterCredits.map((r) =>
  guildRosterCreditSchema.parse(r),
)
