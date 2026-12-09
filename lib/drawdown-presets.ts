// Rule presets for the drawdown calculator (/[lang]/tools/drawdown-calculator).
// Sources checked 2026-12-09:
// - FTMO 2-Step: daily loss 5% of initial capital, reset at midnight CE(S)T from the
//   day's starting balance; max loss 10% of initial, static (ftmo.com FAQ / blog).
// - FundedNext Stellar 2-Step: daily loss 5% of initial balance from the 00:00 server-time
//   balance; max loss 10% of initial, static (help.fundednext.com 8019811, 9941519).
// - Breakout 1-Step: daily loss 3% of the balance at 00:30 UTC; static max drawdown
//   Classic 6% / Pro 5% / Turbo 3% (breakoutprop.com/pricing, help center 11644066).
// - FTM Perps: 3% daily, 5% static max, 10% target (lib/firms-data.ts).
// Update this file when a firm changes its rules.

export type DailyBasis = 'initial' | 'startBalance' | 'none';
export type MaxType = 'static' | 'trailing';

export interface DrawdownPreset {
    id: string;
    label: string;
    /** firms-data slug, for the discount-code link under the result. */
    firmSlug?: string;
    dailyPct: number;
    /** 'initial': floor = start-of-day balance − dailyPct × initial capital.
     *  'startBalance': floor = start-of-day balance × (1 − dailyPct). */
    dailyBasis: DailyBasis;
    maxPct: number;
    maxType: MaxType;
    /** Profit target per phase, in % of initial capital. Empty = no target (funded). */
    targets: number[];
}

export const drawdownPresets: DrawdownPreset[] = [
    { id: 'ftmo-2step', label: 'FTMO 2-Step', firmSlug: 'ftmo', dailyPct: 5, dailyBasis: 'initial', maxPct: 10, maxType: 'static', targets: [10, 5] },
    { id: 'fundednext-stellar-2step', label: 'FundedNext Stellar 2-Step', firmSlug: 'fundednext', dailyPct: 5, dailyBasis: 'initial', maxPct: 10, maxType: 'static', targets: [8, 5] },
    { id: 'breakout-classic', label: 'Breakout 1-Step Classic', firmSlug: 'breakout', dailyPct: 3, dailyBasis: 'startBalance', maxPct: 6, maxType: 'static', targets: [10] },
    { id: 'breakout-pro', label: 'Breakout 1-Step Pro', firmSlug: 'breakout', dailyPct: 3, dailyBasis: 'startBalance', maxPct: 5, maxType: 'static', targets: [12] },
    { id: 'breakout-turbo', label: 'Breakout 1-Step Turbo', firmSlug: 'breakout', dailyPct: 3, dailyBasis: 'startBalance', maxPct: 3, maxType: 'static', targets: [9] },
    { id: 'ftm-perps', label: 'FTM Perps 1-Step', firmSlug: 'funded-trader-markets-perps', dailyPct: 3, dailyBasis: 'startBalance', maxPct: 5, maxType: 'static', targets: [10] },
];

export interface DrawdownInput {
    initial: number;
    startOfDay: number;
    equity: number;
    /** Highest end-of-day balance so far (only used for trailing max loss). */
    peak: number;
    dailyPct: number;
    dailyBasis: DailyBasis;
    maxPct: number;
    maxType: MaxType;
    targetPct: number;
    riskPerTrade: number;
}

export interface DrawdownResult {
    dailyFloor: number | null;
    maxFloor: number;
    floor: number;
    binding: 'daily' | 'max';
    roomLeft: number;
    breached: boolean;
    targetBalance: number | null;
    toTarget: number | null;
    tradesLeft: number | null;
}

export function calculateDrawdown(i: DrawdownInput): DrawdownResult {
    const dailyFloor =
        i.dailyBasis === 'none' ? null
            : i.dailyBasis === 'initial' ? i.startOfDay - (i.dailyPct / 100) * i.initial
                : i.startOfDay * (1 - i.dailyPct / 100);
    const maxBase = i.maxType === 'trailing' ? Math.max(i.initial, i.peak) : i.initial;
    let maxFloor = maxBase - (i.maxPct / 100) * i.initial;
    // Trailing drawdowns usually stop trailing once the floor reaches the initial balance.
    if (i.maxType === 'trailing') maxFloor = Math.min(maxFloor, i.initial);
    const floor = dailyFloor === null ? maxFloor : Math.max(dailyFloor, maxFloor);
    const binding = dailyFloor !== null && dailyFloor >= maxFloor ? 'daily' : 'max';
    const roomLeft = i.equity - floor;
    const targetBalance = i.targetPct > 0 ? i.initial * (1 + i.targetPct / 100) : null;
    return {
        dailyFloor,
        maxFloor,
        floor,
        binding,
        roomLeft,
        breached: roomLeft <= 0,
        targetBalance,
        toTarget: targetBalance === null ? null : Math.max(0, targetBalance - i.equity),
        tradesLeft: i.riskPerTrade > 0 && roomLeft > 0 ? Math.floor(roomLeft / i.riskPerTrade) : null,
    };
}
