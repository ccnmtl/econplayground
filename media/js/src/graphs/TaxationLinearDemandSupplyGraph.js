import {
    Graph, positiveRange, getIntersectionPointOptions,
    AREA_A_COLOR, AREA_B_COLOR, AREA_C_COLOR
} from './Graph.js';
import {drawPolygon} from '../jsxgraphUtils.js';

/*const dq = function(c, b, p) {
    return c / b - p / b;
};*/

const dp = function(c, b, q) {
    return c - b * q;
};

/*const sq = function(a, d, p) {
    return -(a / d) + p / d;
};*/

const sp = function(a, d, q) {
    return a + d * q;
};

export const ep = function(c, b, a, d) {
    return (a * b + c * d) / (b + d);
};

export const eq = function(c, b, a, d) {
    return (-a + c) / (b + d);
};

const equt = function(c, b, a, d, t) {
    return (-a + c - t) / (b + d);
};

const eqat = function(c, b, a, d, t) {
    return (-a * t - a + c) / (b + d * t + d);
};

export const UNIT_TAX = 0;
export const AD_VALOREM_TAX = 1;

/**
 * Market outcome with demand p = c - bq and supply p = a + dq.
 *
 * taxType is UNIT_TAX (t per unit), AD_VALOREM_TAX (t is a rate on
 * the seller's price), or null for no tax.
 *
 * Returns the traded quantity q, the price buyers pay pd, the price
 * sellers receive ps, and the tax revenue.
 */
export const taxOutcome = function(c, b, a, d, t, taxType = null) {
    let q = eq(c, b, a, d);
    if (taxType === UNIT_TAX) {
        q = equt(c, b, a, d, t);
    } else if (taxType === AD_VALOREM_TAX) {
        q = eqat(c, b, a, d, t);
    }
    q = Math.max(0, q);

    const ps = sp(a, d, q);
    let pd = ps;
    if (taxType === UNIT_TAX) {
        pd = ps + t;
    } else if (taxType === AD_VALOREM_TAX) {
        pd = ps * (1 + t);
    }

    return {q, pd, ps, revenue: (pd - ps) * q};
};

/**
 * Welfare for the outcome returned by taxOutcome(). DWL is the total
 * surplus lost relative to the untaxed equilibrium.
 */
export const taxWelfare = function(c, b, a, d, t, taxType = null) {
    const o = taxOutcome(c, b, a, d, t, taxType);
    const cs = (c - o.pd) * o.q / 2;
    const ps = (o.ps - a) * o.q / 2;
    const ts = cs + ps + o.revenue;
    const tsStar = (c - a) * eq(c, b, a, d) / 2;
    return {cs, ps, revenue: o.revenue, ts, dwl: tsStar - ts};
};

export class TaxationLinearDemandSupplyGraph extends Graph {
    make() {
        const me = this;

        const l1func = function(x) {
            return sp(me.options.gA2, me.options.gLine1Slope, x);
        };
        this.l1 = this.board.create(
            'functiongraph',
            [positiveRange(l1func), 0, this.options.gXAxisMax], {
                strokeWidth: 2,
                strokeColor: this.l1Color,
                fixed: true,
                highlight: false
            }
        );

        const l2func = function(x) {
            return dp(me.options.gA1, me.options.gLine2Slope, x);
        };
        this.l2 = this.board.create(
            'functiongraph',
            [function(x) {
                const result = l2func(x);

                if (result < 0) {
                    return NaN;
                }

                return result;
            }, 0, this.options.gXAxisMax], {
                strokeWidth: 2,
                strokeColor: this.l2Color,
                fixed: true,
                highlight: false
            }
        );

        const c = this.options.gA1;
        const b = this.options.gLine2Slope;
        const a = this.options.gA2;
        const d = this.options.gLine1Slope;
        const t = this.options.gA3;
        const taxType = this.options.gToggle ?
            this.options.gFunctionChoice : null;

        if (taxType === null) {
            if (this.options.gShowIntersection) {
                const intersection = this.showIntersection(this.l1, this.l2);

                drawPolygon(this.board, [
                    intersection,
                    [0, c],
                    [0, intersection.Y()]
                ], null, AREA_A_COLOR);
                drawPolygon(this.board, [
                    intersection,
                    [0, intersection.Y()],
                    [0, this.l1.Y(0)]
                ], null, AREA_B_COLOR);
            }
            return;
        }

        // Supply curve as buyers see it: the seller's price plus
        // the tax.
        const taxedSupply = function(x) {
            const p = sp(a, d, x);
            return taxType === UNIT_TAX ? p + t : p * (1 + t);
        };
        this.l3 = this.board.create(
            'functiongraph',
            [positiveRange(taxedSupply), 0, this.options.gXAxisMax], {
                name: taxType === UNIT_TAX ? 'S + t' : 'S(1 + t)',
                withLabel: true,
                label: {
                    strokeColor: this.l1Color
                },
                dash: 2,
                strokeWidth: 2,
                strokeColor: this.l1Color,
                fixed: true,
                highlight: false
            }
        );

        if (!this.options.gShowIntersection) {
            return;
        }

        const o = taxOutcome(c, b, a, d, t, taxType);
        const qStar = eq(c, b, a, d);
        const pStar = ep(c, b, a, d);

        // Consumer surplus, producer surplus, tax revenue and DWL.
        if (o.q > 0) {
            drawPolygon(this.board, [
                [0, c], [0, o.pd], [o.q, o.pd]
            ], null, AREA_A_COLOR);
            drawPolygon(this.board, [
                [0, o.ps], [0, a], [o.q, o.ps]
            ], null, AREA_B_COLOR);
            drawPolygon(this.board, [
                [0, o.pd], [o.q, o.pd], [o.q, o.ps], [0, o.ps]
            ], null, this.l3Color);
        }
        drawPolygon(this.board, [
            [o.q, o.pd], [qStar, pStar], [o.q, o.ps]
        ], null, AREA_C_COLOR);

        // (Q^t, p^d): where buyers' price meets demand.
        this.showIntersection(this.l3, this.l2);

        // p^s: what sellers receive at Q^t, on the supply curve.
        this.board.create('point', [o.q, o.ps], getIntersectionPointOptions(
            '(Q<sup>t</sup>, p<sup>s</sup>)'));
        const psAxis = this.board.create('point', [0, o.ps], {
            size: 0,
            name: 'p<sup>s</sup>',
            withLabel: true,
            label: {
                strokeColor: 'red'
            },
            fixed: true,
            highlight: false,
            showInfobox: false
        });
        this.board.create('line', [psAxis, [o.q, o.ps]], {
            dash: 2,
            highlight: false,
            strokeColor: 'red',
            strokeWidth: 2,
            straightFirst: false,
            straightLast: false,
            layer: 4
        });
    }
}

export const mkTaxationLinearDemandSupply = function(board, options) {
    options.locked = true;

    // Shade in the two left areas.
    options.gAreaConfiguration = 3;

    options.gIntersectionLabel = 'Equilibrium';
    options.gIntersectionHorizLineLabel = 'P*';
    options.gIntersectionVertLineLabel = 'Q*';

    if (options.gToggle) {
        options.gIntersectionLabel = '(Q<sup>t</sup>, p<sup>d</sup>)';
        options.gIntersectionHorizLineLabel = 'p<sup>d</sup>';
        options.gIntersectionVertLineLabel = 'Q<sup>t</sup>';
    }

    let g = new TaxationLinearDemandSupplyGraph(board, options);
    g.make();
    g.postMake();
    return g;
};
