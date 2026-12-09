// "X vs Y" comparison pages: /en/compare/[pair]
// Rules below were checked on the firms' official sites on 2026-12-09:
// - FTMO 2-Step: ftmo.com/en/trading-objectives (#2-step), ftmo.com/en/2-step-challenge,
//   ftmo.com/en/faq/how-do-i-withdraw-my-profits, ftmo.com/en/reward-growth-and-scaling-plan
// - FundedNext Stellar 2-Step: fundednext.com/cfds (challenge + funded rules),
//   help.fundednext.com (daily loss basis, see lib/drawdown-presets.ts)
// - FunderPro Classic 2-Phase: funderpro.com (product table: Phase 1, Phase 2, Funded)
// Prices, offers, codes and platforms are NOT stored here: the page reads them from
// lib/firms-data.ts, which the daily offer routine keeps up to date.
// Update this file when a firm changes its rules.

export interface ProgramRules {
    firmSlug: string;
    program: string;
    profitTarget: string;
    dailyLoss: string;
    maxLoss: string;
    minDays: string;
    timeLimit: string;
    split: string;
    rewards: string;
    feeRefund: string;
    extras: string[];
}

export interface Comparison {
    slug: string;
    checked: string;
    a: ProgramRules;
    b: ProgramRules;
    /** Account sizes to compare prices at (both firms sell them). */
    sizes: number[];
    intro: string;
    differences: string[];
    fitA: string;
    fitB: string;
    faqs: { q: string; a: string }[];
}

const ftmo2Step: ProgramRules = {
    firmSlug: 'ftmo',
    program: '2-Step FTMO Challenge',
    profitTarget: '10% (Challenge) + 5% (Verification)',
    dailyLoss: '5% of initial capital, counted from the 00:00 CE(S)T balance',
    maxLoss: '10% of initial capital, static',
    minDays: '4 trading days in each phase',
    timeLimit: 'Unlimited',
    split: '80%, raised to 90% through the Scaling Plan or Premium Programme',
    rewards: 'First reward can be requested from day 14 after your first trade on the FTMO Account',
    feeRefund: 'Yes, 100%',
    extras: [
        'Scaling Plan: +25% account balance every 4 months (needs at least 2 processed rewards in that period)',
        'Free trial available',
    ],
};

const fundedNextStellar2Step: ProgramRules = {
    firmSlug: 'fundednext',
    program: 'Stellar 2-Step',
    profitTarget: '8% (Phase 1) + 5% (Phase 2)',
    dailyLoss: '5% of initial balance, counted from the 00:00 server-time balance',
    maxLoss: '10% of initial balance, static',
    minDays: '5 trading days',
    timeLimit: 'Unlimited',
    split: '80%, up to 95% with the paid Lifetime Reward add-on',
    rewards: 'First reward 21 days after you start trading the funded account, then every 14 days',
    feeRefund: 'Yes, with your first reward',
    extras: [
        '15% performance reward on the profit you make during the challenge',
        'Funded account: a 3% maximum risk rule applies at any time',
    ],
};

const funderProClassic: ProgramRules = {
    firmSlug: 'funderpro',
    program: 'Classic 2-Phase',
    profitTarget: '10% (Phase 1) + 5% (Phase 2)',
    dailyLoss: '5%, balance-based, reset at the start of each trading day',
    maxLoss: '10%, no trailing',
    minDays: '4 trading days in each phase',
    timeLimit: 'Unlimited',
    split: '80% on the Classic funded account',
    rewards: 'Bi-weekly on Classic (the Pro 2-Phase plan offers daily or weekly rewards)',
    feeRefund: 'Yes, with your first reward',
    extras: [
        'No consistency rule on Classic',
        'Weekend holding needs an add-on on Classic',
    ],
};

export const comparisons: Comparison[] = [
    {
        slug: 'ftmo-vs-fundednext',
        checked: '2026-12-09',
        a: ftmo2Step,
        b: fundedNextStellar2Step,
        sizes: [25000, 50000],
        intro: 'FTMO and FundedNext are two of the most popular forex prop firms, and their flagship two-phase challenges look alike: the same 5% daily loss limit and the same 10% static maximum loss. The differences are in the profit targets, the minimum trading days, how fast you can request your first reward and what each firm adds on top.',
        differences: [
            'Profit target: FundedNext asks for 8% in Phase 1, FTMO for 10%. Both ask for 5% in the second phase.',
            'Loss limits: identical on paper, 5% daily and 10% static maximum loss, both measured against your initial balance.',
            'Minimum trading days: 4 per phase at FTMO, 5 at FundedNext.',
            'First reward: FTMO lets you request it from day 14 after your first funded trade; FundedNext pays the first reward after 21 days and then every 14 days.',
            'Profit split: 80% at both by default. FTMO raises it to 90% through its Scaling Plan; FundedNext offers up to 95% as a paid add-on.',
            'Extras: FundedNext pays a 15% reward on challenge-phase profits; FTMO grows your account by 25% every 4 months if you meet the Scaling Plan conditions.',
        ],
        fitA: 'FTMO fits traders who put track record first (it has run challenges since 2015) and want a free scaling path to a 90% split and a larger account.',
        fitB: 'FundedNext fits traders who want a lower Phase 1 target, a cheaper entry account and a reward on the profit they make during the challenge.',
        faqs: [
            {
                q: 'Is FundedNext easier to pass than FTMO?',
                a: 'The Phase 1 target is lower at FundedNext (8% instead of 10%) while the loss limits are the same, so the numbers are friendlier. FundedNext requires 5 minimum trading days instead of 4. Whether you pass depends on your trading, not on the firm.',
            },
            {
                q: 'Which firm pays the first reward sooner?',
                a: 'At FTMO you can request your first reward from day 14 after your first trade on the FTMO Account. At FundedNext the first reward on the Stellar 2-Step comes 21 days after you start trading the funded account, then every 14 days.',
            },
            {
                q: 'Which one is cheaper, FTMO or FundedNext?',
                a: 'It depends on the account size and on the promotions running that day. The price table on this page uses the prices from our daily offer check. FundedNext also has a code field at checkout, while FTMO applies its promotions automatically.',
            },
            {
                q: 'Can I use a discount code at FTMO?',
                a: 'FTMO has no coupon field. When FTMO runs a promotion, the discount is applied automatically in the cart. FundedNext has a code field at checkout.',
            },
        ],
    },
    {
        slug: 'ftmo-vs-funderpro',
        checked: '2026-12-09',
        a: ftmo2Step,
        b: funderProClassic,
        sizes: [25000, 50000, 100000, 200000],
        intro: 'FTMO\'s 2-Step Challenge and FunderPro\'s Classic 2-Phase follow the same template: a 10% target, then 5%, with a 5% daily loss limit, a 10% maximum loss and 4 minimum trading days per phase. What sets them apart is how often you get paid, the platforms and the price after discounts.',
        differences: [
            'Targets and minimum days: identical, 10% + 5% with 4 trading days in each phase.',
            'Loss limits: 5% daily and 10% maximum at both, with no trailing drawdown.',
            'Rewards: FTMO lets you request the first reward from day 14 after your first funded trade; FunderPro Classic pays bi-weekly, and its Pro 2-Phase plan offers daily or weekly rewards.',
            'Profit split: 80% at both by default. FTMO raises it to 90% through its Scaling Plan.',
            'Discount: FunderPro takes a coupon code at checkout; FTMO applies its promotions automatically in the cart.',
        ],
        fitA: 'FTMO fits traders who want the longest-running brand in prop trading and a free scaling path to a 90% split.',
        fitB: 'FunderPro fits traders who want a coupon on top of the list price, TradeLocker, or faster reward cycles through the Pro plan.',
        faqs: [
            {
                q: 'Are the FTMO and FunderPro challenges the same?',
                a: 'The core rules match: 10% then 5% profit targets, 5% daily loss, 10% maximum loss and 4 minimum trading days per phase. The differences are rewards, platforms, extras and price.',
            },
            {
                q: 'Which firm pays more often?',
                a: 'FunderPro Classic pays bi-weekly and the Pro 2-Phase plan offers daily or weekly rewards. At FTMO the first reward can be requested from day 14 after your first trade on the FTMO Account.',
            },
            {
                q: 'Which one is cheaper, FTMO or FunderPro?',
                a: 'It depends on the account size and on the promotions running that day. The price table on this page uses the prices from our daily offer check, and the FunderPro code is applied on top of the list price at checkout.',
            },
            {
                q: 'Can I use a discount code at both?',
                a: 'FunderPro has a coupon field at checkout. FTMO does not: its promotions are applied automatically in the cart.',
            },
        ],
    },
];

export function getComparison(slug: string): Comparison | undefined {
    return comparisons.find((c) => c.slug === slug);
}

/** Comparison pages that include a firm, for links from its review page. */
export function comparisonsForFirm(firmSlug: string): Comparison[] {
    return comparisons.filter((c) => c.a.firmSlug === firmSlug || c.b.firmSlug === firmSlug);
}
