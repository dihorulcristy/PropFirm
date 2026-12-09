'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { calculateDrawdown, drawdownPresets, type DailyBasis, type MaxType } from '@/lib/drawdown-presets';

export type CalcLang = 'en' | 'ro';

const ui = {
    en: {
        rules: 'Firm and program',
        custom: 'Custom rules',
        phase: 'Phase',
        phaseN: (n: number) => `Phase ${n}`,
        funded: 'Funded (no target)',
        initial: 'Account size ($)',
        startOfDay: 'Balance at the start of today ($)',
        equity: 'Current equity, open trades included ($)',
        peak: 'Highest balance so far ($)',
        risk: 'Risk per trade ($, optional)',
        dailyPct: 'Daily loss limit (%)',
        dailyBasis: 'Daily limit calculated on',
        basisInitial: 'initial account size',
        basisStart: "today's starting balance",
        basisNone: 'no daily limit',
        maxPct: 'Max loss (%)',
        maxType: 'Max loss type',
        static: 'static',
        trailing: 'trailing',
        targetPct: 'Profit target (%)',
        result: 'Your limits right now',
        dailyFloor: 'Daily loss floor',
        maxFloor: 'Max loss floor',
        floor: 'Equity must stay above',
        binding: (which: 'daily' | 'max') => (which === 'daily' ? 'The daily limit is the one closer to you today.' : 'The max loss limit is the one closer to you.'),
        roomLeft: 'You can still lose today',
        breached: 'Your equity is at or below the floor: under these rules the account would already be breached.',
        target: 'Profit target balance',
        toTarget: 'Left to the target',
        tradesLeft: (n: number) => `That is ${n} losing trade${n === 1 ? '' : 's'} at your risk per trade before you hit the floor.`,
        none: 'none',
        code: (label: string) => `${label} discount code`,
        note: 'The calculator follows the rules published by each firm (checked December 2026). Firms change rules: always check the official rules in your dashboard. This is a planning tool, not trading advice.',
    },
    ro: {
        rules: 'Firmă și program',
        custom: 'Reguli personalizate',
        phase: 'Etapa',
        phaseN: (n: number) => `Etapa ${n}`,
        funded: 'Cont finanțat (fără țintă)',
        initial: 'Mărimea contului ($)',
        startOfDay: 'Soldul la începutul zilei ($)',
        equity: 'Equity acum, cu pozițiile deschise ($)',
        peak: 'Cel mai mare sold de până acum ($)',
        risk: 'Risc pe tranzacție ($, opțional)',
        dailyPct: 'Limita de pierdere zilnică (%)',
        dailyBasis: 'Limita zilnică se calculează din',
        basisInitial: 'mărimea inițială a contului',
        basisStart: 'soldul de la începutul zilei',
        basisNone: 'fără limită zilnică',
        maxPct: 'Pierdere maximă (%)',
        maxType: 'Tipul pierderii maxime',
        static: 'statică',
        trailing: 'trailing',
        targetPct: 'Ținta de profit (%)',
        result: 'Limitele tale acum',
        dailyFloor: 'Pragul zilnic',
        maxFloor: 'Pragul de pierdere maximă',
        floor: 'Equity trebuie să rămână peste',
        binding: (which: 'daily' | 'max') => (which === 'daily' ? 'Azi te limitează mai mult regula zilnică.' : 'Te limitează mai mult regula de pierdere maximă.'),
        roomLeft: 'Mai poți pierde azi',
        breached: 'Equity e la sau sub prag: după aceste reguli contul ar fi deja pierdut.',
        target: 'Soldul țintă',
        toTarget: 'Mai ai până la țintă',
        tradesLeft: (n: number) => `Adică ${n} ${n === 1 ? 'tranzacție pierzătoare' : 'tranzacții pierzătoare'} la riscul tău pe tranzacție până atingi pragul.`,
        none: 'nu există',
        code: (label: string) => `Cod reducere ${label}`,
        note: 'Calculatorul folosește regulile publicate de fiecare firmă (verificate în decembrie 2026). Firmele își mai schimbă regulile: verifică mereu regulile oficiale din contul tău. Este un instrument de planificare, nu un sfat de tranzacționare.',
    },
} as const;

const money = (n: number) => `$${n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

function NumberField({ label, value, onChange }: { label: string; value: number; onChange: (v: number) => void }) {
    return (
        <label className="block">
            <span className="text-sm text-slate-400">{label}</span>
            <input
                type="number"
                inputMode="decimal"
                min={0}
                step="any"
                value={Number.isFinite(value) ? value : ''}
                onChange={(e) => onChange(parseFloat(e.target.value))}
                className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-white focus:border-emerald-500 focus:outline-none"
            />
        </label>
    );
}

export default function DrawdownCalculator({ lang, discountLinks }: { lang: CalcLang; discountLinks: Record<string, string | null> }) {
    const t = ui[lang];
    const [presetId, setPresetId] = useState(drawdownPresets[0].id);
    const preset = drawdownPresets.find((p) => p.id === presetId);

    const [initial, setInitial] = useState(100000);
    const [startOfDay, setStartOfDay] = useState(100000);
    const [equity, setEquity] = useState(98500);
    const [peak, setPeak] = useState(100000);
    const [risk, setRisk] = useState(500);
    const [phase, setPhase] = useState(0);

    const [customDaily, setCustomDaily] = useState(5);
    const [customBasis, setCustomBasis] = useState<DailyBasis>('initial');
    const [customMax, setCustomMax] = useState(10);
    const [customMaxType, setCustomMaxType] = useState<MaxType>('static');
    const [customTarget, setCustomTarget] = useState(10);

    const rules = preset
        ? {
            dailyPct: preset.dailyPct,
            dailyBasis: preset.dailyBasis,
            maxPct: preset.maxPct,
            maxType: preset.maxType,
            targetPct: phase < preset.targets.length ? preset.targets[phase] : 0,
        }
        : { dailyPct: customDaily, dailyBasis: customBasis, maxPct: customMax, maxType: customMaxType, targetPct: customTarget };

    const r = useMemo(
        () => calculateDrawdown({ initial, startOfDay, equity, peak, riskPerTrade: risk || 0, ...rules }),
        // eslint-disable-next-line react-hooks/exhaustive-deps
        [initial, startOfDay, equity, peak, risk, rules.dailyPct, rules.dailyBasis, rules.maxPct, rules.maxType, rules.targetPct],
    );
    const valid = [initial, startOfDay, equity].every((n) => Number.isFinite(n) && n > 0);
    const link = preset?.firmSlug ? discountLinks[preset.firmSlug] : null;

    return (
        <div className="grid gap-6 lg:grid-cols-2">
            <div className="space-y-4 rounded-2xl border border-slate-800 bg-slate-950 p-5">
                <label className="block">
                    <span className="text-sm text-slate-400">{t.rules}</span>
                    <select
                        value={presetId}
                        onChange={(e) => { setPresetId(e.target.value); setPhase(0); }}
                        className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-white focus:border-emerald-500 focus:outline-none"
                    >
                        {drawdownPresets.map((p) => <option key={p.id} value={p.id}>{p.label}</option>)}
                        <option value="custom">{t.custom}</option>
                    </select>
                </label>

                {preset && (
                    <label className="block">
                        <span className="text-sm text-slate-400">{t.phase}</span>
                        <select
                            value={phase}
                            onChange={(e) => setPhase(Number(e.target.value))}
                            className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-white focus:border-emerald-500 focus:outline-none"
                        >
                            {preset.targets.map((pct, i) => <option key={i} value={i}>{t.phaseN(i + 1)} ({pct}%)</option>)}
                            <option value={preset.targets.length}>{t.funded}</option>
                        </select>
                    </label>
                )}

                {!preset && (
                    <div className="grid gap-4 sm:grid-cols-2">
                        <NumberField label={t.dailyPct} value={customDaily} onChange={setCustomDaily} />
                        <label className="block">
                            <span className="text-sm text-slate-400">{t.dailyBasis}</span>
                            <select value={customBasis} onChange={(e) => setCustomBasis(e.target.value as DailyBasis)} className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-white">
                                <option value="initial">{t.basisInitial}</option>
                                <option value="startBalance">{t.basisStart}</option>
                                <option value="none">{t.basisNone}</option>
                            </select>
                        </label>
                        <NumberField label={t.maxPct} value={customMax} onChange={setCustomMax} />
                        <label className="block">
                            <span className="text-sm text-slate-400">{t.maxType}</span>
                            <select value={customMaxType} onChange={(e) => setCustomMaxType(e.target.value as MaxType)} className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-white">
                                <option value="static">{t.static}</option>
                                <option value="trailing">{t.trailing}</option>
                            </select>
                        </label>
                        <NumberField label={t.targetPct} value={customTarget} onChange={setCustomTarget} />
                    </div>
                )}

                <div className="grid gap-4 sm:grid-cols-2">
                    <NumberField label={t.initial} value={initial} onChange={setInitial} />
                    <NumberField label={t.startOfDay} value={startOfDay} onChange={setStartOfDay} />
                    <NumberField label={t.equity} value={equity} onChange={setEquity} />
                    {rules.maxType === 'trailing' && <NumberField label={t.peak} value={peak} onChange={setPeak} />}
                    <NumberField label={t.risk} value={risk} onChange={setRisk} />
                </div>
            </div>

            <div className="rounded-2xl border border-emerald-500/30 bg-emerald-950/20 p-5" aria-live="polite">
                <h2 className="mb-4 text-lg font-bold text-white">{t.result}</h2>
                {valid && (
                    <>
                        <div className="mb-4 rounded-xl bg-black/40 p-4">
                            <div className="text-sm text-slate-400">{t.roomLeft}</div>
                            <div className={`text-3xl font-bold ${r.breached ? 'text-red-400' : 'text-emerald-400'}`}>{money(Math.max(0, r.roomLeft))}</div>
                            {r.breached
                                ? <p className="mt-2 text-sm text-red-300">{t.breached}</p>
                                : r.tradesLeft !== null && <p className="mt-2 text-sm text-slate-300">{t.tradesLeft(r.tradesLeft)}</p>}
                        </div>
                        <dl className="space-y-2 text-sm">
                            <div className="flex justify-between gap-4"><dt className="text-slate-400">{t.floor}</dt><dd className="font-semibold text-white">{money(r.floor)}</dd></div>
                            <div className="flex justify-between gap-4"><dt className="text-slate-400">{t.dailyFloor}</dt><dd className="text-white">{r.dailyFloor === null ? t.none : money(r.dailyFloor)}</dd></div>
                            <div className="flex justify-between gap-4"><dt className="text-slate-400">{t.maxFloor}</dt><dd className="text-white">{money(r.maxFloor)}</dd></div>
                            {r.targetBalance !== null && r.toTarget !== null && (
                                <>
                                    <div className="flex justify-between gap-4"><dt className="text-slate-400">{t.target}</dt><dd className="text-white">{money(r.targetBalance)}</dd></div>
                                    <div className="flex justify-between gap-4"><dt className="text-slate-400">{t.toTarget}</dt><dd className="text-white">{money(r.toTarget)}</dd></div>
                                </>
                            )}
                        </dl>
                        <p className="mt-3 text-sm text-slate-300">{t.binding(r.binding)}</p>
                    </>
                )}
                {link && preset && (
                    <Link href={link} className="mt-5 inline-block text-sm font-semibold text-emerald-400 hover:text-emerald-300">
                        {t.code(preset.label.split(' ')[0])} →
                    </Link>
                )}
                <p className="mt-5 text-xs text-slate-500">{t.note}</p>
            </div>
        </div>
    );
}
