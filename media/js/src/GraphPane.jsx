import {
    taxOutcome, taxWelfare
} from './graphs/TaxationLinearDemandSupplyGraph.js';
import { getGraphClass } from './graphs/graphTypes.js';

/**
 * GraphPane
 *
 * This component is used to display textual graph values, based on
 * Mathematica's Pane object.
 */
export default function GraphPane({
    gType,
    gA1, gA2, gA3, gA4, gA5, gA6, gA7,
    gLine1Slope, gLine2Slope,
    gToggle, gFunctionChoice,
    joint
}) {
    if (typeof gType === 'undefined' || gType === null) {
        return null;
    }

    if (gType === 23) {
        const taxType = gToggle ? gFunctionChoice : null;
        const eqm = taxOutcome(gA1, gLine2Slope, gA2, gLine1Slope, gA3, null);
        const w = taxWelfare(
            gA1, gLine2Slope, gA2, gLine1Slope, gA3, taxType);

        return (
            <div className="mb-2">
                <div className="ep-text-red">
                    Equilibrium Quantity Q* = {eqm.q.toFixed(2)}
                </div>
                <div className="ep-text-red">
                    Equilibrium Price P* = {eqm.pd.toFixed(2)}
                </div>
                <div className="ep-text-blue">
                    Consumer Surplus CS = {w.cs.toFixed(2)}
                </div>
                <div className="ep-text-orange">
                    Producer Surplus PS = {w.ps.toFixed(2)}
                </div>
                {gToggle && (
                    <>
                        <div className="ep-text-green">
                            Tax Revenue T = {w.revenue.toFixed(2)}
                        </div>

                        <div className="ep-text-red">
                            Deadweight Loss DWL = {w.dwl.toFixed(2)}
                        </div>
                    </>
                )}
                <div className="ep-text-red">
                    Total Surplus TS = {w.ts.toFixed(2)}
                </div>
            </div>
        );
    } else if (
        (gType >= 25 && gType <= 28) ||
            (gType >= 29 && gType <= 32)
    ) {
        const graphClass = getGraphClass(gType - 1, joint);
        const lineItems = graphClass.getGraphPane(
            gFunctionChoice, gA1, gA2, gA3, gA4, gA5, gA6, gA7
        );

        return (
            <div className="mb-2">
                {lineItems.map((item, index) =>
                    <div key={index} className={`ep-text-${item.color}`}>
                        <span dangerouslySetInnerHTML={{__html: item.label}}></span> = {item.value}
                    </div>
                )}
            </div>
        );
    }
}
