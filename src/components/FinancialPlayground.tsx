import { useEffect, useMemo, useRef, useState } from 'react';
import type { Translations } from '../i18n';

type PlaygroundLabels = Translations['projects']['caseStudy']['playground'];

const CURRENT_YEAR = new Date().getFullYear();

const DEFAULT_FLOWS = [
    { amount: '2750', date: `${CURRENT_YEAR}-03-01` },
    { amount: '4250', date: `${CURRENT_YEAR}-10-30` },
    { amount: '3250', date: `${CURRENT_YEAR + 1}-02-15` },
    { amount: '2750', date: `${CURRENT_YEAR + 1}-04-01` },
];

const INITIAL_DATE = `${CURRENT_YEAR}-01-01`;

interface XirrResult {
    kind: 'xirr';
    id: number;
    rate: number;
    npvVal: number;
}

interface LoanResult {
    kind: 'loan';
    id: number;
    payment: number;
    firstInterest: number;
    firstPrincipal: number;
    lastInterest: number;
    lastPrincipal: number;
    schedule: { period: number; payment: number; principal: number; interest: number; balance: number }[];
}

interface TbillResult {
    kind: 'tbill';
    id: number;
    discount: number;
    investment: number;
    moneyMarket: number;
    settlement: string;
    maturity: string;
}

type CalcResult = XirrResult | LoanResult | TbillResult;

function num(v: string) {
    const n = Number(v.trim().replace(',', '.'));
    return Number.isFinite(n) ? n : NaN;
}

export function FinancialPlayground({
    labels,
    lang,
    copiedLabel,
}: {
    labels: PlaygroundLabels;
    lang: 'es' | 'en';
    copiedLabel: string;
}) {
    const [tab, setTab] = useState<'xirr' | 'loan' | 'tbill'>('xirr');
    const [copied, setCopied] = useState(false);

    const locale = lang === 'es' ? 'es-ES' : 'en-US';
    const nf = useMemo(() => new Intl.NumberFormat(locale, { maximumFractionDigits: 4 }), [locale]);
    const pctFmt = useMemo(() => new Intl.NumberFormat(locale, { maximumFractionDigits: 2 }), [locale]);
    const moneyFmt = useMemo(() => new Intl.NumberFormat(locale, { minimumFractionDigits: 2, maximumFractionDigits: 2 }), [locale]);

    // XIRR state
    const [initial, setInitial] = useState('-10000');
    const [flows, setFlows] = useState(DEFAULT_FLOWS);
    const [discount, setDiscount] = useState('10');

    // Loan state
    const [principal, setPrincipal] = useState('150000');
    const [annualRate, setAnnualRate] = useState('3.5');
    const [months, setMonths] = useState('240');

    // T-Bill state
    const [tenor, setTenor] = useState('6');
    const [settlement, setSettlement] = useState(() => new Date().toISOString().slice(0, 10));
    const [price, setPrice] = useState('98.5');

    // Worker-backed results
    const workerRef = useRef<Worker | null>(null);
    const latestIdRef = useRef<Record<string, number>>({});
    const [xirrRes, setXirrRes] = useState<XirrResult | null>(null);
    const [loanRes, setLoanRes] = useState<LoanResult | null>(null);
    const [tbillRes, setTbillRes] = useState<TbillResult | null>(null);
    const [pending, setPending] = useState<ReadonlySet<string>>(new Set());
    const [lastKeys, setLastKeys] = useState<Record<string, string>>({});
    const lastKeysRef = useRef<Record<string, string>>({});

    useEffect(() => {
        const worker = new Worker(new URL('../workers/financial.worker.ts', import.meta.url), { type: 'module' });
        workerRef.current = worker;
        worker.onmessage = (e: MessageEvent<CalcResult>) => {
            const res = e.data;
            if (res.id !== latestIdRef.current[res.kind]) return;
            setPending((prev) => {
                const next = new Set(prev);
                next.delete(res.kind);
                return next;
            });
            if (res.kind === 'xirr') setXirrRes(res);
            else if (res.kind === 'loan') setLoanRes(res);
            else setTbillRes(res);
        };
        return () => worker.terminate();
    }, []);

    const buildRequest = (kind: 'xirr' | 'loan' | 'tbill'): Record<string, unknown> | null => {
        if (kind === 'xirr') {
            const amounts = [num(initial), ...flows.map((f) => num(f.amount))];
            const dates = [INITIAL_DATE, ...flows.map((f) => f.date)];
            const disc = num(discount) / 100;
            if (amounts.every((a) => Number.isFinite(a)) && dates.every((d) => d) && Number.isFinite(disc)) {
                return { kind, amounts, dates, discount: disc };
            }
        } else if (kind === 'loan') {
            const pv = num(principal);
            const r = num(annualRate);
            const n = Math.round(num(months));
            if (Number.isFinite(pv) && Number.isFinite(r) && Number.isFinite(n) && n > 0) {
                return { kind, principal: pv, annualRate: r, months: n };
            }
        } else {
            const pr = num(price);
            const tn = Number(tenor);
            if (Number.isFinite(pr) && pr > 0 && pr < 100 && Number.isFinite(tn) && settlement) {
                return { kind, tenor: tn, settlement, price: pr };
            }
        }
        return null;
    };

    const priceNum = num(price);
    const tbillPriceInvalid = tab === 'tbill' && Number.isFinite(priceNum) && (priceNum <= 0 || priceNum >= 100);

    const request = buildRequest(tab);
    const requestKey = request ? JSON.stringify(request) : null;
    const tabPending = pending.has(tab);
    const dirty = requestKey !== null && requestKey !== lastKeys[tab];
    const canCalc = dirty && !tabPending;

    const runCalc = (kind: 'xirr' | 'loan' | 'tbill') => {
        const worker = workerRef.current;
        const req = buildRequest(kind);
        if (!worker || !req) return;
        const id = (latestIdRef.current[kind] = (latestIdRef.current[kind] ?? 0) + 1);
        const key = JSON.stringify(req);
        lastKeysRef.current = { ...lastKeysRef.current, [kind]: key };
        setLastKeys(lastKeysRef.current);
        setPending((prev) => new Set(prev).add(kind));
        worker.postMessage({ ...req, id });
    };

    // Calculate all three examples once on mount — the worker queues them,
    // so every tab has fresh results without blocking the UI.
    useEffect(() => {
        (['tbill', 'xirr', 'loan'] as const).forEach(runCalc);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    // No auto-recalc on input change — calculations run on mount (all tabs)
    // and only when the user presses Calculate.

    const copy = async (text: string) => {
        try {
            await navigator.clipboard.writeText(text);
            setCopied(true);
            setTimeout(() => setCopied(false), 1600);
        } catch {
            // clipboard unavailable
        }
    };

    /* ---------- generated snippets ---------- */
    const xirrCode = useMemo(() => {
        const amounts = [num(initial), ...flows.map((f) => num(f.amount))];
        const dateList = [INITIAL_DATE, ...flows.map((f) => f.date)];
        const rate = xirrRes && xirrRes.id === latestIdRef.current.xirr ? xirrRes.rate : NaN;
        return [
            "import { xirr, xnpv } from 'financial-fns'",
            '',
            'const cashFlows = [' + amounts.map((a) => nf.format(a)).join(', ') + ']',
            'const dates = [',
            ...dateList.map((d) => `  new Date('${d}'),`),
            ']',
            '',
            `xirr(cashFlows, dates) // → ${Number.isFinite(rate) ? pctFmt.format(rate * 100) + '%' : '…'}`,
            `xnpv(cashFlows, dates, ${nf.format(num(discount) / 100)})`,
        ].join('\n');
    }, [initial, flows, discount, xirrRes, nf, pctFmt]);

    const loanCode = useMemo(() => {
        const n = Math.round(num(months));
        return [
            "import { pmt, ipmt, ppmt, amortizationSchedule } from 'financial-fns'",
            '',
            `const rate = ${nf.format(num(annualRate))} / 100 / 12 // annual → monthly`,
            `const n = ${n} // periods`,
            '',
            `pmt(rate, n, ${nf.format(num(principal))})`,
            `ipmt(rate, 1, n, pv) // interest — period 1`,
            `ppmt(rate, 1, n, pv) // principal — period 1`,
            'amortizationSchedule(rate, n, pv)',
        ].join('\n');
    }, [principal, annualRate, months, nf]);

    const tbillCode = useMemo(() => {
        return [
            "import {",
            '  treasuryBillDiscountRate,',
            '  treasuryBillInvestmentYield,',
            '  treasuryBillMoneyMarketYield,',
            "} from 'financial-fns'",
            '',
            `const settlement = new Date('${settlement}')`,
            `const maturity = new Date(settlement); maturity.setUTCMonth(maturity.getUTCMonth() + ${tenor})`,
            `const price = ${nf.format(num(price))}`,
            `const options = { yearBasis: 360 }`,
            '',
            'treasuryBillDiscountRate(settlement, maturity, price, options)',
            'treasuryBillInvestmentYield(settlement, maturity, price, options)',
            'treasuryBillMoneyMarketYield(settlement, maturity, price, options)',
        ].join('\n');
    }, [tenor, settlement, price, nf]);

    const activeCode = tab === 'xirr' ? xirrCode : tab === 'loan' ? loanCode : tbillCode;

    const pct = (v: number) => (Number.isFinite(v) ? `${pctFmt.format(v * 100)}%` : '—');
    const money = (v: number) => (Number.isFinite(v) ? moneyFmt.format(v) : '—');

    const setFlow = (i: number, patch: Partial<{ amount: string; date: string }>) => {
        setFlows((fs) => fs.map((f, j) => (j === i ? { ...f, ...patch } : f)));
    };

    const activeResult = tab === 'xirr' ? xirrRes : tab === 'loan' ? loanRes : tbillRes;

    return (
        <div className="fpg">
            <div className="aci-tabs" role="tablist">
                {(['xirr', 'loan', 'tbill'] as const).map((k) => (
                    <button
                        key={k}
                        type="button"
                        role="tab"
                        aria-selected={tab === k}
                        className={`aci-tab ${tab === k ? 'aci-tab-active' : ''}`}
                        onClick={() => {
                            setTab(k);
                            setCopied(false);
                        }}
                    >
                        {labels.tabs[k]}
                    </button>
                ))}
            </div>

            <div className="aci-grid">
                <div className="aci-pane">
                    <h4 className="aci-pane-title">{labels.params}</h4>

                    {tab === 'xirr' && (
                        <div className="fpg-fields">
                            <label className="fpg-field">
                                <span>{labels.xirr.initial}</span>
                                <input type="text" inputMode="decimal" value={initial} onChange={(e) => setInitial(e.target.value)} />
                            </label>
                            <div className="fpg-flows">
                                <span className="fpg-field-label">{labels.xirr.flowsTitle}</span>
                                {flows.map((f, i) => (
                                    <div className="fpg-flow-row" key={i}>
                                        <span className="fpg-flow-tag">{labels.xirr.flowPrefix} {i + 2}</span>
                                        <input
                                            type="text"
                                            inputMode="decimal"
                                            value={f.amount}
                                            onChange={(e) => setFlow(i, { amount: e.target.value })}
                                        />
                                        <input type="date" value={f.date} onChange={(e) => setFlow(i, { date: e.target.value })} />
                                    </div>
                                ))}
                            </div>
                            <label className="fpg-field">
                                <span>{labels.xirr.discount}</span>
                                <input type="text" inputMode="decimal" value={discount} onChange={(e) => setDiscount(e.target.value)} />
                            </label>
                        </div>
                    )}

                    {tab === 'loan' && (
                        <div className="fpg-fields">
                            <label className="fpg-field">
                                <span>{labels.loan.principal}</span>
                                <input type="text" inputMode="decimal" value={principal} onChange={(e) => setPrincipal(e.target.value)} />
                            </label>
                            <label className="fpg-field">
                                <span>{labels.loan.rate}</span>
                                <input type="text" inputMode="decimal" value={annualRate} onChange={(e) => setAnnualRate(e.target.value)} />
                            </label>
                            <label className="fpg-field">
                                <span>{labels.loan.term}</span>
                                <input type="number" step="1" value={months} onChange={(e) => setMonths(e.target.value)} />
                            </label>
                        </div>
                    )}

                    {tab === 'tbill' && (
                        <div className="fpg-fields">
                            <label className="fpg-field">
                                <span>{labels.tbill.tenor}</span>
                                <select value={tenor} onChange={(e) => setTenor(e.target.value)}>
                                    {[3, 6, 9, 12].map((m) => (
                                        <option key={m} value={m}>
                                            {m} {labels.tbill.months}
                                        </option>
                                    ))}
                                </select>
                            </label>
                            <label className="fpg-field">
                                <span>{labels.tbill.settlement}</span>
                                <input type="date" value={settlement} onChange={(e) => setSettlement(e.target.value)} />
                            </label>
                            <label className="fpg-field">
                                <span>{labels.tbill.price}</span>
                                <input type="text" inputMode="decimal" value={price} onChange={(e) => setPrice(e.target.value)} />
                            </label>
                        </div>
                    )}

                    <button type="button" className="fpg-calc" disabled={!canCalc} onClick={() => runCalc(tab)}>
                        {tabPending ? labels.calculating : labels.calculate}
                    </button>

                    <h4 className="aci-pane-title">{labels.code}</h4>
                    <pre className="aci-json fpg-code">
                        <code>{activeCode}</code>
                    </pre>
                </div>

                <div className="aci-pane">
                    <div className="aci-resp-head">
                        <span className={`aci-status ${tabPending ? 'aci-status-pending' : 'aci-status-ok'}`}>
                            {labels.results}
                            {tabPending && <span className="fpg-spin" aria-hidden="true" />}
                        </span>
                        <button type="button" className="aci-copy" onClick={() => copy(activeCode)}>
                            {copied ? copiedLabel : labels.copyCode}
                        </button>
                    </div>

                    <div className={tabPending ? 'fpg-stale' : undefined}>
                    {tbillPriceInvalid && (
                        <p className="fpg-warning">{labels.tbill.priceWarning}</p>
                    )}
                    {tab === 'xirr' && activeResult?.kind === 'xirr' && (
                        <div className="fpg-results">
                            <div className="fpg-result">
                                <span className="fpg-result-label">{labels.xirr.irrLabel}</span>
                                <span className="fpg-result-value">{pct(activeResult.rate)}</span>
                            </div>
                            <div className="fpg-result">
                                <span className="fpg-result-label">{labels.xirr.npvLabel}</span>
                                <span className="fpg-result-value">{money(activeResult.npvVal)}</span>
                            </div>
                        </div>
                    )}

                    {tab === 'loan' && activeResult?.kind === 'loan' && (
                        <div className="fpg-results">
                            <div className="fpg-result">
                                <span className="fpg-result-label">{labels.loan.payment}</span>
                                <span className="fpg-result-value">{money(Math.abs(activeResult.payment))}</span>
                            </div>
                            <div className="fpg-result">
                                <span className="fpg-result-label">{labels.loan.firstInterest}</span>
                                <span className="fpg-result-value">{money(Math.abs(activeResult.firstInterest))}</span>
                            </div>
                            <div className="fpg-result">
                                <span className="fpg-result-label">{labels.loan.firstPrincipal}</span>
                                <span className="fpg-result-value">{money(Math.abs(activeResult.firstPrincipal))}</span>
                            </div>
                            <div className="fpg-result">
                                <span className="fpg-result-label">{labels.loan.lastInterest}</span>
                                <span className="fpg-result-value">{money(Math.abs(activeResult.lastInterest))}</span>
                            </div>
                            <div className="fpg-result">
                                <span className="fpg-result-label">{labels.loan.lastPrincipal}</span>
                                <span className="fpg-result-value">{money(Math.abs(activeResult.lastPrincipal))}</span>
                            </div>
                            <h4 className="aci-pane-title">{labels.loan.schedule}</h4>
                            <div className="pd-table fpg-schedule">
                                <div className="pd-table-row fpg-sched-head">
                                    <span className="pd-table-key">{labels.loan.colPeriod}</span>
                                    <span className="pd-table-key">{labels.loan.colPayment}</span>
                                    <span className="pd-table-key">{labels.loan.colPrincipal}</span>
                                    <span className="pd-table-key">{labels.loan.colInterest}</span>
                                    <span className="pd-table-key">{labels.loan.colBalance}</span>
                                </div>
                                {activeResult.schedule.map((row) => (
                                    <div className="pd-table-row fpg-sched-row" key={row.period}>
                                        <span className="pd-table-key">{row.period}</span>
                                        <span className="pd-table-val">{money(Math.abs(row.payment))}</span>
                                        <span className="pd-table-val">{money(Math.abs(row.principal))}</span>
                                        <span className="pd-table-val">{money(Math.abs(row.interest))}</span>
                                        <span className="pd-table-val">{money(row.balance)}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {tab === 'tbill' && !tbillPriceInvalid && activeResult?.kind === 'tbill' && (
                        <div className="fpg-results">
                            <div className="fpg-result">
                                <span className="fpg-result-label">
                                    {labels.tbill.disc} · {labels.tbill.basis}
                                </span>
                                <span className="fpg-result-value">{pct(activeResult.discount)}</span>
                            </div>
                            <div className="fpg-result">
                                <span className="fpg-result-label">{labels.tbill.inv}</span>
                                <span className="fpg-result-value">{pct(activeResult.investment)}</span>
                            </div>
                            <div className="fpg-result">
                                <span className="fpg-result-label">{labels.tbill.mm}</span>
                                <span className="fpg-result-value">{pct(activeResult.moneyMarket)}</span>
                            </div>
                            <div className="fpg-result fpg-result-dim">
                                <span className="fpg-result-label">
                                    {labels.tbill.settlement}: {activeResult.settlement} → {labels.tbill.tenor}: {activeResult.maturity}
                                </span>
                            </div>
                        </div>
                    )}
                    </div>
                </div>
            </div>
        </div>
    );
}
