// English discount-code landing pages (/en/discount-code/<slug>).
// Built for the searches Search Console shows us ("funderpro discount code",
// "instantfunding coupon code", "ftmo futures discount", ...).
// Offers, codes and prices come from lib/firms-data.ts; only evergreen text lives here.
import type { PropFirm } from '@/lib/firms-data';
import { cheapest, type DiscountFaq, type DiscountPageContent } from '@/lib/discount-pages';

const commonFaqsEn = (firm: PropFirm): DiscountFaq[] => [
    {
        q: `Can I combine the code with another ${firm.name} promotion?`,
        a: 'Usually not: firms accept one code per order. If the firm\'s website shows a bigger promotion than our code, use the bigger one. We update the offer on this page every day.',
    },
    {
        q: 'Does ProFirmsHub earn anything if I use the link or the code?',
        a: `Yes, we receive an affiliate commission from ${firm.name} at no extra cost to you. You pay the same price or less than without our link.`,
    },
];

const sameThing = (firm: PropFirm): DiscountFaq => ({
    q: `Is it a ${firm.name} discount code, coupon code or promo code?`,
    a: `They are the same thing. ${firm.name} has one field at checkout for a code; whatever it is called, enter ${firm.coupon} there.`,
});

const codeNotWorking = (firm: PropFirm): DiscountFaq => ({
    q: `What if the code ${firm.coupon} does not work?`,
    a: 'Check that there are no spaces before or after the code and that you typed it exactly as shown. If it still fails, write to us through the contact page and we will check it the same day.',
});

const priceFaq = (firm: PropFirm, unit = ''): DiscountFaq => {
    const low = cheapest(firm);
    return {
        q: `How much does ${firm.name} cost?`,
        a: low
            ? `It depends on the account size. The smallest account, ${low.size}, costs ${low.price}${unit}. All prices are in the table above, in US dollars.`
            : 'It depends on the account size. See the price table above.',
    };
};

export const discountPagesEn: DiscountPageContent[] = [
    {
        slug: 'funderpro',
        intro: (firm, offer) => [
            `Our FunderPro discount code is ${firm.coupon}. Enter it at checkout to get ${offer} on your FunderPro challenge.`,
            `FunderPro is a forex and CFD prop firm with a ${firm.profitSplit} profit split, a ${firm.maxDD} maximum loss and trading on ${firm.platforms.join(', ')}.`,
            'The discount only applies when the code is entered at checkout. Without it you pay the full price.',
        ],
        steps: (firm) => [
            `Copy the code ${firm.coupon} with the button above.`,
            'Click "Go to FunderPro" and choose your challenge and account size.',
            `At checkout, paste ${firm.coupon} into the discount code field and apply it.`,
            'Check that the price dropped before you pay.',
        ],
        faqs: (firm, offer) => [
            {
                q: 'Is the FunderPro discount code still working?',
                a: `Yes. We check FunderPro's offers every day and update this page. Current offer: ${offer} with code ${firm.coupon}.`,
            },
            sameThing(firm),
            codeNotWorking(firm),
            priceFaq(firm),
            {
                q: 'Can US traders join FunderPro?',
                a: firm.features.usaAccepted
                    ? 'Yes, FunderPro accepts traders from the USA.'
                    : 'No, FunderPro does not accept traders from the USA. US traders can look at InstantFunding or Funded Futures Network, which accept US residents.',
            },
            ...commonFaqsEn(firm),
        ],
    },
    {
        slug: 'instantfunding',
        intro: (firm, offer) => [
            `Our InstantFunding coupon code is ${firm.coupon}. Enter it at checkout to get ${offer}.`,
            /Pro\s*&\s*Lite/i.test(firm.offer)
                ? 'The current offer applies to the Pro and Lite challenges. Other programs may not be eligible: the checkout always shows the final price before you pay.'
                : 'The checkout always shows the final price before you pay, so you can see the discount applied.',
            `InstantFunding is a forex prop firm${firm.features.usaAccepted ? ' that accepts US traders' : ''}, with trading on ${firm.platforms.join(', ')} and a ${firm.profitSplit} profit split.`,
        ],
        steps: (firm) => [
            `Copy the code ${firm.coupon} with the button above.`,
            'Click "Go to InstantFunding" and choose the challenge and account size.',
            `At checkout, enter ${firm.coupon} in the coupon field and apply it.`,
            'Check the discounted price before you pay.',
        ],
        faqs: (firm) => [
            {
                q: 'Which InstantFunding challenges does the code work on?',
                a: /Pro\s*&\s*Lite/i.test(firm.offer)
                    ? 'The current offer is for the Pro and Lite challenges. If a program is not eligible, the checkout will show the full price.'
                    : 'It depends on the current offer. The checkout shows whether the discount is applied before you pay.',
            },
            {
                q: 'Does InstantFunding accept US traders?',
                a: firm.features.usaAccepted
                    ? 'Yes, InstantFunding accepts traders from the USA.'
                    : 'No, InstantFunding does not accept traders from the USA.',
            },
            sameThing(firm),
            codeNotWorking(firm),
            priceFaq(firm),
            ...commonFaqsEn(firm),
        ],
    },
    {
        slug: 'ftmo-futures',
        intro: (firm, offer) => [
            'FTMO Futures does not use discount codes. There is no coupon field at checkout: discounts only appear during official FTMO promotions and are applied automatically. A website promising a "secret FTMO Futures code" is misleading you.',
            `The offer we see right now: ${offer}. Go to FTMO Futures through the button on this page: if a promotion is running, the reduced price shows up at checkout without entering anything.`,
            `FTMO Futures is FTMO's program for futures traders: a monthly subscription, an end-of-day trailing drawdown and a ${firm.profitSplit} payout ratio once funded.`,
        ],
        steps: () => [
            'Click "Go to FTMO Futures" on this page.',
            'Choose the plan and the account size.',
            'Check the price in the cart: if a promotion is running, the discount is already applied.',
            'Complete your details and pay.',
        ],
        faqs: (firm, offer) => [
            {
                q: 'Is there an FTMO Futures discount code?',
                a: 'Not in the classic sense. FTMO Futures has no coupon field at checkout. Discounts only come from official FTMO promotions and are applied automatically. This page always says whether a promotion is running.',
            },
            {
                q: 'When does FTMO Futures have discounts?',
                a: `Occasionally, around events such as Black Friday, Cyber Monday or the holidays. The offer we see right now: ${offer}.`,
            },
            priceFaq(firm, ' (monthly subscription)'),
            {
                q: 'What is an end-of-day trailing drawdown?',
                a: 'The drawdown limit is updated once a day, at the close, based on your end-of-day balance. Temporary losses during the day do not move it, which many traders find easier to manage than an intraday trailing drawdown.',
            },
            {
                q: 'Can US traders join FTMO Futures?',
                a: firm.features.usaAccepted
                    ? 'Yes, FTMO Futures accepts US traders.'
                    : 'Not according to our data. US futures traders can look at Funded Futures Network, which accepts US residents.',
            },
            ...commonFaqsEn(firm),
        ],
    },
    {
        slug: 'ftmo',
        intro: (firm, offer) => [
            'FTMO does not use classic discount codes. There is no coupon field at checkout: FTMO discounts only appear during promotions and are applied automatically in the cart. A website promising a "secret FTMO code" is misleading you.',
            `The offer we see right now: ${offer}. Go to FTMO through the button on this page: if a promotion is running, the reduced price shows up at checkout without entering anything.`,
            `FTMO is the best-known prop trading firm in Europe, based in the Czech Republic. The challenge has two steps, a ${firm.profitSplit} profit split and a ${firm.maxDD} maximum loss, on ${firm.platforms.join(', ')}.`,
        ],
        steps: () => [
            'Click "Go to FTMO" on this page.',
            'Choose the FTMO Challenge and the account size.',
            'Check the price in the cart: if a promotion is running, the discount is already applied.',
            'Complete your details and pay.',
        ],
        faqs: (firm, offer) => [
            {
                q: 'Is there an FTMO discount code?',
                a: 'Not in the classic sense. FTMO has no coupon field at checkout. Discounts only come from official FTMO promotions and are applied automatically. This page always says whether a promotion is running.',
            },
            {
                q: 'When does FTMO have discounts?',
                a: `Occasionally, around events such as Black Friday, Cyber Monday or the holidays. The offer we see right now: ${offer}.`,
            },
            priceFaq(firm),
            {
                q: 'Can US traders join FTMO?',
                a: firm.features.usaAccepted
                    ? 'Yes, FTMO accepts US traders.'
                    : 'Not according to our data. US traders can look at InstantFunding, which accepts US residents.',
            },
            ...commonFaqsEn(firm),
        ],
    },
    {
        slug: 'fundednext',
        intro: (firm, offer) => [
            `Our FundedNext discount code is ${firm.coupon}. Enter it at checkout, in the discount code field, to get ${offer}.`,
            `FundedNext is one of the largest prop trading firms in the world, with a two-step challenge, a ${firm.profitSplit} profit split and trading on ${firm.platforms.join(', ')}.`,
            'The discount only applies when the code is entered at checkout. Without it you pay the full price.',
        ],
        steps: (firm) => [
            `Copy the code ${firm.coupon} with the button above.`,
            'Click "Go to FundedNext" and choose the challenge type and account size.',
            `At checkout, paste ${firm.coupon} into the discount code field and click "Apply".`,
            'Check that the price dropped before you pay.',
        ],
        faqs: (firm) => [
            codeNotWorking(firm),
            sameThing(firm),
            {
                q: 'Which platforms does FundedNext offer?',
                a: `Currently: ${firm.platforms.join(', ')}. You choose the platform when you buy the challenge.`,
            },
            priceFaq(firm),
            ...commonFaqsEn(firm),
        ],
    },
    {
        slug: 'funded-futures-network',
        intro: (firm, offer) => [
            `Our Funded Futures Network (FFN) discount code is ${firm.coupon}. The offer we see right now: ${offer}.`,
            `FFN is a futures prop firm (US index, commodity and currency futures on CME). The profit split is ${firm.profitSplit} and the drawdown is end-of-day (EOD), which is easier to respect than a drawdown that follows every trade.`,
            `Trading platforms: ${firm.platforms.join(', ')}.`,
        ],
        steps: (firm) => [
            `Copy the code ${firm.coupon} with the button above.`,
            'Click "Go to Funded Futures Network" and create your account.',
            'Choose the evaluation type and account size.',
            `At checkout, enter ${firm.coupon} and check the discounted price before you pay.`,
        ],
        faqs: (firm, offer) => [
            ...(/BOGO/i.test(firm.offer)
                ? [{
                    q: 'What does BOGO mean at Funded Futures Network?',
                    a: `"Buy One Get One": you buy one evaluation account and get a second one free, under FFN's promotion terms. Current offer: ${offer}.`,
                }]
                : []),
            {
                q: 'What is an EOD drawdown?',
                a: 'An End of Day drawdown is calculated once a day, at the session close. Temporary losses during the day do not close your account if you are within the limit at the end of the day.',
            },
            {
                q: 'Does FFN accept US traders?',
                a: firm.features.usaAccepted
                    ? 'Yes, Funded Futures Network accepts US traders, as well as international traders.'
                    : 'No, Funded Futures Network does not accept US traders.',
            },
            {
                q: 'Which rules should I watch out for?',
                a: firm.cons.en.join('. ') + '.',
            },
            ...commonFaqsEn(firm),
        ],
    },
    {
        slug: 'funded-trader-markets',
        intro: (firm, offer) => [
            `Funded Trader Markets (FTM) does not need a discount code right now. The offer we see today, ${offer}, is applied automatically at checkout when you go through the button on this page.`,
            `FTM is a forex prop firm with 1-Step (Nitro), 2-Step (Plus) and Instant programs. You trade forex, commodities, indices and crypto on ${firm.platforms.join(', ')}, with up to 1:100 leverage, news trading allowed and no time limit.`,
            'Check the price in the cart before you pay: it already includes the discount.',
        ],
        steps: () => [
            'Click "Go to Funded Trader Markets" on this page.',
            'Choose the program (1-Step, 2-Step or Instant) and the account size.',
            'Check the price in the cart: the discount is already applied.',
            'Complete your details and pay.',
        ],
        faqs: (firm, offer) => [
            {
                q: 'Is there a Funded Trader Markets discount code?',
                a: `Not at the moment: the current offer (${offer}) is applied automatically, without a code. If FTM switches to codes, this page will show the code.`,
            },
            priceFaq(firm),
            {
                q: 'How do FTM payouts work?',
                a: `Payouts are on demand, paid in crypto or via Rise, with a profit split of ${firm.profitSplit.toLowerCase()}.`,
            },
            {
                q: 'Which rules should I watch out for?',
                a: firm.cons.en.join('. ') + '.',
            },
            {
                q: 'Does FTM have a perpetuals program?',
                a: 'Yes, FTM Perps (FTM ∞) is a separate program for crypto, stock and index perpetuals on FTM Terminal. You can find it in the perpetuals section of ProFirmsHub.',
            },
            ...commonFaqsEn(firm),
        ],
    },
    {
        slug: 'vest-markets',
        intro: (firm, offer) => [
            `Our Vest Markets referral code is ${firm.coupon}. It gives you ${offer} on your funded account, and you can also join through the button on this page.`,
            'Vest Markets is a perpetuals prop firm from Vest Labs. There is no evaluation: you buy an instant funded account and trade crypto, stock and commodity perpetuals 24/7 on the Vest web terminal.',
            `The fee equals the account's max drawdown (${firm.maxDD}), the profit split goes ${firm.profitSplit.toLowerCase()} and profits are paid in USDC to your wallet.`,
        ],
        steps: (firm) => [
            `Copy the code ${firm.coupon} with the button above.`,
            'Click "Go to Vest Markets" and connect or create your wallet.',
            'Choose the account size.',
            `Enter ${firm.coupon} as your referral code if asked and check the price before you pay.`,
        ],
        faqs: (firm, offer) => [
            {
                q: 'Is the Vest Markets code still working?',
                a: `Yes. We check it every day. Current offer: ${offer} with code ${firm.coupon}.`,
            },
            {
                q: 'Is there an evaluation at Vest Markets?',
                a: 'No. Vest Markets sells instant funded accounts: you start trading the funded account right away, with no challenge to pass.',
            },
            priceFaq(firm),
            {
                q: 'Which rules should I watch out for?',
                a: firm.cons.en.join('. ') + '.',
            },
            ...commonFaqsEn(firm),
        ],
    },
    {
        slug: 'breakout',
        intro: (firm, offer) => [
            `Breakout does not use a public discount code. Through our link you get ${offer.replace(/\s*\(first evaluation\)/i, '')} on your first evaluation, applied automatically at checkout.`,
            'Breakout is a crypto-native prop firm owned by Kraken. You pay a one-time fee for a 1-Step evaluation (Turbo, Pro or Classic) and trade 63 perpetual markets 24/7: BTC, ETH, SOL, the Nasdaq 100, the S&P 500, gold and oil.',
            `Rules: 3% daily loss, 3-6% static max drawdown depending on the plan, no time limit and no minimum trading days. Profit split ${firm.profitSplit}, with payouts on demand in USDC.`,
        ],
        steps: () => [
            'Click "Go to Breakout" on this page.',
            'Choose the plan (Turbo, Pro or Classic) and the account size.',
            'Check the price at checkout: the first-evaluation discount is applied there.',
            'Pay and start trading on the Breakout terminal.',
        ],
        faqs: (firm, offer) => [
            {
                q: 'Is there a Breakout discount code?',
                a: `There is no public code field to fill in for our offer. Going through our link gives you ${offer}, applied automatically at checkout. Codes you see on other websites are often expired.`,
            },
            {
                q: 'What is the difference between Turbo, Pro and Classic?',
                a: 'Turbo is the cheapest with the tightest drawdown (3% static, 9% target). Pro is the middle plan (5% static, 12% target). Classic costs the most but gives the widest drawdown (6% static, 10% target). All three have one phase and a 3% daily loss limit.',
            },
            priceFaq(firm, ' (1-Step Pro; Turbo starts lower)'),
            {
                q: 'How do Breakout payouts work?',
                a: 'Once funded, you can withdraw any time, 24/7, in USDC. The minimum is $50 after the split. The default split is 80%; you can upgrade to 90% at checkout.',
            },
            {
                q: 'Is Breakout owned by Kraken?',
                a: 'Yes, Kraken acquired Breakout in 2025. The evaluation is still simulated trading and the fee is not refunded if you fail.',
            },
            ...commonFaqsEn(firm),
        ],
    },
];
