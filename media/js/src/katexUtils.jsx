import katex from 'katex';
import { forceFloat } from './utils.js';

/**
 * getKatexEl
 *
 * Given a katex string, return a jsx element as a span, with the
 * latex formatted inside it.
 */
const getKatexEl = function(str) {
    const rendered = katex.renderToString(str, {
        throwOnError: false
    });

    return (
        <span dangerouslySetInnerHTML={{__html: rendered}}>
        </span>
    );
};

/**
 * lineFunction
 *
 * Return the katex string for a linear function, in the form
 * y = m(x - c) + b, where c is the center point the line is defined
 * around. b accounts for the line's current X/Y offset, which
 * changes as the line is dragged.
 */
const lineFunction = function(
    label, slope, offsetY, offsetX = 0, prefix = '', center = 2.5
) {
    const m = forceFloat(slope);
    const b = center + forceFloat(offsetY) - (m * forceFloat(offsetX));
    const y = Math.round(b * 100) / 100;
    const sign = y < 0 ? '-' : '+';
    return `\\text{${label}: }${prefix}y=${slope}(x-${center})` +
        `${sign}${Math.abs(y)}`;
};

export { getKatexEl, lineFunction };
