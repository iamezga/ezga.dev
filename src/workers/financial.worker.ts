import {
    xirr,
    xnpv,
    pmt,
    ipmt,
    ppmt,
    amortizationSchedule,
    treasuryBillDiscountRate,
    treasuryBillInvestmentYield,
    treasuryBillMoneyMarketYield,
} from 'financial-fns';

export type CalcRequest =
    | { kind: 'xirr'; id: number; amounts: number[]; dates: string[]; discount: number }
    | { kind: 'loan'; id: number; principal: number; annualRate: number; months: number }
    | { kind: 'tbill'; id: number; tenor: number; settlement: string; price: number };

function handle(req: CalcRequest) {
    switch (req.kind) {
        case 'xirr': {
            const dates = req.dates.map((d) => new Date(`${d}T00:00:00Z`));
            const rate = xirr(req.amounts, dates);
            const npvVal = Number.isFinite(req.discount) ? xnpv(req.amounts, dates, req.discount) : NaN;
            return { kind: req.kind, id: req.id, rate, npvVal };
        }
        case 'loan': {
            const r = req.annualRate / 100 / 12;
            const n = Math.round(req.months);
            const pv = req.principal;
            const payment = pmt(r, n, pv);
            const schedule = amortizationSchedule(r, n, pv);
            return {
                kind: req.kind,
                id: req.id,
                payment,
                firstInterest: ipmt(r, 1, n, pv),
                firstPrincipal: ppmt(r, 1, n, pv),
                lastInterest: ipmt(r, n, n, pv),
                lastPrincipal: ppmt(r, n, n, pv),
                schedule: schedule.slice(0, 5),
            };
        }
        case 'tbill': {
            const settlement = new Date(`${req.settlement}T00:00:00Z`);
            const maturity = new Date(settlement.getTime());
            maturity.setUTCMonth(maturity.getUTCMonth() + req.tenor);
            const opts = { yearBasis: 360 as const };
            return {
                kind: req.kind,
                id: req.id,
                discount: treasuryBillDiscountRate(settlement, maturity, req.price, opts),
                investment: treasuryBillInvestmentYield(settlement, maturity, req.price, opts),
                moneyMarket: treasuryBillMoneyMarketYield(settlement, maturity, req.price, opts),
                settlement: req.settlement,
                maturity: maturity.toISOString().slice(0, 10),
            };
        }
    }
}

self.onmessage = (e: MessageEvent<CalcRequest>) => {
    const result = handle(e.data);
    (self as unknown as Worker).postMessage(result);
};
