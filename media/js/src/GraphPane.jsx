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
        const args = [gA1, gLine2Slope, gA2, gLine1Slope, gA3, taxType];
        const o = taxOutcome(...args);
        const w = taxWelfare(...args);

        return (
            <div className="mb-2">
                {taxType === null ? (
                    <>
                        <div className="ep-text-red">
                            Equilibrium Quantity Q* = {o.q.toFixed(2)}
                        </div>
                        <div className="ep-text-red">
                            Equilibrium Price P* = {o.pd.toFixed(2)}
                        </div>
                    </>
                ) : (
                    <>
                        <div className="ep-text-red">
                            Quantity Traded Q<sup>t</sup> = {o.q.toFixed(2)}
                        </div>
                        <div className="ep-text-red">
                            Price Paid by Buyers p<sup>d</sup> = {o.pd.toFixed(2)}
                        </div>
                        <div className="ep-text-red">
                            Price Received by Sellers p<sup>s</sup> = {o.ps.toFixed(2)}
                        </div>
                    </>
                )}
                <div className="ep-text-blue">
                    Consumer Surplus CS = {w.cs.toFixed(2)}
                </div>
                <div className="ep-text-orange">
                    Producer Surplus PS = {w.ps.toFixed(2)}
                </div>
                {taxType !== null && (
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
