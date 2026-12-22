import {Graph, positiveRange} from './Graph.js';

// defaults based on function type
export const defaults = [
    // Linear Demand and Supply
    {
        gXAxisMax: 1000,
        gYAxisMax: 2500,
        gA1: 1500,
        gA2: 2,
        gA3: 100,
        gA4: 2,
        gA5: 500,
        gA6: 0,
    },
    // with Welfare Analysis
    {
        gXAxisMax: 1000,
        gYAxisMax: 2500,
        gA1: 1500,
        gA2: 2,
        gA3: 100,
        gA4: 2,
        gA5: 500,
        gA6: 0,
    },
    // Minimum Price
    {
        gXAxisMax: 1000,
        gYAxisMax: 2500,
        gA1: 1500,
        gA2: 2,
        gA3: 100,
        gA4: 2,
        gA5: 800,
    },
    // Maximum Price
    {
        gXAxisMax: 1000,
        gYAxisMax: 2500,
        gA1: 1500,
        gA2: 2,
        gA3: 100,
        gA4: 2,
        gA5: 800,
    },
    // Minimum Price, Welfare Analysis
    {
        gXAxisMax: 1000,
        gYAxisMax: 2500,
        gA1: 1500,
        gA2: 2,
        gA3: 100,
        gA4: 2,
        gA5: 800,
    },
    // Maximum Price, Welfare Analysis
    {
        gXAxisMax: 1000,
        gYAxisMax: 2500,
        gA1: 1500,
        gA2: 2,
        gA3: 100,
        gA4: 2,
        gA5: 800,
    },
    // Production Quota
    {
        gXAxisMax: 1000,
        gYAxisMax: 2500,
        gA1: 1500,
        gA2: 2,
        gA3: 100,
        gA4: 2,
        gA5: 350,
    },
    // Production Quota, Welfare Analysis
    {
        gXAxisMax: 1000,
        gYAxisMax: 2500,
        gA1: 1500,
        gA2: 2,
        gA3: 100,
        gA4: 2,
        gA5: 350,
    },
];

const dp = function(c, b, q) {
    return c - b * q;
};

const sp = function(a, d, q) {
    return a + d * q;
};

export const ep = function(c, b, a, d) {
    return (a * b + c * d) / (b + d);
};

export const eq = function(c, b, a, d) {
    return (-a + c) / (b + d);
};

export const cs = function(c, b, a, d) {
    return (c - ep(c, b, a, d)) * eq(c, b, a, d) / 2;
};

export const ps = function(c, b, a, d) {
    return (ep(c, b, a, d) - a) * eq(c, b, a, d) / 2;
};

export const ts = function(c, b, a, d) {
    return cs(c, b, a, d) + ps(c, b, a, d);
};

/* Equilibrium quantity and world market price */
export const eqd = function(c, b, a, d, wp) {
    return (c - wp) / b;
};

export const eqs = function(c, b, a, d, wp) {
    return (-a + wp) / d;
};

const eqdmin = function(c, b, a, d, pmin) {
    return (c - pmin) / b;
};

const eqsmin = function(c, b, a, d, pmin) {
    return (-a + pmin) / d;
};

const eqdmax = function(c, b, a, d, pmax) {
    return (c - pmax) / b;
};

const eqsmax = function(c, b, a, d, pmax) {
    return (-a + pmax) / d;
};

const epsqbar = function(c, b, a, d, qbar) {
    return a + d * qbar;
};

/* Traded quantity under a production quota of qbar. */
export const eqquota = function(c, b, a, d, qbar) {
    return Math.min(qbar, eq(c, b, a, d));
};

/* Market price under a production quota of qbar: the price on the
 * demand curve at the traded quantity. */
export const epquota = function(c, b, a, d, qbar) {
    return dp(c, b, eqquota(c, b, a, d, qbar));
};

/* Traded quantity and price under a minimum price (floor). */
const floorOutcome = function(c, b, a, d, pmin) {
    if (pmin > ep(c, b, a, d)) {
        return {q: eqdmin(c, b, a, d, pmin), p: pmin};
    }
    return {q: eq(c, b, a, d), p: ep(c, b, a, d)};
};

/* Traded quantity and price under a maximum price (ceiling). */
const ceilingOutcome = function(c, b, a, d, pmax) {
    if (pmax < ep(c, b, a, d)) {
        return {q: eqsmax(c, b, a, d, pmax), p: pmax};
    }
    return {q: eq(c, b, a, d), p: ep(c, b, a, d)};
};

/* Traded quantity and price under a production quota. */
const quotaOutcome = function(c, b, a, d, qbar) {
    return {
        q: eqquota(c, b, a, d, qbar),
        p: epquota(c, b, a, d, qbar)
    };
};

/**
 * Welfare at traded quantity q and price p, assuming the highest
 * value buyers and lowest cost sellers make the trades.
 *
 * CS is the area between the demand curve and p, and PS the area
 * between p and the supply curve, both from 0 to q. DWL is the
 * total surplus lost relative to the market equilibrium.
 */
export const welfare = function(c, b, a, d, q, p) {
    q = Math.max(0, q);
    const csVal = ((c - p) + (dp(c, b, q) - p)) * q / 2;
    const psVal = ((p - a) + (p - sp(a, d, q))) * q / 2;
    const tsVal = csVal + psVal;
    return {
        cs: csVal,
        ps: psVal,
        ts: tsVal,
        dwl: ts(c, b, a, d) - tsVal
    };
};

/* Graph pane rows for a welfare analysis. */
const welfareItems = function(w) {
    return [
        {
            label: 'Consumer Surplus CS',
            color: 'blue',
            value: w.cs.toFixed(2)
        },
        {
            label: 'Producer Surplus PS',
            color: 'orange',
            value: w.ps.toFixed(2)
        },
        {
            label: 'Total Surplus TS',
            color: 'red',
            value: w.ts.toFixed(2)
        },
        {
            label: 'Deadweight Loss DWL',
            color: 'red',
            value: w.dwl.toFixed(2)
        }
    ];
};

export class LinearDemandSupplySurplus extends Graph {
    static getRuleOptions() {
        return [
            {
                name: 'Choke Price value',
                value: 'a1'
            },
            {
                name: 'Demand Slope value',
                value: 'a2'
            },
            {
                name: 'Reservation Price value',
                value: 'a3'
            },
            {
                name: 'Supply Slope value',
                value: 'a4'
            }
        ];
    }

    /**
     * Return textual graph pane info, as an array of objects.
     */
    static getGraphPane(gFunctionChoice, gA1, gA2, gA3, gA4, gA5) {
        let lineItems = [];

        if (gFunctionChoice === 0 || gFunctionChoice === 1) {
            lineItems = [
                {
                    label: 'Equilibrium Quantity Q*',
                    color: 'red',
                    value: eq(gA1, gA2, gA3, gA4).toFixed(2)
                },
                {
                    label: 'Equilibrium Price P*',
                    color: 'red',
                    value: ep(gA1, gA2, gA3, gA4).toFixed(2)
                }
            ];

            if (gFunctionChoice === 1) {
                lineItems = lineItems.concat([
                    {
                        label: 'Consumer Surplus CS',
                        color: 'blue',
                        value: cs(gA1, gA2, gA3, gA4).toFixed(2)
                    },
                    {
                        label: 'Producer Surplus PS',
                        color: 'orange',
                        value: ps(gA1, gA2, gA3, gA4).toFixed(2)
                    },
                    {
                        label: 'Total Surplus TS',
                        color: 'red',
                        value: ts(gA1, gA2, gA3, gA4).toFixed(2)
                    }
                ]);
            }
        } else if (gFunctionChoice === 2) {
            const eqdminVal = eqdmin(gA1, gA2, gA3, gA4, gA5);
            const eqsminVal = eqsmin(gA1, gA2, gA3, gA4, gA5);

            lineItems = [
                {
                    label: 'Traded Quantity, <math><msubsup><mo>Q</mo><mn>D</mn><mn>min</mn></msubsup></math>',
                    color: 'red',
                    value: eqdminVal.toFixed(2)
                },
                {
                    label: 'Desired Quantity Supplied, Q<sub>S</sub>',
                    color: 'red',
                    value: eqsminVal.toFixed(2)
                },
                {
                    label: 'Surplus, Q<sub>S</sub>-Q<sub>D</sub>',
                    color: 'red',
                    value: (eqsminVal - eqdminVal).toFixed(2)
                }
            ];
        } else if (gFunctionChoice === 3) {
            const eqdmaxVal = eqdmax(gA1, gA2, gA3, gA4, gA5);
            const eqsmaxVal = eqsmax(gA1, gA2, gA3, gA4, gA5);

            lineItems = [
                {
                    label: 'Traded Quantity, <math><msubsup><mo>Q</mo><mn>S</mn><mn>max</mn></msubsup></math>',
                    color: 'red',
                    value: eqsmaxVal.toFixed(2)
                },
                {
                    label: 'Desired Quantity Demanded, Q<sub>D</sub>',
                    color: 'red',
                    value: eqdmaxVal.toFixed(2)
                },
                {
                    label: 'Shortage, Q<sub>D</sub>-Q<sub>S</sub>',
                    color: 'red',
                    value: (eqdmaxVal - eqsmaxVal).toFixed(2)
                }
            ];
        } else if (gFunctionChoice === 4) {
            lineItems = [
                {
                    label: 'Traded Quantity, <math><msubsup><mo>Q</mo><mn>D</mn><mn>min</mn></msubsup></math>',
                    color: 'red',
                    value: eqd(gA1, gA2, gA3, gA4, gA5).toFixed(2)
                },
                {
                    label: 'Desired Quantity Supplied, Q<sub>s</sub>',
                    color: 'red',
                    value: eqs(gA1, gA2, gA3, gA4, gA5).toFixed(2)
                },
                {
                    label: 'Surplus, Q<sub>S</sub>-Q<sub>D</sub>',
                    color: 'red',
                    value: (
                        eqs(gA1, gA2, gA3, gA4, gA5) -
                            eqd(gA1, gA2, gA3, gA4, gA5)
                    ).toFixed(2)
                }
            ];

            const o = floorOutcome(gA1, gA2, gA3, gA4, gA5);
            lineItems = lineItems.concat(
                welfareItems(welfare(gA1, gA2, gA3, gA4, o.q, o.p)));
        } else if (gFunctionChoice === 5) {
            lineItems = [
                {
                    label: 'Traded Quantity, <math><msubsup><mo>Q</mo><mn>S</mn><mn>max</mn></msubsup></math>',
                    color: 'red',
                    value: eqs(gA1, gA2, gA3, gA4, gA5).toFixed(2)
                },
                {
                    label: 'Desired Quantity Demanded, Q<sub>D</sub>',
                    color: 'red',
                    value: eqd(gA1, gA2, gA3, gA4, gA5).toFixed(2)
                },
                {
                    label: 'Shortage, Q<sub>D</sub>-Q<sub>S</sub>',
                    color: 'red',
                    value: (
                        eqd(gA1, gA2, gA3, gA4, gA5) -
                            eqs(gA1, gA2, gA3, gA4, gA5)
                    ).toFixed(2)
                }
            ];

            const o = ceilingOutcome(gA1, gA2, gA3, gA4, gA5);
            lineItems = lineItems.concat(
                welfareItems(welfare(gA1, gA2, gA3, gA4, o.q, o.p)));
        } else if (gFunctionChoice === 6) {
            lineItems = [
                {
                    label: 'Traded Quantity, <math><msubsup><mo>Q</mo><mn>D</mn><mn>quota</mn></msubsup></math>',
                    color: 'red',
                    value: eqquota(gA1, gA2, gA3, gA4, gA5).toFixed(2)
                },
                {
                    label: 'Market Price, P<sup>quota</sup>',
                    color: 'red',
                    value: epquota(gA1, gA2, gA3, gA4, gA5).toFixed(2)
                }
            ];
        } else if (gFunctionChoice === 7) {
            lineItems = [
                {
                    label: 'Traded Quantity, <math><msubsup><mo>Q</mo><mn>D</mn><mn>quota</mn></msubsup></math>',
                    color: 'red',
                    value: eqquota(gA1, gA2, gA3, gA4, gA5).toFixed(2)
                },
                {
                    label: 'Market Price, P<sup>quota</sup>',
                    color: 'red',
                    value: epquota(gA1, gA2, gA3, gA4, gA5).toFixed(2)
                }
            ];

            const o = quotaOutcome(gA1, gA2, gA3, gA4, gA5);
            lineItems = lineItems.concat(
                welfareItems(welfare(gA1, gA2, gA3, gA4, o.q, o.p)));
        }

        return lineItems;
    }

    make() {
        const me = this;

        let demandLine = function(x) {
            return dp(me.options.gA1, me.options.gA2, x);
        };

        let supplyLine = function(x) {
            return sp(me.options.gA3, me.options.gA4, x);
        };

        this.l2 = this.board.create(
            'functiongraph',
            [positiveRange(demandLine), 0, this.options.gXAxisMax], {
                name: 'Demand',
                withLabel: true,
                label: {
                    strokeColor: this.l2Color
                },
                strokeWidth: 2,
                strokeColor: this.l2Color,
                fixed: true,
                highlight: false
            }
        );

        this.l1 = this.board.create(
            'functiongraph',
            [positiveRange(supplyLine), 0, this.options.gXAxisMax], {
                name: 'Supply',
                withLabel: true,
                label: {
                    strokeColor: this.l1Color
                },
                strokeWidth: 2,
                strokeColor: this.l1Color,
                fixed: true,
                highlight: false
            }
        );

        if (
            this.options.gFunctionChoice === 0 ||
                this.options.gFunctionChoice === 1
        ) {
            if (this.options.gShowIntersection) {
                this.showIntersection(
                    this.l1, this.l2, false, 'Equilibrium', 'P*', 'Q*');
            }
        } else if (
            this.options.gFunctionChoice === 2 ||
                this.options.gFunctionChoice === 4
        ) {
            this.l3 = this.board.create(
                'functiongraph',
                [positiveRange(() => {
                    return me.options.gA5;
                }), 0, this.options.gXAxisMax], {
                    name: 'Minimum Price',
                    withLabel: true,
                    label: {
                        strokeColor: this.l3Color
                    },
                    strokeWidth: 2,
                    strokeColor: this.l3Color,
                    fixed: true,
                    highlight: false
                }
            );
            if (this.options.gShowIntersection) {
                this.showIntersection(
                    this.l1, this.l3, false,
                    'Q<sub>S</sub>');
                this.showIntersection(
                    this.l2, this.l3, false,
                    'Q<sub>D</sub>');
            }
        } else if (
            this.options.gFunctionChoice === 3 ||
                this.options.gFunctionChoice === 5
        ) {
            this.l3 = this.board.create(
                'functiongraph',
                [positiveRange(() => {
                    return me.options.gA5;
                }), 0, this.options.gXAxisMax], {
                    name: 'Maximum Price',
                    withLabel: true,
                    label: {
                        strokeColor: this.l3Color
                    },
                    strokeWidth: 2,
                    strokeColor: this.l3Color,
                    fixed: true,
                    highlight: false
                }
            );

            if (this.options.gShowIntersection) {
                this.showIntersection(
                    this.l1, this.l3, false,
                    'Q<sub>S</sub>');
                this.showIntersection(
                    this.l2, this.l3, false,
                    'Q<sub>D</sub>');
            }
        } else if (
            this.options.gFunctionChoice === 6 ||
                this.options.gFunctionChoice === 7
        ) {
            this.board.create('line', [
                [0, me.options.gA3],
                [
                    me.options.gA5,
                    epsqbar(
                        me.options.gA1, me.options.gA2, me.options.gA3,
                        me.options.gA4, me.options.gA5)]
            ], {
                straightFirst: false,
                straightLast: false,
                strokeWidth: 2,
                strokeColor: 'red',
                fixed: true,
                highlight: false
            });

            this.board.create('line', [
                [me.options.gA5, epsqbar(
                    me.options.gA1, me.options.gA2, me.options.gA3,
                    me.options.gA4, me.options.gA5)],
                [me.options.gA5, 2500]
            ], {
                name: 'Supply - Quota',
                withLabel: true,
                label: {
                    strokeColor: 'red'
                },
                straightFirst: false,
                straightLast: false,
                strokeWidth: 2,
                strokeColor: 'red',
                fixed: true,
                highlight: false
            });


            if (this.options.gShowIntersection) {
                // The traded quantity is the quota when it's binding,
                // and the equilibrium quantity otherwise. Mark where
                // that quantity meets the demand curve.
                const qQuota = eqquota(
                    me.options.gA1, me.options.gA2, me.options.gA3,
                    me.options.gA4, me.options.gA5);
                const quotaLine = this.board.create('line', [
                    [qQuota, 0], [qQuota, 1]
                ], {
                    visible: false,
                    fixed: true,
                    highlight: false
                });

                this.showIntersection(
                    quotaLine, this.l2, false, null,
                    'P<sup>quota</sup>',
                    '<math><msubsup><mo>Q</mo><mn>D</mn><mn>quota</mn></msubsup></math>'
                );
            }
        }
    }
}

export const mkLinearDemandSupplySurplus = function(board, options) {
    let g = new LinearDemandSupplySurplus(board, options);
    g.make();
    g.postMake();
    return g;
};
