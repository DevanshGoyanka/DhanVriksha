import type { LucideIcon } from 'lucide-react'
import { Banknote, ClipboardCheck, FileText, Landmark, PiggyBank, Receipt, ShieldCheck } from 'lucide-react'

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
    slug: 'income-tax',
    title: 'Income Tax',
    icon: FileText,
    summary: 'Accurate return filing, tax planning and help with notices for individuals and businesses.',
    intro:
      'Filing your income tax return correctly and on time keeps you compliant and avoids interest and penalties. We prepare and file your return after checking it against your Form 16, AIS, TIS and Form 26AS, and we explain every figure before it is filed.',
    offerings: [
      'Income tax return filing for salaried individuals, professionals and businesses',
      'Tax planning and choosing between the old and new tax regimes',
      'Advance tax computation and reminders',
      'TDS returns and TDS compliance',
      'Responses to income tax notices and rectification requests',
      'Capital gains computation for shares, mutual funds and property',
    ],
    forWhom: ['Salaried employees and pensioners', 'Doctors, consultants and other professionals', 'Traders, shopkeepers and small businesses', 'NRIs with income in India'],
    documents: ['PAN and Aadhaar', 'Form 16 / salary slips', 'Bank statements and interest certificates', 'Investment and deduction proofs', 'Previous year return (if available)'],
  },
  {
    slug: 'gst',
    title: 'GST',
    icon: Receipt,
    summary: 'GST registration, monthly and quarterly returns, reconciliation and notice support.',
    intro:
      'GST compliance needs regular, careful attention. We handle your registration and returns, reconcile your purchases with the GST portal so you claim the input tax credit you are entitled to, and keep you informed of due dates.',
    offerings: [
      'New GST registration, amendments and cancellation',
      'GSTR-1 and GSTR-3B return filing',
      'Annual return (GSTR-9) and reconciliation',
      'Input tax credit reconciliation with GSTR-2B',
      'E-way bill and e-invoice guidance',
      'Replies to GST notices',
    ],
    forWhom: ['Traders and retailers', 'Manufacturers', 'Service providers and freelancers', 'Businesses starting out and needing registration'],
    documents: ['PAN and Aadhaar of the proprietor / partners / directors', 'Proof of business address', 'Bank account details', 'Sales and purchase invoices'],
  },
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
  {
    slug: 'audit',
    title: 'Audit',
    icon: ClipboardCheck,
    summary: 'Books finalisation and audit support so your accounts are accurate, complete and compliant.',
    intro:
      'Well-kept accounts make audits smooth and decisions easier. We help businesses keep their books up to date, finalise accounts at year end and prepare the records and schedules needed for audits.',
    offerings: [
      'Bookkeeping and accounts finalisation',
      'Tax audit support',
      'Statutory audit support',
      'Internal and stock audit',
      'Preparation of financial statements',
    ],
    forWhom: ['Proprietorships and partnership firms', 'Private limited companies', 'Trusts and societies'],
    documents: ['Books of accounts / Tally data', 'Bank statements', 'Sales and purchase registers', 'GST and TDS returns filed during the year'],
  },
]

export const findService = (slug: string | undefined) => services.find((s) => s.slug === slug)
