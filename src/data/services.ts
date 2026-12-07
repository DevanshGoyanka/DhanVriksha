import type { LucideIcon } from 'lucide-react'
import { Banknote, Landmark, PiggyBank, ShieldCheck } from 'lucide-react'

export type Service = {
  slug: string
  title: string
  icon: LucideIcon
  summary: string
  intro: string
  offerings: string[]
  forWhom: string[]
  documents: string[]
  disclaimer?: string
}

export const MF_DISCLAIMER =
  'Mutual Fund investments are subject to market risks, read all scheme related documents carefully. Past performance is not an indicator of future returns.'
export const INSURANCE_DISCLAIMER =
  'Insurance is the subject matter of solicitation. Please read the policy wordings and sales brochure carefully before concluding a sale.'

export const services: Service[] = [
  {
    slug: 'mutual-funds',
    title: 'Mutual Funds',
    icon: PiggyBank,
    summary: 'Goal-based investing through SIPs and lump sum investments, with regular portfolio reviews.',
    intro:
      'Mutual funds can help you work towards goals like your child’s education, a home or retirement. We take time to understand your goals, time horizon and risk appetite, explain the options and their risks in plain language, and review your portfolio with you over time.',
    offerings: [
      'Systematic Investment Plans (SIP) and lump sum investments',
      'Goal planning: education, marriage, home, retirement',
      'Tax-saving funds (ELSS)',
      'Systematic Withdrawal and Transfer Plans (SWP / STP)',
      'Periodic portfolio review',
      'KYC assistance',
    ],
    forWhom: ['First-time investors', 'Salaried families saving every month', 'Business owners building long-term wealth', 'Retirees looking for regular income'],
    documents: ['PAN and Aadhaar', 'Bank account details (cancelled cheque)', 'Photograph', 'Nominee details'],
    disclaimer: MF_DISCLAIMER,
  },
  {
    slug: 'insurance',
    title: 'Insurance',
    icon: ShieldCheck,
    summary: 'Life, health, motor and general insurance chosen around your family’s real needs.',
    intro:
      'The right insurance protects your family and savings from the unexpected. We help you work out how much cover you need, compare plans on what they actually cover, and support you when a claim has to be made.',
    offerings: [
      'Term life insurance',
      'Health insurance for individuals, families and senior citizens',
      'Motor insurance for two-wheelers and cars',
      'Shop, office and business insurance',
      'Policy renewals and reviews',
      'Claim documentation support',
    ],
    forWhom: ['Families planning protection for dependants', 'Individuals without employer health cover', 'Vehicle owners', 'Shop and business owners'],
    documents: ['PAN and Aadhaar', 'Age proof', 'Medical history (for health / life cover)', 'Existing policy copies (for renewals)'],
    disclaimer: INSURANCE_DISCLAIMER,
  },
  {
    slug: 'loans',
    title: 'Loans',
    icon: Banknote,
    summary: 'Guidance and paperwork support for home, business, personal and vehicle loans.',
    intro:
      'Getting a loan should not mean weeks of confusion. We help you understand your eligibility and the EMI you can comfortably afford, prepare a complete document file, and coordinate with lenders through the process.',
    offerings: [
      'Home loans and balance transfers',
      'Loans against property',
      'Business and working capital loans',
      'Personal loans',
      'Vehicle loans',
      'Project reports and documentation support',
    ],
    forWhom: ['Families buying or building a home', 'Businesses needing working capital', 'Salaried individuals', 'Self-employed professionals'],
    documents: ['PAN and Aadhaar', 'Income proof: salary slips or income tax returns', 'Bank statements (last 6–12 months)', 'Property documents (for secured loans)'],
    disclaimer: 'Loans are subject to the lender’s credit assessment, terms and conditions. Final approval, interest rates and charges are decided by the lender.',
  },
  {
    slug: 'fixed-deposits',
    title: 'Fixed Deposits',
    icon: Landmark,
    summary: 'Fixed deposit options with predictable returns, compared on rate, rating and tenure.',
    intro:
      'Fixed deposits are a simple way to earn predictable returns on savings. We help you compare deposits on interest rate, tenure, payout options and, for company deposits, the credit rating, so you understand both the return and the risk.',
    offerings: [
      'Bank and corporate fixed deposits',
      'Monthly, quarterly or cumulative interest options',
      'Senior citizen deposit options',
      'Laddering deposits across tenures',
      'Renewal and maturity tracking',
    ],
    forWhom: ['Conservative savers', 'Senior citizens seeking regular income', 'Families parking funds for a near-term goal'],
    documents: ['PAN and Aadhaar', 'Bank account details', 'Photograph', 'Nominee details'],
    disclaimer: 'Corporate fixed deposits are not covered by deposit insurance. Please check the credit rating and terms of the issuer before investing.',
  },
]

export const findService = (slug: string | undefined) => services.find((s) => s.slug === slug)
